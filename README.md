<p align="center">
  <img src="assets/amber-mark.png" alt="安泊阅读 Amber Reader" width="96" />
</p>

<h1 align="center">安泊阅读（Amber Reader）</h1>

<p align="center">
  <strong>心安一隅，静静读书。</strong>
</p>

<p align="center">
  专为越狱 Kindle 原生打造的墨水屏阅读器 · 作者：独唱团
</p>

<p align="center">
  <a href="https://github.com/sontallive/amber-reader/releases"><img src="https://img.shields.io/github/v/release/sontallive/amber-reader?include_prereleases&label=Release&color=111111" alt="Latest Release" /></a>
  <a href="https://github.com/sontallive/amber-reader/issues"><img src="https://img.shields.io/github/issues/sontallive/amber-reader?label=Issues&color=444444" alt="GitHub Issues" /></a>
</p>

---

> [!NOTE]
> 本仓库为 **安泊阅读（Amber Reader）** 的**成品安装包发布与问题反馈（Issues）仓库**，不开放客户端源代码。
> 请前往 [Releases](https://github.com/sontallive/amber-reader/releases) 下载最新版本安装包，如遇到机型兼容、排版、书源或休眠问题，欢迎提交 [Issue](https://github.com/sontallive/amber-reader/issues/new/choose)。

## 产品特点

**安泊阅读（Amber Reader）** 是一款从零为墨水屏原生设计的轻量级 Kindle 阅读器，直接渲染 16 阶电子纸灰阶并接入 Kindle 原生刷新、触控、实体翻页键与系统输入法，兼顾本地电子书精排与开放书源在线追更。

### 1. 本地电子书精排与漫画阅读
- **多格式原生支持**：支持 **TXT** 以及无 DRM 的 **EPUB（2/3）**、**MOBI / AZW / AZW3（KF8）**；自动扫描 Kindle `/mnt/us/documents/` 与应用内 `books/` 目录，与原生书架共享书籍文件。
- **智能排版引擎**：
  - EPUB / KF8 支持目录导航、章节锚点、常见 CSS 段落样式与书内 `@font-face` 嵌入字体；
  - 纯图章节与漫画自动全屏显示，支持**自动裁边**、**双页横图旋转**与**日漫右翻**；图文混排支持点击插图全屏放大查看；
  - 支持导入本地 TTF / OTF 自定义字体，并在「高级字体设置」中独立配置衬线、非衬线、手写、等宽以及中西文分字体。
- **纸面观感与边距精调**：支持字号、字重、行距、对比度、首行缩进、段间距与**四边独立边距**调节；内置「纯白」及「棉纸 / 宣纸 / 书纹」三款 16 阶纸纹，也支持导入或通过手机扫码上传自定义背景图（JPG / PNG / WebP，三档深浅调节）。

### 2. 兼容 Legado 开放书源与局域网网页管理
- **书源导入与并发搜书**：支持导入单书源、书源数组、本地 `.js` 书源及书源订阅链接，兼容声明式规则（HTML / CSS / XPath / JSONPath / 正则）与常见 JS 脚本书源（`@js` / `<js>` / `mainJs`）。
- **追更、换源与离线阅读**：支持发现页浏览、书架批量追更、智能换源、后台批量提前下载章节、本地自动缓存以及完全离线续读。
- **手机扫码网页管理端**：Kindle 与手机/电脑处于同一 Wi-Fi 时，打开「书源管理 → 网页管理」扫码即可管理书源、订阅更新、配置正文净化规则（兼容 Legado `replaceRule.json`）以及上传自定义阅读背景。
- **当前版本边界**：初版暂不支持需要账号登录或网页人机验证的书源（触发时会明确提示）。

### 3. 内置在线书库插件
在「设置 → 阅读与外观 → 插件」中按需启用，下载的电子书自动保存至 Kindle `documents/` 目录，原生系统与安泊阅读均可直接打开：
- **Z-Library**：自定义 Endpoint 与账号，支持搜索、排序与直接下载；
- **OPDS**：接入 Calibre / Kavita / Komga 等自建书库；
- **WebDAV**：接入坚果云 / Alist / NAS 等网盘书库。

### 4. 笔记、书签、统计与进度同步
- **页书签与跨页画线**：支持正文下拉手势或顶栏一键加书签；长按选词并拖动支持**同章跨页连续画线**（内置横线、虚线、波浪线、规整涂抹、手绘涂抹 5 种样式），可在目录页统一管理与跳转。
- **阅读统计与电量日志**：首页与设置页展示阅读时长摘要与近 7 日柱图；内置「电量日志」记录亮屏/待机耗电变化，便于观察续航。
- **WebDAV 阅读进度同步**：支持通过 `webdav.json` 配置同步 Legado 格式的 `bookProgress/` 阅读进度。

### 5. 为墨水屏而生的刷新、待机与屏保
- **分级显示质量**：界面与阅读正文独立提供「速度优先 / 均衡 / 质量优先」三档刷新策略（支持 REGAL 无闪消残影、硬件抖动、每 1 / 5 / 10 / 20 页全刷间隔及可选翻页效果）。
- **顺手操控**：支持左侧点击下一页、反转实体翻页键、可选自动重力旋转（默认关闭以省电），直接使用 Kindle 原生系统键盘输入中英文。
- **多样式待机屏保**（设置 → 外观与字体 → 屏保设置）：
  - **书籍封面**：休眠时展示当前阅读书籍的封面（同时支持在线书籍与本地 EPUB / MOBI / AZW3；无封面或 TXT 书籍回退默认品牌封面）；
  - **划线引用**：休眠时展示书籍划线、书名与作者并每次唤醒自动轮换，内置「经典书摘 / 竖线引文 / 暗桌小票 / 复古票券 / 水墨邮票」5 款 16 阶灰阶排版；
  - **系统屏保**：休眠时交由 Kindle 原生系统展示其自带壁纸、自定义屏保或锁屏界面，唤醒后自动恢复当前阅读页。
- **省电待机与智能 Wi-Fi**：内置「智能 Wi-Fi」（阅读中按需联网缓存后自动断网），休眠后立即停网并暂停后台任务；插拔 USB 时自动交还系统 USB 界面。

---

## 适用环境与设备支持

- **必要前提**：设备需已完成越狱，并安装 **KUAL** 或支持 **SH Integration / KPM**（书库脚本快捷启动）。
- **固件覆盖**：安装包内置双 ARM ABI 可执行文件，启动器会按系统环境自动选择，无需手动区分：
  - `kindlehf`：适用于固件 **5.16.3 及以上**的硬浮点系统（如 KPW5 / KPW6 / KPW7 / Oasis 3 新固件等）；
  - `kindlepw2`：适用于早期软浮点固件系统。
- **兼容性提示**：目前已在 Kindle Oasis 3、KPW7（5.20+）等机型联调；不同固件与硬件平台的触控、刷新、实体键及休眠表现可能存在差异，欢迎在 [Issues](https://github.com/sontallive/amber-reader/issues) 中反馈你的机型与实测结果。

---

## 安装与升级指南

### 首次安装

1. 前往本仓库 [Releases](https://github.com/sontallive/amber-reader/releases) 页面，下载最新版本的 **`amber-reader.tar.gz`**。
2. 将 Kindle 通过 USB 连接电脑并解压安装包，按以下结构拷贝到 Kindle 根目录（即 `/mnt/us/`）：

```text
Kindle 根目录 (/mnt/us/)
├── amber-reader/              # 核心程序、启动器、图标与组件许可（必需）
├── extensions/
│   └── amber-reader/          # KUAL 菜单入口，仅含 config.xml 与 menu.json（使用 KUAL 时拷贝，可选）
└── documents/
    └── AmberReader.sh         # 书库直接启动入口（使用 SH Integration / KPM 时拷贝，可选）
```

> 提示：若仅使用书库快捷入口（SH Integration / KPM），可不拷贝 `extensions/amber-reader/`；若仅使用 KUAL，可不拷贝 `documents/AmberReader.sh`。

3. 安全弹出 Kindle 并拔下数据线。
4. 启动方式（二选一）：
   - **书库快捷入口**：在 Kindle 原生书库中直接点击 **「安泊阅读」**；
   - **KUAL 启动**：打开 **KUAL → 安泊阅读**。

### 升级版本

1. 请先从应用内正常退出正在运行的旧版「安泊阅读」。
2. 将新版 `amber-reader.tar.gz` 中的文件合并覆盖到 Kindle 根目录（`/mnt/us/amber-reader/`；如使用 KUAL 或书库入口，同步覆盖 `/mnt/us/extensions/amber-reader/` 或 `/mnt/us/documents/AmberReader.sh`）。
3. 升级不会覆盖或清空你的书籍、字体、背景、阅读进度、书签划线与书源配置。

---

## 常用目录与文件说明

| 路径（相对 Kindle 根目录 `/mnt/us/`） | 用途说明 |
| --- | --- |
| `documents/` 或 `amber-reader/books/` | 放置本地 `.txt` / `.epub` / `.mobi` / `.azw3` / `.azw` 电子书（进入书架点刷新即可扫描） |
| `fonts/` 或 `amber-reader/fonts/` | 放置自定义正文字体（`.ttf` / `.otf`）；界面菜单默认沿用 Kindle 固件自带中文字体 |
| `backgrounds/` 或 `amber-reader/backgrounds/` | 放置自定义阅读背景图（`.jpg` / `.png` / `.webp`，也可通过手机网页管理端上传） |
| `amber-reader/imports/` | 放置待导入的 Legado 书源 JSON 或 `.js` 文件（亦支持网页管理端直接上传/粘贴） |
| `amber-reader/replaceRule.json` | 正文净化规则文件（亦可在网页管理端可视化编辑与预览） |
| `amber-reader/webdav.json` | 可选的 Legado 格式 WebDAV 阅读进度同步配置 |
| `amber-reader/amber.log` | 应用运行与启动器日志（反馈问题时可附上） |
| `amber-reader/diagnostics.jsonl` | 书源搜索与拉取的脱敏诊断日志（不含账号密码或正文） |

---

## 常见问题

<details>
<summary><strong>1. 运行中遇到卡屏或异常退出，系统桌面没有恢复怎么办？</strong></summary>

- **有 SSH 环境**：执行 `sh /mnt/us/amber-reader/start.sh --recover` 即可安全结束残留进程并恢复 Kindle 原生桌面。
- **无 SSH 环境**：长按电源键强制重启 Kindle，重启后启动器会自动清理失效锁文件。

</details>

<details>
<summary><strong>2. 支持哪些本地电子书？为什么个别书扫不到？</strong></summary>

支持 `.txt` 与无 DRM 加密的 `.epub`、`.mobi`、`.azw3`、`.azw`（暂不支持 KFX、PDF 或带 DRM 加密的书籍）。扫描时会自动跳过隐藏目录、`.sdr` 文件夹、系统词典、DRM 加密文件及空/损坏文件。

</details>

<details>
<summary><strong>3. 如何反馈问题才能更快定位？</strong></summary>

提交 [Bug 报告](https://github.com/sontallive/amber-reader/issues/new?template=bug_report.yml) 时请尽量附上：
1. Kindle 具体机型（如 KPW7 / Oasis 3 / PW5）与系统固件版本号；
2. 安泊阅读版本号（可在「设置 → 关于安泊阅读」查看）；
3. 清晰的操作复现步骤，以及 `/mnt/us/amber-reader/amber.log` 中对应时间段的日志。

</details>

---

## 版权声明与第三方开源许可

- **独立声明**：安泊阅读（Amber Reader）由 **独唱团** 独立开发，与 Amazon、Kindle 及 Legado 官方无关，相关名称及商标归各自权利人所有。
- **内容免责声明**：本软件仅提供本地文档排版与开放规则解析能力，**不提供、不内置亦不存储任何书籍或书源内容**；请尊重知识产权，阅读内容的版权归各自权利人所有。
- **发布说明**：本软件采用闭源方式分发，本仓库仅用于发布安装包与收集用户反馈。
- **第三方开源组件许可**：安装包及本仓库附带了所使用第三方开源组件的原始许可文本，详见 [licenses/](licenses/) 与 [UNICODE-LICENSE.txt](UNICODE-LICENSE.txt)。
