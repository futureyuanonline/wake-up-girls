#!/usr/bin/env python3
"""Prepare an immutable weekly draft artifact; release only after owner review.

No article generation or credentials are used during release. Checks establish
artifact identity, completeness and human attestation, not semantic truth.
"""
import argparse
import datetime as dt
import hashlib
import json
import os
from pathlib import Path
import re
import subprocess
import sys
import urllib.parse
import urllib.request

CST = dt.timezone(dt.timedelta(hours=8))
FIXED = {
    "data/issues.js", "data/issues.hant.js", "data/works.js",
    "data/works.hant.js", "data/posters.js", "data/works_queue.json",
    "data/awards_cache.json", "data/columns.js", "data/topic_en.js",
    "data/topic_afghan.js", "feed.xml", "llms.txt", "sitemap.xml", "robots.txt",
    "afghan-women.html", "afghan-women-en.html", "afghan-women-hant.html",
    "tools/why/usage.log",
}


def require(condition, message):
    if not condition:
        raise ValueError(message)


def git(*args):
    return subprocess.check_output(["git", *args])


def sha256(data):
    return hashlib.sha256(data).hexdigest()


def today():
    return dt.datetime.now(CST).date()


def issue(text):
    # The generator places a strict JSON object first, before historical JS.
    match = re.search(r"window\.ISSUES\s*=\s*\[\s*", text)
    require(match, "Cannot locate current issue in data/issues.js")
    obj, _ = json.JSONDecoder().raw_decode(text[match.end():])
    require(isinstance(obj, dict) and re.fullmatch(r"\d{3}", obj.get("id", "")),
            "Invalid issue identifier")
    return obj


def stories(obj):
    items = [it for sec in obj.get("sections", []) for it in sec.get("items", [])]
    ids = [it.get("id") for it in items]
    require(8 <= len(ids) <= 12 and len(ids) == len(set(ids)),
            "Issue must contain 8–12 distinct stories")
    require(all(isinstance(x, str) and re.fullmatch(re.escape(obj["id"]) + r"-\d+", x)
                for x in ids), "Invalid story identifier")
    return items


def allowed(path):
    return path in FIXED or any(re.fullmatch(pattern, path) for pattern in (
        r"assets/img/posters/p\d+\.webp",
        r"seo/a-\d{3}-\d+\.html", r"seo/i-\d{3}\.html",
        r"tools/why/why-\d{3}\.md",
    ))


def staged_paths():
    return [os.fsdecode(p) for p in git("diff", "--cached", "--name-only",
                                       "--no-renames", "-z").split(b"\0") if p]


def check_paths(paths):
    require("data/issues.js" in paths, "Draft does not contain a new issue")
    require(all(allowed(p) for p in paths), "Unexpected paths in generated draft: "
            + ", ".join(p for p in paths if not allowed(p)))


def new_issue():
    old = issue(git("show", "HEAD:data/issues.js").decode("utf-8"))
    new = issue(git("show", ":data/issues.js").decode("utf-8"))
    require(int(new["id"]) > int(old["id"]), "No new edition; refusing release")
    require(new["date"] >= old["date"], "Issue date went backwards")
    stories(new)
    return new


def draft_patch():
    return git("diff", "--cached", "--binary", "--full-index", "--no-renames",
               "--no-ext-diff", "--no-textconv")


