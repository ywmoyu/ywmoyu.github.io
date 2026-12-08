# 学习地图 · Learning Atlas

**简体中文** · [English](README.en.md)

[![Live Demo](https://img.shields.io/badge/Live%20Demo-ywmoyu.github.io-2447D8?style=flat-square)](https://ywmoyu.github.io/)
[![GitHub Stars](https://img.shields.io/github/stars/ywmoyu/ywmoyu.github.io?style=flat-square&logo=github&label=Stars)](https://github.com/ywmoyu/ywmoyu.github.io/stargazers)
[![GitHub Forks](https://img.shields.io/github/forks/ywmoyu/ywmoyu.github.io?style=flat-square&logo=github&label=Forks)](https://github.com/ywmoyu/ywmoyu.github.io/forks)
[![License: MIT](https://img.shields.io/badge/License-MIT-0B8A7D?style=flat-square)](LICENSE)
[![No Build](https://img.shields.io/badge/Build-none-2447D8?style=flat-square)](#技术栈)

> 一个面向 AI 学习者的个人学习地图：把 **Agent、LLM、Transformer、pyTroch** 四个方向的高质量教程整理成一页，按难度和主题建立索引，点击即可前往原文。

## 项目简介

教程并不稀缺，稀缺的是「下一步该学什么」的清晰路径。这个项目把分散在各处的教程按四个方向重新组织，做成一张可以随时回来看的学习地图：

- **按方向归类**：Agent、LLM、Transformer、pyTroch，各自对应不同的能力边界。
- **按难度排列**：从初始、中级、进阶到架构，方便按当前水平选择入口。
- **一页看清关系**：Agent 调用 LLM，LLM 建立在 Transformer 之上，pyTroch 负责把它们真正跑起来。
- **保持轻量**：纯 HTML / CSS / JavaScript，没有框架、没有构建步骤，克隆下来就能改。

这个仓库同时也是一个可以直接部署到 GitHub Pages 的静态站点。页面默认中文，README 提供中文和英文两个版本。

## 在线预览

| 项目 | 地址 |
| --- | --- |
| 在线站点 | <https://ywmoyu.github.io/> |
| GitHub 仓库 | <https://github.com/ywmoyu/ywmoyu.github.io> |
| 英文 README | [README.en.md](README.en.md) |

## 内容分类

| 方向 | 关注点 | 教程数 | 代表教程 |
| --- | --- | ---: | --- |
| **Agent** | 智能体设计、工具调用、记忆、规划与架构 | 6 | Hello Agents、How Agentic、AI Agent Handbook、pi agent 实战 |
| **LLM** | 大模型基础、提示词、微调与评测 | 2 | ModelScope Cookbook、MiniMind |
| **Transformer** | 注意力机制、架构原理与高效实现 | 1 | Transformer on Metax |
| **pyTroch** | 张量、自动求导、训练循环与部署 | 1 | 动手学深度学习 |

当前共收录 **10 份教程**。所有链接都指向原作者维护的页面，本仓库只做索引与推荐。

## 页面特性

- **可交互知识地图**：Hero 区的四个节点可以直接跳到对应教程分类，虚线路径表达方向之间的关联。
- **明暗双主题**：默认跟随系统外观，也可以手动切换，选择会保存在浏览器本地。
- **响应式布局**：桌面端使用 2×2 方向卡片和左右分栏索引；移动端自动变为单列卡片、折叠菜单和紧凑列表。
- **统一图标系统**：Agent 节点网络、LLM 对话气泡、Transformer 注意力连接、pyTroch 火焰等图标全部为内联 SVG，不依赖图标库。
- **可访问性**：提供跳到正文链接、键盘焦点样式、`aria-expanded` / `aria-pressed` 状态同步，并尊重 `prefers-reduced-motion`。
- **零构建发布**：修改 `index.html` 或 `styles.css` 后推送到 `main`，GitHub Pages 会自动更新站点。

## Star 趋势

Star 数和趋势图都是实时数据，会随仓库收到的 Star 自动变化：

[![GitHub Stars](https://img.shields.io/github/stars/ywmoyu/ywmoyu.github.io?style=flat-square&logo=github&label=Stars)](https://github.com/ywmoyu/ywmoyu.github.io/stargazers)

[![Star History Chart](https://api.star-history.com/svg?repos=ywmoyu/ywmoyu.github.io&type=Date)](https://star-history.com/#ywmoyu/ywmoyu.github.io&Date)

> 趋势图由 [star-history.com](https://star-history.com/) 生成。如果图片没有加载，可以直接点击图表或上方链接查看。
>
> 如果这份地图帮你节省了找教程的时间，欢迎点一个 Star，让更多人看到。

## 技术栈

| 层面 | 选择 |
| --- | --- |
| 结构 | 语义化 HTML5 |
| 样式 | 原生 CSS：自定义属性、Grid、Flexbox、明暗主题 |
| 交互 | 原生 JavaScript：主题切换、移动端菜单、无障碍状态同步 |
| 字体 | Space Grotesk、JetBrains Mono（Google Fonts，加载失败时回退系统字体） |
| 部署 | GitHub Pages，`main` 分支根目录发布 |

没有打包器、没有前端框架、没有运行时依赖。

## 项目结构

```text
.
├── index.html       # 页面结构、教程数据、内联 SVG 图标
├── styles.css       # 设计变量、布局、明暗主题、响应式规则
├── README.md        # 中文说明（默认）
├── README.en.md     # English README
└── LICENSE          # MIT License
```

## 本地运行

项目不需要安装依赖，启动一个静态文件服务器即可：

```bash
git clone https://github.com/ywmoyu/ywmoyu.github.io.git
cd ywmoyu.github.io
python -m http.server 8899
```

然后打开 <http://localhost:8899/>。

也可以使用 Node.js 环境：

```bash
npx serve .
```

> 不建议直接双击 `index.html`。`file://` 协议下字体和部分资源行为可能与线上不一致，本地服务器更接近真实效果。

## 自定义指南

| 想修改的内容 | 文件 | 位置 |
| --- | --- | --- |
| 教程标题、链接、难度标签 | `index.html` | `#tutorials` 下的 `.lesson` |
| 方向卡片文案 | `index.html` | `.domain-card` |
| 分类说明和数量 | `index.html` | `.group-aside` |
| 配色、圆角、间距 | `styles.css` | `:root` 中的设计变量 |
| 深色主题 | `styles.css` | `html.dark` 变量块 |
| 页面标题和描述 | `index.html` | `<title>` 与 `<meta name="description">` |
| Star 徽章和趋势图 | `README.md`、`README.en.md` | 顶部徽章与「Star 趋势」 |

添加教程时，建议保持以下信息完整：

1. 所属方向
2. 难度标签（初始 / 中级 / 进阶 / 架构 / 视频 / 基础）
3. 教程标题
4. 一句话说明
5. 可访问的原始链接

## 部署

当前使用 GitHub Pages 的「从分支部署」方式：

1. 进入仓库 **Settings → Pages**。
2. **Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，保存。
4. 推送后等待 1–10 分钟，访问 <https://ywmoyu.github.io/>。

如果之后接入自定义域名，在仓库根目录添加 `CNAME` 文件，并在域名服务商处配置对应的 CNAME 记录。

## 开源协议

本项目采用 [MIT License](LICENSE)。

你可以自由使用、复制、修改、合并、发布、分发、再许可和销售本项目的代码，只需保留原始版权声明和许可声明。软件按「原样」提供，不附带任何明示或暗示的担保。

## 教程版权与致谢

- 本项目只整理和索引第三方教程链接，**教程内容的版权归原作者所有**。
- 所有链接均指向原作者维护的页面；如果某条链接失效或涉及版权问题，欢迎提交 Issue，我会及时处理。
- 感谢 Datawhale、ModelScope、MiniMind、d2l.ai、Hello Agents、ShareAI、Bojie Li、阿里云、GitLink 等教程作者和社区的无私分享。

## 参与贡献

欢迎通过 Issue 或 Pull Request 推荐新的教程、修正失效链接或改进页面体验。

推荐在 Issue 中提供：

- 教程名称与链接
- 所属方向
- 适合的难度
- 一句话推荐理由

提交 PR 前，请确认页面在桌面端和移动端都能正常显示，并且新增链接可以访问。

---

**简体中文** · [English](README.en.md)
