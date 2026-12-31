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
  <a href="https://sontallive.github.io/amber-reader/"><img src="https://img.shields.io/badge/Website-安泊阅读官网-B87223" alt="安泊阅读官网" /></a>
  <a href="https://github.com/sontallive/amber-reader/releases"><img src="https://img.shields.io/github/v/release/sontallive/amber-reader?include_prereleases&label=Release&color=111111" alt="Latest Release" /></a>
  <a href="https://github.com/sontallive/amber-reader/issues"><img src="https://img.shields.io/github/issues/sontallive/amber-reader?label=Issues&color=444444" alt="GitHub Issues" /></a>
</p>

<p align="center">
  <a href="#界面展示">界面展示</a> ·
  <a href="#安装教程">安装教程</a> ·
  <a href="#快速上手">快速上手</a> ·
  <a href="#产品特点">产品特点</a> ·
  <a href="#升级与卸载">升级与卸载</a> ·
  <a href="#常用目录与文件说明">常用目录</a> ·
  <a href="#常见问题">常见问题</a>
</p>

---

> [!NOTE]
> 本仓库为 **安泊阅读（Amber Reader）** 的**成品安装包发布与问题反馈（Issues）仓库**，不开放客户端源代码。
> 请前往 [Releases](https://github.com/sontallive/amber-reader/releases) 下载最新版本安装包，如遇到机型兼容、排版、书源或休眠问题，欢迎提交 [Issue](https://github.com/sontallive/amber-reader/issues/new/choose)。

## 界面展示

> 以下画面均为 Kindle Paperwhite（`1272 × 1696`，300 PPI）实机原生截屏合成展示。

<p align="center">
  <img src="assets/promo/01-brand-hero.png" alt="安泊阅读首页与沉浸阅读实机展示" width="100%" />
</p>

| 沉浸排版与五种画线笔触 | 全屏高清漫画阅览 |
| :---: | :---: |
| ![沉浸排版与五种画线笔触](assets/promo/02-reading-highlights.png) | ![全屏高清漫画阅览](assets/promo/03-manga-fullscreen.png) |

| 兼容 Legado 书源与书库插件 | 阅读统计与 Kindle 原生硬件直控 |
| :---: | :---: |
| ![兼容 Legado 书源与书库插件](assets/promo/04-sources-plugins.png) | ![阅读统计与 Kindle 原生硬件直控](assets/promo/05-stats-control.png) |

<p align="center">
  <img src="assets/promo/06-screensaver-quotes.png" alt="划线引文待机屏保" width="100%" />
</p>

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
- **顺手操控**：支持左侧点击下一页、反转实体翻页键、可选自动重力旋转（默认关闭以省电），直接使用 Kindle 原生系统键盘输入中英文；任意界面同时按住对角线两个角（左上+右下或右上+左下）可全刷闪屏截屏，PNG 保存在 `/mnt/us/screenshots/`。
- **多样式待机屏保**（设置 → 外观与字体 → 屏保设置）：
  - **书籍封面**：休眠时展示当前阅读书籍的封面（同时支持在线书籍与本地 EPUB / MOBI / AZW3；无封面或 TXT 书籍回退默认品牌封面）；
  - **划线引用**：休眠时展示书籍划线、书名与作者并每次唤醒自动轮换，内置「经典书摘 / 竖线引文 / 暗桌小票 / 复古票券 / 水墨邮票」5 款 16 阶灰阶排版；
  - **系统屏保**：休眠时交由 Kindle 原生系统展示其自带壁纸、自定义屏保或锁屏界面，唤醒后自动恢复当前阅读页。
- **省电待机与智能 Wi-Fi**：内置「智能 Wi-Fi」（阅读中按需联网缓存后自动断网），休眠后立即停网并暂停后台任务；插拔 USB 时自动交还系统 USB 界面。

---

## 安装教程

### 第一步：确认设备环境

- **必要前提**：Kindle 需已完成越狱（如 WinterBreak / LanguageBreak / AdBreak / xjb 等），并至少具备以下一种启动方式（二选一，也可以同时保留）：
  - **书库直接启动（推荐）**：已安装 **Universal Hotfix**（开启 SH Integration）或 **KPM**，可直接从 Kindle 原生书库点击 **「安泊阅读」** 封面启动；
  - **KUAL 启动**：已安装 **KUAL**，在 KUAL 菜单中选择 **「安泊阅读」** 启动。
- **选择适合的安装包（三选一）**：
  - **`amber-reader-kindlehf.tar.gz`**（推荐，约 10 MB）：适用于固件 **5.16.3 及以上** 的硬浮点系统（如 KPW5 / KPW6 / KPW7 / Oasis 3 新固件 / Scribe 等）；
  - **`amber-reader-kindlepw2.tar.gz`**（约 10 MB）：适用于固件 **5.16.3 以下** 的早期软浮点系统；
  - **`amber-reader-universal.tar.gz`**（约 19 MB）：**通用全兼容版**（内置双架构，启动时自动判断固件类型；不确定自己固件版本时直接选这个）。
- **兼容性提示**：目前已在 Kindle Oasis 3、KPW7（5.20+）等机型联调；不同固件与硬件平台的触控、刷新、实体键及休眠表现可能存在差异，欢迎在 [Issues](https://github.com/sontallive/amber-reader/issues) 中反馈你的机型与实测结果。

### 第二步：下载并解压安装包

1. 前往本仓库 [Releases](https://github.com/sontallive/amber-reader/releases) 页面，按上面说明选择下载对应的 **`.tar.gz`** 安装包（页面上的 `update.json` 与 `amber-update-*.zip` 仅供应用内自动更新使用，手动安装无需下载）。
2. 在电脑上将其**完整解压**：
   - **Windows**：使用 7-Zip / Bandizip / WinRAR 或系统自带解压工具解压（部分工具需先解压 `.gz` 得到 `.tar`，再解压 `.tar`）；
   - **macOS / Linux**：双击或执行 `tar -xzf amber-reader-*.tar.gz` 即可。
3. 解压完成后，你应该能直接看到以下 3 个目录（不要把压缩包本身直接拷进 Kindle）：
   - `amber-reader/` —— 应用本体与资源（**必需**）
   - `extensions/amber-reader/` —— KUAL 菜单入口，仅含 `config.xml` 与 `menu.json`（使用 KUAL 时需要）
   - `documents/AmberReader.sh` —— 书库快捷启动脚本（使用 SH Integration / KPM 时需要）

### 第三步：连接 Kindle 并拷贝文件

1. 使用数据线将 Kindle 连接到电脑：
   - **USB 存储机型**（如 Oasis 3、KPW5 等）：直接打开电脑上出现的 `Kindle` 盘符；
   - **MTP 机型**（如 KPW6、KPW7 等 12 代机型）：Windows 打开 **「此电脑 → Kindle → Internal Storage」**；macOS 可使用 OpenMTP 等支持 MTP 的传输工具打开内部存储。
2. 按下面顺序将对应文件拷入 Kindle 根目录（即 `/mnt/us/`）：
   1. **拷贝应用本体（必需）**：将解压得到的整个 **`amber-reader`** 文件夹，复制到 Kindle 根目录 → `/mnt/us/amber-reader/`。
   2. **添加书库快捷入口（推荐，可选）**：进入解压目录的 `documents/`，将 **`AmberReader.sh`** 复制到 Kindle 原有的 `documents/` 文件夹中 → `/mnt/us/documents/AmberReader.sh`。
   3. **添加 KUAL 菜单入口（使用 KUAL 时可选）**：进入解压目录的 `extensions/`，将里面的 **`amber-reader`** 文件夹复制到 Kindle 原有的 `extensions/` 文件夹中 → `/mnt/us/extensions/amber-reader/`。

> [!WARNING]
> **切勿在 macOS Finder 等工具中直接拖拽顶层 `documents` 或 `extensions` 文件夹并点击「替换（Replace）」！**
> 请按上述步骤只拷贝里面的**子文件/子文件夹**（或确认选择「合并」），以免误删 Kindle 原有的电子书或其他 KUAL 插件。

拷完后，Kindle 根目录中的最终结构应如下：

```text
Kindle 根目录 (/mnt/us/)
├── amber-reader/                  # 应用本体（必需，里面直接能看到 start.sh 与对应架构主程序）
│   ├── amber-reader-kindlehf      # 仅 kindlehf 与 universal 包包含
│   ├── amber-reader-kindlepw2     # 仅 kindlepw2 与 universal 包包含
│   ├── native-input-*
│   ├── start.sh
│   ├── icon.png
│   ├── assets/
│   ├── licenses/
│   ├── books/
│   └── fonts/
├── extensions/
│   └── amber-reader/              # KUAL 菜单入口（仅 2 个文件，使用 KUAL 时需要）
│       ├── config.xml
│       └── menu.json
└── documents/
    └── AmberReader.sh             # 书库直接启动入口（使用 SH Integration / KPM 时需要）
```

> [!TIP]
> **常见放错排查**：请确认 `/mnt/us/amber-reader/` 打开后就能直接看到 `start.sh`，不要多套一层目录（错误示例：`/mnt/us/amber-reader/amber-reader/start.sh`）；也不要把主程序放进 `extensions/amber-reader/`。

### 第四步：断开数据线并启动

1. 在电脑上安全弹出 Kindle 并拔下数据线（MTP 机型传输完成后直接拔线即可）。
2. 选择你配置的任意一种方式启动：
   - **书库直启**：等待几秒让 Kindle 书库完成索引，在书库中直接点击带图标的 **「安泊阅读」** 即可进入；
   - **KUAL 启动**：打开 **KUAL → 安泊阅读** 启动。

---

## 快速上手

安装启动后，可以按需完成以下常用配置：

1. **看本地电子书**：Kindle 原有 `documents/` 目录中的无 DRM 电子书（TXT / EPUB / MOBI / AZW3 / AZW）会自动被扫描，无需重复拷贝；也可以放入 `amber-reader/books/`，在书架右上角点 **「刷新」** 即可显示。
2. **更换正文字体**：将 `.ttf` / `.otf` 字体放入 Kindle 根目录的 `fonts/`（或 `amber-reader/fonts/`），打开任意书籍后点击屏幕中央 → **「字体」** 即可切换；精细分字体可在 **「设置 → 外观与字体 → 高级字体设置」** 中配置。
3. **手机扫码管理书源 / 净化 / 背景**：确保 Kindle 与手机连接同一 Wi-Fi，进入 **「书源管理 → 网页管理」**，用手机扫码即可导入 Legado 书源 JSON / 订阅链接、编辑正文净化规则或上传自定义阅读背景图。
4. **启用在线书库插件**：前往 **「设置 → 阅读与外观 → 插件」** 按需开启 Z-Library / OPDS / WebDAV。
5. **设置待机屏保**：前往 **「设置 → 外观与字体 → 屏保设置」**，可在 **书籍封面 / 划线引用 / 系统屏保**（交还 Kindle 原生屏保）之间切换。

---

## 升级与卸载

### 在线自动更新（推荐）

连接 Wi-Fi 后，打开 **「设置 → 关于安泊阅读」** 会自动检查最新版本（也可以点击「检查更新」手动查询）：

1. 发现新版本后会展示版本号、安装包大小与更新说明，**仅在你点击「下载并更新」后才会下载**，且只会拉取匹配本机架构的单份压缩包（约 10 MB）。
2. 更新包采用 Ed25519 签名与 SHA-256 校验，写入独立 A/B 更新槽；就绪后可点击 **「立即重启更新」**，或选择下次打开应用时自动生效。
3. 若新版试启动异常或中途断电，下次打开会自动回退到此前可正常使用的版本，不丢失阅读进度与书源数据。

### 手动覆盖升级

1. 请先在应用内正常退出正在运行的旧版「安泊阅读」（不要在运行中直接强行覆盖）。
2. 下载并解压新版对应的 `.tar.gz` 安装包（`kindlehf` / `kindlepw2` / `universal`），按「安装教程 · 第三步」将对应程序文件合并覆盖到 Kindle（`/mnt/us/amber-reader/`，以及你所使用的 `/mnt/us/extensions/amber-reader/` 或 `/mnt/us/documents/AmberReader.sh`）。
3. 升级仅更新程序与资源文件，**不会清空或覆盖**你的书籍、字体、背景、阅读进度、书签划线、账号配置与书源数据。

### 彻底卸载

1. 先正常退出「安泊阅读」。
2. 连接电脑，删除以下路径即可：
   - `/mnt/us/amber-reader/`
   - `/mnt/us/extensions/amber-reader/`（如安装了 KUAL 入口）
   - `/mnt/us/documents/AmberReader.sh` 及同名 `/mnt/us/documents/AmberReader.sh.sdr/`（如安装了书库入口）
3. 卸载不会影响 Kindle 共享目录 `documents/` 中的电子书、`fonts/` 中的字体或 `backgrounds/` 中的图片。

---

## 常用目录与文件说明

| 路径（相对 Kindle 根目录 `/mnt/us/`） | 用途说明 |
| --- | --- |
| `documents/` 或 `amber-reader/books/` | 放置本地 `.txt` / `.epub` / `.mobi` / `.azw3` / `.azw` 电子书（进入书架点刷新即可扫描） |
| `fonts/` 或 `amber-reader/fonts/` | 放置自定义正文字体（`.ttf` / `.otf`）；界面菜单默认沿用 Kindle 固件自带中文字体 |
| `backgrounds/` 或 `amber-reader/backgrounds/` | 放置自定义阅读背景图（`.jpg` / `.png` / `.webp`，也可通过手机网页管理端上传） |
| `screenshots/` | 应用内同时按住对角线两角生成的灰度 PNG 截屏（与 Kindle 系统共用，卸载时保留） |
| `amber-reader/imports/` | 放置待导入的 Legado 书源 JSON 或 `.js` 文件（亦支持网页管理端直接上传/粘贴） |
| `amber-reader/replaceRule.json` | 正文净化规则文件（亦可在网页管理端可视化编辑与预览） |
| `amber-reader/webdav.json` | 可选的 Legado 格式 WebDAV 阅读进度同步配置 |
| `amber-reader/amber.log` | 应用运行与启动器日志（反馈问题时可附上） |
| `amber-reader/diagnostics.jsonl` | 书源搜索与拉取的脱敏诊断日志（不含账号密码或正文） |

---

## 常见问题

<details>
<summary><strong>1. 书库里看不到「安泊阅读」，或点击后没有反应怎么办？</strong></summary>

- **书库看不到入口**：请确认设备已安装并启用 **SH Integration**（通常随 Universal Hotfix 提供）或 **KPM**，且 `AmberReader.sh` 确实放在 `/mnt/us/documents/` 下（等待 Kindle 书库完成索引，必要时重启一次 Kindle）。若未安装书库脚本支持，请改用 **KUAL → 安泊阅读** 启动。
- **点击后闪退或无反应**：请检查 `/mnt/us/amber-reader/start.sh` 是否存在（避免解压套娃成 `/mnt/us/amber-reader/amber-reader/`），并查看 `/mnt/us/amber-reader/amber.log` 中的启动日志。

</details>

<details>
<summary><strong>2. 运行中遇到卡屏或异常退出，系统桌面没有恢复怎么办？</strong></summary>

- **有 SSH 环境**：执行 `sh /mnt/us/amber-reader/start.sh --recover` 即可安全结束残留进程并恢复 Kindle 原生桌面。
- **无 SSH 环境**：长按电源键强制重启 Kindle，重启后启动器会自动清理失效锁文件。

</details>

<details>
<summary><strong>3. 支持哪些本地电子书？为什么个别书扫不到？</strong></summary>

支持 `.txt` 与无 DRM 加密的 `.epub`、`.mobi`、`.azw3`、`.azw`（暂不支持 KFX、PDF 或带 DRM 加密的书籍）。扫描时会自动跳过隐藏目录、`.sdr` 文件夹、系统词典、DRM 加密文件及空/损坏文件。

</details>

<details>
<summary><strong>4. 如何反馈问题才能更快定位？</strong></summary>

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
