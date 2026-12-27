export const projects = [
  {
    id: "compass", example: false, index: "01", type: "Desktop tool / Windows", title: "造物罗盘",
    short: "本地优先的 Windows 桌面整理工具，识别 AI 图片、视频、生成文件与可清理内容。",
    description: "从一个乱糟糟的桌面开始，把 AI 造物收进一张可以看懂的地图。支持预览、按类型归位、垃圾轻扫与可恢复隔离区。",
    role: "产品设计 · 开发", stack: ["Windows", "本地优先", "可恢复整理"], cover: "/images/project1.svg",
    mediaNote: "本地抽象占位图，待替换为造物罗盘界面截图。", links: []
  },
  {
    id: "guard", example: false, index: "02", type: "Utility / open source", title: "连接助手",
    short: "ChatGPT / Codex 连接诊断工具，把双路检测、日志统计和可取消重启放进一个窗口。",
    description: "连接反复中断时，先看清问题卡在哪一步，再决定要不要重启。真实项目资料来自公开 GitHub 仓库。",
    role: "独立开发", stack: ["C#", ".NET", "Windows"], cover: "/images/project2.svg",
    mediaNote: "本地抽象占位图，待替换为连接助手界面截图。", links: [{ label: "GitHub 仓库", href: "https://github.com/Jianli233/ChatGPT-Connection-Guard" }]
  },
  {
    id: "coserwiki", example: false, index: "03", type: "Plugin / DeepSeek Harness", title: "CoserWiki 漫展提醒",
    short: "把漫展日历、关注的 coser 和开场提醒收进一个 DeepSeek Harness 插件。",
    description: "支持场次与城市筛选、关注嘉宾、提醒和 .ics 导出。真实项目资料来自公开 GitHub 仓库。",
    role: "插件设计 · 开发", stack: ["JavaScript", "API", "Calendar"], cover: "/images/project3.svg",
    mediaNote: "本地抽象占位图，待替换为插件界面截图。", links: [{ label: "GitHub 仓库", href: "https://github.com/Jianli233/dsh-coserwiki-reminder" }]
  },
  {
    id: "manuscript-desk", example: false, index: "04", type: "Desktop tool / Local web app", title: "文稿批改台",
    short: "把文档批注、模型改稿和链接清洗收进一个本地优先的工作台。",
    description: "支持 PDF 文档导入、页级高亮与画笔批注、模型改稿，以及把内容复制并打开到网页端继续处理。当前封面来自本机正在运行的文稿批改台界面。",
    role: "产品设计 · 开发", stack: ["PDF 批注", "模型工作流", "本地优先"], cover: "/images/project4-tool.jpg",
    mediaNote: "当前封面为本机文稿批改台的真实界面截图。工具仅在本机运行，因此暂未添加公开访问链接。", links: []
  }
];