def write_json(path, obj):
    path.write_text(json.dumps(obj, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def output(name, value):
    with open(os.environ["GITHUB_OUTPUT"], "a", encoding="utf-8") as out:
        print(f"{name}={value}", file=out)


def prepare(directory):
    obj = new_issue()
    check_paths(staged_paths())
    patch = draft_patch()
    require(patch, "Empty draft")
    base = git("rev-parse", "HEAD").decode().strip()
    tree = git("write-tree").decode().strip()
    digest = sha256(patch)
    run_id = os.environ["GITHUB_RUN_ID"]
    manifest = {
        "run_id": run_id, "draft_sha256": digest, "base_sha": base, "tree_sha": tree,
        "issue_id": obj["id"], "issue_date": obj["date"],
        "story_ids": [it["id"] for it in stories(obj)],
    }
    directory.mkdir(parents=True, exist_ok=False)
    (directory / "draft.patch").write_bytes(patch)
    write_json(directory / "manifest.json", manifest)
    # Full proposed articles, source links, translations, issue summary/watch/picks.
    write_json(directory / "draft-preview.json", obj)
    template = {
        "draft_sha256": digest, "issue_id": obj["id"], "reviewed_at": "",
        "edition_reviewed": False,
        "stories": [
            {"id": it["id"], "primary_source_url": "", "source_locator": "",
             "verified_claims": "", "event_date": "", "publication_date": "",
             "scope": "", "status": "", "approved": False}
            for it in stories(obj)
        ],
    }
    write_json(directory / "review-template.json", template)
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as out:
        print(f"## 第 {obj['id']} 期草稿（未发布）\n", file=out)
        print(f"- Run ID: `{run_id}`\n- SHA-256: `{digest}`", file=out)
        print("- 下载草稿 artifact：逐条核验；合格后填写 review-template.json，"
              "在 Publish Reviewed Weekly Issue 手动触发发布。", file=out)
    output("artifact_ready", "true")


def api(path):
    repo = os.environ["GITHUB_REPOSITORY"]
    base = os.environ.get("GITHUB_API_URL", "https://api.github.com")
    req = urllib.request.Request(base + "/repos/" + repo + path, headers={
        "Authorization": "Bearer " + os.environ["GH_TOKEN"],
        "Accept": "application/vnd.github+json", "X-GitHub-Api-Version": "2022-11-28"})
    with urllib.request.urlopen(req, timeout=25) as res:
        return json.load(res)


def guard(force):
    week = today() - dt.timedelta(days=today().weekday())
    name = "weekly-draft-" + week.isoformat()
    output("artifact_name", name)
    if not force:
        obj = issue(Path("data/issues.js").read_text(encoding="utf-8"))
        if obj["date"] >= week.isoformat():
            output("skip", "true")
            print("本周已有已发布期数，不重新生成。")
            return
        existing = api("/actions/artifacts?" + urllib.parse.urlencode(
            {"name": name, "per_page": 100})).get("artifacts", [])
        if any(a.get("name") == name and not a.get("expired") and
               (a.get("workflow_run") or {}).get("head_sha") == os.environ["GITHUB_SHA"]
               for a in existing):
            output("skip", "true")
            print("同一版本本周已生成草稿，等待人工核验，不重复生成。")
            return
    output("skip", "false")


def resolve(run_id):
    require(re.fullmatch(r"[1-9]\d{0,19}", run_id), "Invalid draft run ID")
    run = api("/actions/runs/" + run_id)
    require(run.get("head_branch") == "main" and
            run.get("path", "").split("@")[0] == ".github/workflows/weekly-issue.yml" and
            run.get("event") in ("schedule", "workflow_dispatch") and
            run.get("status") == "completed" and run.get("conclusion") == "success",
            "Draft must be a successful, completed weekly-issue.yml run on main")
    head = git("rev-parse", "HEAD").decode().strip()
    require(head == run.get("head_sha"), "Main changed after draft; generate a fresh draft")
    artifacts = api(f"/actions/runs/{run_id}/artifacts?per_page=100").get("artifacts", [])
    names = [a["name"] for a in artifacts if not a.get("expired") and
             re.fullmatch(r"weekly-draft-\d{4}-\d{2}-\d{2}", a.get("name", ""))]
    require(len(names) == 1, "Expected exactly one reviewable draft artifact")
    output("artifact_name", names[0])
    output("draft_head_sha", run["head_sha"])


def nonblank(value):
    return isinstance(value, str) and bool(value.strip()) and value.strip() not in (
        "TODO", "TBD", "待填", "待核验", "N/A", "...", "未核验")


def source_url(value):
    if not nonblank(value):
        return False
    try:
        u = urllib.parse.urlsplit(value)
        return (u.scheme in ("https", "http") and "." in (u.hostname or "") and
                not u.username and not u.password and
                u.hostname.lower() not in ("news.google.com", "www.google.com",
                                           "google.com", "www.bing.com"))
    except ValueError:
        return False


def validate_review(review, manifest, date=None):
    require(isinstance(review, dict), "Review must be a JSON object")
    require(re.fullmatch(r"[0-9a-f]{64}", manifest["draft_sha256"]) and
            review.get("draft_sha256") == manifest["draft_sha256"],
            "Review digest does not match the exact draft")
    require(review.get("issue_id") == manifest["issue_id"], "Wrong issue ID")
    require(review.get("edition_reviewed") is True, "Edition-level review not confirmed")
    try:
        reviewed_at = dt.date.fromisoformat(review["reviewed_at"])
    except (KeyError, TypeError, ValueError):
        raise ValueError("Review date must be YYYY-MM-DD") from None
    require(dt.date.fromisoformat(manifest["issue_date"]) <= reviewed_at <= (date or today()),
            "Review date predates draft or lies in future")
    cards = review.get("stories")
    require(isinstance(cards, list) and all(isinstance(c, dict) for c in cards),
            "A review card is required for every story")
    ids = [card.get("id") for card in cards]
    require(all(isinstance(x, str) for x in ids) and len(ids) == len(set(ids)) and
            set(ids) == set(manifest["story_ids"]), "Missing, repeated or unexpected review card")
    for card in cards:
        require(card.get("approved") is True, f"{card['id']}: not approved")
        require(source_url(card.get("primary_source_url")),
                f"{card['id']}: direct primary source URL required")
        for field in ("source_locator", "verified_claims", "event_date",
                      "publication_date", "scope", "status"):
            require(nonblank(card.get(field)), f"{card['id']}: missing {field}")
    return True


def validate_identity(manifest, patch, run_id, expected_head, actual_head):
    require(manifest.get("run_id") == run_id, "Draft run ID mismatch")
    require(manifest.get("base_sha") == expected_head == actual_head,
            "Draft base is stale or mismatched")
    require(manifest.get("draft_sha256") == sha256(patch), "Draft patch hash mismatch")


def release(directory, run_id, expected_head, review):
    manifest = json.loads((directory / "manifest.json").read_text(encoding="utf-8"))
    patch = (directory / "draft.patch").read_bytes()
    head = git("rev-parse", "HEAD").decode().strip()
    validate_identity(manifest, patch, run_id, expected_head, head)
    validate_review(review, manifest)
    require(not git("status", "--porcelain").strip(), "Release checkout is not clean")
    git("apply", "--check", "--index", str(directory / "draft.patch"))
    git("apply", "--index", str(directory / "draft.patch"))
    check_paths(staged_paths())
    obj = new_issue()
    require(obj["id"] == manifest["issue_id"] and obj["date"] == manifest["issue_date"] and
            [it["id"] for it in stories(obj)] == manifest["story_ids"],
            "Staged issue does not match reviewed manifest")
    require(git("write-tree").decode().strip() == manifest["tree_sha"],
            "Staged tree changed after draft generation")
    # Keep a public audit record; no personal/sensitive data in review cards.
    review_path = Path("tools/reviews") / ("review-" + obj["id"] + ".json")
    require(not review_path.exists(), "Review record already exists")
    review_path.parent.mkdir(parents=True, exist_ok=True)
    write_json(review_path, {"manifest": manifest, "reviewer": os.environ["GITHUB_ACTOR"],
                              "review": review})
    git("add", str(review_path))
    output("issue_id", obj["id"])


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    sub = parser.add_subparsers(dest="cmd", required=True)
    g = sub.add_parser("guard")
    g.add_argument("--force", action="store_true")
    p = sub.add_parser("prepare")
    p.add_argument("directory", type=Path)
    r = sub.add_parser("resolve")
    r.add_argument("run_id")
    a = sub.add_parser("release")
    a.add_argument("directory", type=Path)
    a.add_argument("run_id")
    a.add_argument("head_sha")
    args = parser.parse_args()
    if args.cmd == "guard":
        guard(args.force)
    elif args.cmd == "prepare":
        prepare(args.directory)
    elif args.cmd == "resolve":
        resolve(args.run_id)
    else:
        release(args.directory, args.run_id, args.head_sha, json.loads(os.environ["REVIEW_JSON"]))


if __name__ == "__main__":
    try:
        main()
    except (ValueError, KeyError, TypeError, OSError, subprocess.CalledProcessError) as exc:
        print("Review gate blocked:", exc, file=sys.stderr)
        sys.exit(1)
