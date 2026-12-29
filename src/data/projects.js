export const projects = [
  {
    id: "compass", example: false, index: "01", type: "Desktop tool / Windows", title: "造物罗盘",
    short: "本地优先的 Windows 桌面整理工具，识别 AI 图片、视频、生成文件与可清理内容。",
    description: "从一个乱糟糟的桌面开始，把 AI 造物收进一张可以看懂的地图。支持预览、按类型归位、垃圾轻扫与可恢复隔离区。",
    role: "产品设计 · 开发", stack: ["Windows", "本地优先", "可恢复整理"], cover: "/images/project1-real.png",
    mediaNote: "以下截图来自本机造物罗盘 v1.1.0 的真实总览页。项目仍在整理中，暂未公开可验证的下载包。截图只保留产品界面，不包含个人文件名或原始资料。", links: [],
    download: { label: "暂未公开下载", href: "", status: "开发中" },
    screenshots: [{ src: "/images/project1-real.png", alt: "造物罗盘真实总览界面截图", caption: "本机 v1.1.0 · AI 造物图谱总览", width: 1480, height: 960 }],
    agentPrompt: "我想使用笺离的造物罗盘。请先理解它的目标：这是一个本地优先的 Windows 桌面整理工具，用于识别 AI 图片、视频、生成文件与可清理内容，并支持预览、按类型归位、垃圾轻扫和可恢复隔离区。请先检查笺离个人网站作品页是否提供最新下载地址，再根据我的 Windows 环境给出安全的安装和首次使用步骤。不要修改或删除文件，除非我明确确认。"
  },
  {
    id: "guard", example: false, index: "02", type: "Utility / open source", title: "连接中枢",
    short: "ChatGPT / Codex 连接诊断工具，把双路检测、日志统计和可取消重启放进一个窗口。",
    description: "连接反复中断时，先看清问题卡在哪一步，再决定要不要重启。真实项目资料来自公开 GitHub 仓库。",
    role: "独立开发", stack: ["C#", ".NET", "Windows"], cover: "/images/project2-real.png",
    mediaNote: "截图来自本机 ConnectionHub-Integrated.exe 的真实 CORE READY 页面。公开仓库提供项目源码和使用说明，Release v2.0.0 提供 Windows x64 免安装包，要求 .NET Framework 4.8。", links: [{ label: "GitHub 仓库", href: "https://github.com/Jianli233/ChatGPT-Connection-Guard" }, { label: "Release 页面", href: "https://github.com/Jianli233/ChatGPT-Connection-Guard/releases/tag/v2.0.0" }],
    download: { label: "下载 Windows x64 ZIP", href: "https://github.com/Jianli233/ChatGPT-Connection-Guard/releases/download/v2.0.0/ChatGPT-Connection-Guard-2.0-win-x64.zip", status: "v2.0.0 · 31 KB · .NET Framework 4.8", checksum: "SHA-256 CD4C25812CB44D85BF7C4D539115371D16B8C53C31F492EC9DBD9171AA8A4327" },
    screenshots: [{ src: "/images/project2-real.png", alt: "连接中枢真实 CORE READY 界面截图", caption: "本机 ConnectionHub-Integrated · CORE READY", width: 980, height: 690 }],
    agentPrompt: "请帮我获取并使用笺离的连接中枢。它是一个 Windows 连接诊断工具，用于 ChatGPT / Codex 的双路检测、日志统计和可取消重启。项目仓库是 https://github.com/Jianli233/ChatGPT-Connection-Guard 。请先阅读仓库说明，确认系统要求，再给出下载、安装和安全使用步骤。任何重启或系统修改都要先向我说明。"
  },
  {
    id: "manuscript-desk", example: false, index: "04", type: "Desktop tool / Local web app", title: "文稿批改台",
    short: "把文档批注、模型改稿和链接清洗收进一个本地优先的工作台。",
    description: "支持 PDF 文档导入、页级高亮与画笔批注、模型改稿，以及把内容复制并打开到网页端继续处理。当前封面来自本机正在运行的文稿批改台界面。",
    role: "产品设计 · 开发", stack: ["PDF 批注", "模型工作流", "本地优先"], cover: "/images/project4-tool.jpg",
    mediaNote: "当前封面为本机文稿批改台的真实界面截图。工具仅在本机运行，因此暂未添加公开访问链接。", links: [],
    download: { label: "暂未公开下载", href: "", status: "仅本机运行" },
    screenshots: [{ src: "/images/project4-tool.jpg", alt: "文稿批改台真实界面截图", caption: "本机运行界面 · PDF 批注与模型改稿", width: 1707, height: 1019 }],
    agentPrompt: "我想使用笺离的文稿批改台。它是一个本地优先的工作台，用于 PDF 文档导入、页级高亮、画笔批注、模型改稿和链接清洗。请先检查笺离个人网站作品页是否提供最新下载地址。如果没有公开下载地址，请明确告诉我，不要编造链接，并根据这些功能给出本地安装或替代使用方案。涉及上传文档时，请先说明隐私风险。"
  }
];
