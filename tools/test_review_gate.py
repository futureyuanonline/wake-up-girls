"""Offline review-gate fixture tests. No network, LLM, mail or production pushes."""
import copy
import contextlib
import datetime as dt
import importlib.util
import io
import json
import os
from pathlib import Path
import subprocess
import tempfile
import unittest
from unittest.mock import patch

import review_gate as gate


def example():
    return {"id": "018", "date": "2027-01-08", "title": "Example issue",
            "summary": "review", "sections": [{"cat": "International", "items": [
                {"id": f"018-{i}", "t": f"Story {i}", "d": "Summary",
                 "body": ["Content"], "url": "https://example.org/report"}
                for i in range(1, 9)]}]}


def review_for(manifest):
    return {"draft_sha256": manifest["draft_sha256"], "issue_id": manifest["issue_id"],
            "reviewed_at": "2027-01-08", "edition_reviewed": True,
            "stories": [{"id": x, "primary_source_url": "https://example.org/official-report",
                         "source_locator": "Section 3", "verified_claims": "One event",
                         "event_date": "2027-01-05", "publication_date": "2027-01-06",
                         "scope": "Region; reported cases not prevalence", "status": "Published",
                         "approved": True} for x in manifest["story_ids"]]}


class GateTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.oldcwd = os.getcwd()
        self.root = Path(self.temp.name)
        os.chdir(self.root)
        self.env = patch.dict(os.environ, {"GITHUB_RUN_ID": "1234", "GITHUB_ACTOR": "owner",
                         "GITHUB_OUTPUT": str(self.root / "out"),
                         "GITHUB_STEP_SUMMARY": str(self.root / "summary")})
        self.env.start()
        self.date_patch = patch.object(gate, "today", return_value=dt.date(2027, 1, 8))
        self.date_patch.start()
        subprocess.run(["git", "init", "-q"], check=True)
        self.command("config", "user.email", "test@example.org")
        self.command("config", "user.name", "Test")
        self.command("config", "core.autocrlf", "false")
        self.root.joinpath("data").mkdir()
        self.write_issue({"id": "017", "date": "2027-01-01"})
        self.command("add", "data/issues.js")
        self.command("commit", "-qm", "base")
        self.base = self.command("rev-parse", "HEAD").strip()
        self.write_issue(example())
        self.root.joinpath("feed.xml").write_text("approved feed", encoding="utf-8")
        self.command("add", "data/issues.js", "feed.xml")
        self.bundle = self.root / ".git" / "test-bundle"
        # Build the same artifact with the same script as the draft workflow.
        gate.prepare(self.bundle)
        self.manifest = json.loads((self.bundle / "manifest.json").read_text())
        self.review = review_for(self.manifest)
        self.command("reset", "--hard", "-q", "HEAD")
        self.root.joinpath("out").unlink()
        self.root.joinpath("summary").unlink()

    def tearDown(self):
        self.date_patch.stop()
        self.env.stop()
        os.chdir(self.oldcwd)
        self.temp.cleanup()

    def command(self, *args):
        return subprocess.check_output(["git", *args], text=True)

    def write_issue(self, obj):
        Path("data/issues.js").write_text("window.ISSUES = [" +
              json.dumps(obj) + "];\n", encoding="utf-8")

    def assert_no_staged(self):
        self.assertEqual(self.command("diff", "--cached", "--name-only"), "")

    def release(self, review=None):
        gate.release(self.bundle, "1234", self.base,
                     self.review if review is None else review)

    def test_approved_artifact_applies_exact_tree(self):
        self.release()
        self.assertEqual(gate.issue(Path("data/issues.js").read_text())["id"], "018")
        self.assertEqual(Path("feed.xml").read_text(), "approved feed")
        self.assertTrue(Path("tools/reviews/review-018.json").exists())
        self.assertEqual(self.command("rev-parse", "HEAD").strip(), self.base)

    def test_missing_or_wrong_digest(self):
        for digest in ("", "0" * 64):
            r = copy.deepcopy(self.review)
            r["draft_sha256"] = digest
            with self.assertRaises(ValueError):
                self.release(r)
            self.assert_no_staged()

    def test_modified_patch(self):
        path = self.bundle / "draft.patch"
        path.write_bytes(path.read_bytes() + b"\n")
        with self.assertRaises(ValueError):
            self.release()
        self.assert_no_staged()

    def test_missing_card_and_unapproved_card(self):
        for edit in ("missing", "duplicate", "unapproved", "blank", "aggregator", "no_edition"):
            r = copy.deepcopy(self.review)
            if edit == "missing":
                r["stories"].pop()
            elif edit == "duplicate":
                r["stories"][-1]["id"] = r["stories"][0]["id"]
            elif edit == "unapproved":
                r["stories"][0]["approved"] = False
            elif edit == "blank":
                r["stories"][0]["scope"] = " "
            elif edit == "aggregator":
                r["stories"][0]["primary_source_url"] = "https://news.google.com/rss/articles/1"
            elif edit == "no_edition":
                r["edition_reviewed"] = False
            with self.subTest(edit=edit), self.assertRaises(ValueError):
                self.release(r)
            self.assert_no_staged()

    def test_stale_base(self):
        self.command("commit", "--allow-empty", "-qm", "new main")
        with self.assertRaises(ValueError):
            self.release()
        self.assert_no_staged()

    def test_manifest_wrong_run(self):
        self.manifest["run_id"] = "4321"
        gate.write_json(self.bundle / "manifest.json", self.manifest)
        with self.assertRaises(ValueError):
            self.release()
        self.assert_no_staged()

    def test_preparation_rejects_no_new_issue_or_unexpected_file(self):
        self.write_issue({"id": "017", "date": "2027-01-01", "changed": True})
        self.command("add", "data/issues.js")
        with self.assertRaises(ValueError):
            gate.prepare(self.bundle.parent / "bad-bundle")
        self.write_issue(example())
        self.root.joinpath("sensitive.txt").write_text("must never be in draft")
        self.command("add", "data/issues.js", "sensitive.txt")
        with self.assertRaises(ValueError):
            gate.prepare(self.bundle.parent / "bad-bundle")
        self.assertFalse((self.bundle.parent / "bad-bundle").exists())


if __name__ == "__main__":
    unittest.main(verbosity=2)
