# 周报发布前核验（自第018期开始）

原来每周五定时任务从采集到推送主分支、公开网站及邮件投递一步完成。现在拆成两个工作流；没有审核确认的草稿不会进入 main、网站、RSS、SEO 或邮件。

## 1. 草稿（自动）
- GitHub Actions → **Weekly Issue Draft (Friday)**，保留北京时间周五 09:00 / 13:00；也可手动点 Run workflow。force 仅允许重新生成待审草稿，不能发布。
- 生成期数、正文、繁体及英文、作品建议、专栏、SEO/RSS 和静态页等，作为同一个封存 artifact，不推送、不发信、不创建草稿分支。下载该 run 的 artifact `weekly-draft-YYYY-MM-DD`。
- 包含 `draft-preview.json`（新一期完整内容）、`draft.patch`（完整变更）、`manifest.json`（run ID/基准提交/期数/故事 ID/哈希）和 `review-template.json`（待填证据卡）。公开仓库的 artifact 可能被有权限者下载，不得含私密资料；严禁把名单、密钥放入草稿。

## 2. 核验（主理人，可先让 AI 帮你逐条整理证据）
下载草稿，针对每条新闻检查：
- 事实和中文/英文/繁体标题及摘要是否一致；哪些是评论、哪些是事实？
- **直接原始来源**链接（官方公告、法院裁决、原报告/原研究等）、具体章节/页码/条款或数据表、来源支持的事实摘要。
- 事件/决定/生效日期和来源发布日期分别写明；日期不明确时说明为何不确定，不伪造。
- 地区和适用人群；数字的统计定义/期间/分母；政策是提案、通过还是生效，裁决是何种救济，不夸大。
- 若证据不足、观点或文案需调整，不勾选批准。草稿不会自行上线。可在 draft workflow 手动重新生成后重新核验；不要审核一份、发布另一份。

将 `review-template.json` 的每条卡片填妥：`primary_source_url`、`source_locator`、`verified_claims`、`event_date`、`publication_date`、`scope`、`status`，每条 `approved` 改成 true。每个文章 ID 和 SHA-256 保持原样。核验日期 `reviewed_at` 为 YYYY-MM-DD，确认本期总摘要、人物、作品、所有语言及派生页面与封存版本一致后，`edition_reviewed` 改 true。不要在审核记录包含私人身份、邮箱或未公开个人资料，该记录会留在公开仓库。

## 3. 一次性发布确认（手动）
使用仓库所有者 GitHub 账号在 main 分支的 Actions → **Publish Reviewed Weekly Issue** → Run workflow。
填写草稿 run ID 和已填证据卡的完整 JSON（可压成一行，内容保持不变）。需要仓库允许 Actions 写 contents 的现有权限。无需购买服务或设置付费 environment reviewers。

工作流只接受 main 上生成成功且未过期的对应草稿 artifact；验证哈希、基准提交、期号、所有故事卡和核验日期、实际 staging tree。当前 main 如有新提交或草稿被改动，拒绝发布，重新生成并审核。缺任何卡片/空字段、未批准或同一期重复发布均失败，不重新调用模型。审核通过后仅推送该封存版本和审计记录（`tools/reviews/review-XXX.json`），Cloudflare 按现有部署路径上线。邮件仍需已有配置且新一期实际推送成功；没有启用新的收件/邮件服务，没有整期重跑测试。

## 限制
程序检查证据卡完整性、审批账号及版本一致性，**无法判断来源是否真实支持文案**，不能用填表冒充事实核验。主理人最终批准前必须阅读直接来源。手工提交 main 或其他独立工具不受此工作流控制，应同样先核验。未获确认时宁可暂缓出刊。

## 离线测试
`python tools/test_review_gate.py` 使用临时 Git 仓库，覆盖已审核正常应用及缺哈希、修改草稿、缺卡、未批准、无效来源、旧基准、错误运行 ID、无新增期数和非预期文件等拒绝情形；不运行线上动作或发信。
