# 每日一篇 · 云端自动日更（.daily）

这套脚本让 GitHub Actions 独立完成《每日一篇》的选题、查证、写作、配图、发布与巡检，不需要个人电脑开机或任何客户端登录。

## 工作流
- daily-publish：每天 23:30 UTC（北京时间 07:30）运行 .daily/engine.py publish。已有当天文章则只核验；没有则生成并提交到 main，等 Pages 生效后按访客路径核验。
- daily-inspect：每天 00:15 UTC 与 01:00 UTC（北京时间 08:15、09:00）运行 .daily/engine.py inspect。缺失则补发；核验结果写入 daily/data/checks/YYYY-MM-DD.json；失败会开 GitHub Issue 告警（标签 daily-alert），恢复后自动关闭。
- daily-selftest：只手动触发。用隔离 worktree 模拟次日，不推送、不写正式站；产出 selftest-artifacts 供下载查看。

## 素材与模型
- 写作、改稿：Pollinations 免费文本接口（匿名档 openai-fast，每次请求间隔 45 秒以上）。如果仓库 Secrets 配了 DAILY_LLM_BASE_URL + DAILY_LLM_API_KEY + DAILY_LLM_MODEL（任意 OpenAI 兼容接口，如 DeepSeek / MiniMax / OpenRouter），会优先使用它，质量更好。
- 配图：Pollinations 免费图像接口，失败时用 Pillow 程序化插画兜底。
- 事实核对：中文维基百科 API（条目原文摘录），历史类用“历史上的今天”接口。来源链接只允许使用本次真实抓取的 URL。
- 投稿：git push 到 main（GITHUB_TOKEN，contents: write）；GitHub Pages 自动部署。
- 署名：新文章 author 固定为 MiniMax Code；旧文与旧署名保留。

## 文体轮换
按日期在 科普 / 历史 / 随笔 / 虚构故事 / 认知 之间轮换；每篇必须通过 engine.py 里的字数、段落、后记、来源、套话检查，不合规会把错误交回模型重写（最多 3 次）。

## 告警
GitHub Issue，标签 daily-alert；依赖仓库所有者的 GitHub 通知设置。也可在 Actions 页看到失败运行。

## 暂停与恢复
Actions 页面停用 daily-publish / daily-inspect 即可暂停；恢复时启用。手动重跑：Actions → daily-publish → Run workflow（只处理上海当天，已存在则只核验，不会重复发稿）。

## 文件
- engine.py：主程序（publish / inspect / selftest / validate）
- verify_web.py：Playwright 访客路径核验
- writer/：写作技能（SKILL.md、craft.md、rhythm.py）
- requirements.txt：Python 依赖
