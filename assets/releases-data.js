(function (global) {
  "use strict";

  const REPO = "sontallive/amber-reader";
  const RELEASE_BASE = "https://github.com/" + REPO + "/releases";

  function assetUrl(tag, name) {
    return RELEASE_BASE + "/download/" + encodeURIComponent(tag) + "/" + encodeURIComponent(name);
  }

  function makeStandardAssets(tag, sizes) {
    return [
      {
        key: "kindlehf",
        label: "kindlehf（固件 5.16.3+）",
        name: "amber-reader-kindlehf.tar.gz",
        size: sizes.kindlehf,
        url: assetUrl(tag, "amber-reader-kindlehf.tar.gz")
      },
      {
        key: "universal",
        label: "universal（通用全兼容）",
        name: "amber-reader-universal.tar.gz",
        size: sizes.universal,
        url: assetUrl(tag, "amber-reader-universal.tar.gz")
      },
      {
        key: "kindlepw2",
        label: "kindlepw2（固件 < 5.16.3）",
        name: "amber-reader-kindlepw2.tar.gz",
        size: sizes.kindlepw2,
        url: assetUrl(tag, "amber-reader-kindlepw2.tar.gz")
      }
    ];
  }

  /**
   * Built-in snapshot of all published releases (v0.1.0 – v0.1.6).
   * Renders immediately even offline or when GitHub API is rate-limited;
   * live API sync merges any newer releases published afterward.
   */
  const BUILTIN_RELEASES = [
    {
      tag: "v0.1.6",
      build: "build 7",
      date: "2027-01-02",
      publishedAt: "2027-01-01T17:26:04Z",
      isInitial: false,
      headline: "书籍「已读完」燕尾书签标记、终页完结卡片与书架四态筛选",
      summary: "支持从 v0.1.0 – v0.1.5 机内一键在线更新，新增封面右上角「已读完」书签标识、区分本地与在线追更的终页完结体验，以及书架四态筛选与「已读完沉底」排序。",
      otaNote: "已安装 v0.1.0 – v0.1.5 的用户，连接 Wi-Fi 后进入「设置 → 关于安泊阅读」即可一键在线更新（仅下载约 9.2 MB）。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.6",
      assets: makeStandardAssets("v0.1.6", {
        kindlehf: 9979992,
        universal: 19584637,
        kindlepw2: 9964121
      }),
      sha256: [
        "bfe121d72201537f4ed59ad3ea4eabb5e91e78c987c16f1a4133771f9a82216a  amber-reader-kindlehf.tar.gz",
        "e46a81830a446126abb653245eb26a8c05f537cdf5a0d1fe2d955dfcbe92a935  amber-reader-kindlepw2.tar.gz",
        "569bab7b720d75cb88a01ccae0b1559c6e4b43724ca931ab1a5d20ab23caab26  amber-reader-universal.tar.gz",
        "8720011e1a9f611db60ea338f3f0d542531a10e3c6e513f7279d4a0f7fa15b5f  amber-update-kindlehf.zip",
        "7cdaed9268916f65fe11e8baa0a24049e2b1552a06b2a56d577331ce980e470c  amber-update-kindlepw2.zip",
        "2b91591e2463e337f2b061cf5984ebdb974531c30bd5ef7deace56b3826d3e0c  update.json"
      ].join("\n"),
      changes: [
        {
          type: "feat",
          title: "书籍「已读完」视觉标记与全页面联动",
          details: [
            "已读完书籍在书架与首页封面右上角展示纯黑燕尾书签（带白色防吞没护边与 ✓ 图标，深浅封面与无封面书均清晰不遮挡），封面副标题自动切换为「已读完」。",
            "书架详情列表与「阅读统计」书籍记录行展示「✓ 已读完」胶囊及完读日期；首页顶部阅读卡片满格显示 100% 进度并切换为「重温」；「阅读统计」同步汇总已读完本数。"
          ]
        },
        {
          type: "feat",
          title: "终页自动完结体验与在线追更智能区分",
          details: [
            "本地书（及离线 / 已关追更在线书）在最后一章末页再翻一页时，自动标记为已读完并弹出柔墨「本书已读完」卡片，汇总累计阅读时长、翻页数与章节/笔记统计，支持撤销标记、返回书架、从头重读或留在末页。",
            "在线追更书末页再翻页仍先检查新章；暂无新章时可选择「标记已读完（关闭追更）」或「继续追更」，后续追出新章会自动解除旧的完读标记。",
            "重新打开已读完书籍查阅正文或划线笔记不会误清完读标记，仅在主动取消、从头重读或在线新章到达时变更。"
          ]
        },
        {
          type: "feat",
          title: "多入口手动标记与书架四态筛选排序",
          details: [
            "支持在书架单书菜单「••• → 书籍管理」直接标记或取消（无需打开书），也支持在阅读菜单「进度」面板右上角一键切换，方便正文读完但后附长附录的书籍。",
            "「书架布局与筛选」升级为「全部 / 在读 / 已读完 / 更新」四段筛选，并新增「已读完沉底」开关（开启后在读书籍优先靠前展示）。",
            "完读记录独立保存至 finished.json，无损兼容既有阅读进度、设置与同步格式。"
          ]
        }
      ]
    },
    {
      tag: "v0.1.5",
      build: "build 6",
      date: "2027-01-01",
      publishedAt: "2027-01-01T13:05:39Z",
      isInitial: false,
      headline: "EPUB / KF8 原生精排全面升级（脚注预览、注音、环绕、表格与 WOFF2）",
      summary: "支持从 v0.1.0 – v0.1.4 机内一键在线更新，新增书内脚注半屏预览卡片、Ruby 行间注音、卡片/气泡/跨页表格、图文环绕、首字下沉与 WOFF/WOFF2 内嵌字体，并进一步缩减安装包体积。",
      otaNote: "已安装 v0.1.0 – v0.1.4 的用户，连接 Wi-Fi 后进入「设置 → 关于安泊阅读」即可一键在线更新（仅下载约 9.2 MB）。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.5",
      assets: makeStandardAssets("v0.1.5", {
        kindlehf: 9933919,
        universal: 19496815,
        kindlepw2: 9923144
      }),
      sha256: [
        "908e5fd57d1f4e8c83d453d686c52b2a4a3c51a7752554aa36cdf64758c1851f  amber-reader-kindlehf.tar.gz",
        "5c9106f9851a3f9462f4478831bf03d258d99722d47c6577ffb6c467aceed856  amber-reader-kindlepw2.tar.gz",
        "3937541524041a119a14a981a1d8954be40c0cfe1444c710373c7e3d560a8b31  amber-reader-universal.tar.gz",
        "d7470af6747f86d99284e87091f0e12d93ce76114107e86f2ade0fd8504c4eb9  amber-update-kindlehf.zip",
        "9f0a19ace1ec32da5eaa2074509054faa660c18837832d091c4402d71725b4dd  amber-update-kindlepw2.zip",
        "218d58c088ed764b72fe533a6f7789eaa8bef23f5b3fc1dea6fcdc3f51fd7808  update.json"
      ].join("\n"),
      changes: [
        {
          type: "feat",
          title: "书内超链接跳转与脚注半屏预览卡片",
          details: [
            "支持点击正文脚注/注释上标直接弹出底部半屏预览卡片（长注支持分页与跳转原文）；点击目录或跨章内链自动跳转并在右上角提供「返回位置」一键回跳；兼容 KF8 内部位置链接。"
          ]
        },
        {
          type: "feat",
          title: "Ruby 行间注音、着重号、图文环绕与首字下沉",
          details: [
            "支持 <ruby> / <rt> 字顶注音（自动预留行顶空间防重叠）、中文着重号（text-emphasis）、字距（letter-spacing）、样式分割线与双细线框。",
            "支持块级插图与侧栏左右浮动图文环绕（float / clear）以及 2–3 行章首大字下沉（::first-letter / .dropcap）。"
          ]
        },
        {
          type: "feat",
          title: "水墨卡片盒模型、聊天气泡、复杂跨页表格与 WOFF2 内嵌字体",
          details: [
            "支持 16 阶水墨底色与实线/点线边框、自适应聊天气泡、胶囊标签、字符级行内小图标、flex 横向多列、合并单元格表格网格及超长单元格跨页切分。",
            "单书支持最多 32 款内嵌字体并新增 WOFF / WOFF2 网页字体解包，增强 CSS3 选择器与伪元素兼容。"
          ]
        },
        {
          type: "fix",
          title: "单章多图去重兼容修复与安装包瘦身",
          details: [
            "修复古籍评注本单章复用数百个行内批注小图触发插图上限导致无法打开的问题，按独立图片资源去重计费并保护正文大图清晰度。",
            "发布产物开启符号表裁剪，在大幅增强排版能力的同时整体安装包体积较 v0.1.4 更轻巧。"
          ]
        }
      ]
    },
    {
      tag: "v0.1.4",
      build: "build 5",
      date: "2027-01-01",
      publishedAt: "2027-01-01T07:35:33Z",
      isInitial: false,
      headline: "统一顶部状态栏、9 档段落间距滑杆与局域网防火墙修复",
      summary: "支持从 v0.1.0 – v0.1.3 机内一键在线更新，补齐菜单与二级页顶部状态栏，并优化段落间距、局域网网页管理连接与 EPUB 图片排版。",
      otaNote: "已安装 v0.1.0 – v0.1.3 的用户，连接 Wi-Fi 后进入「设置 → 关于安泊阅读」即可一键在线更新（仅下载约 9.6 MB）。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.4",
      assets: makeStandardAssets("v0.1.4", {
        kindlehf: 10339753,
        universal: 20313166,
        kindlepw2: 10332836
      }),
      sha256: [
        "bd8c17bce7d9d49171333152617f23677d9efdde50fe4e21a74a928029766993  amber-reader-kindlehf.tar.gz",
        "2b9cbb789fef0cd50a7acb11e9fc9d6e11c569af626888fe6d856615ed7121d3  amber-reader-kindlepw2.tar.gz",
        "9aebae5840168088df6a27392e764978db61a0f8563a5da4b9d73cbbaa19ad0c  amber-reader-universal.tar.gz",
        "badc0bc6a84d4e82c3cf958e1cc61e0af7c4b77e305d0d46d0afa5559947ea12  amber-update-kindlehf.zip",
        "b761ba7003ec2c91ff809f7dd6059e9ee651114f066545309480f3b70678b198  amber-update-kindlepw2.zip",
        "a23ba4ae308f93b6c9b5dd98ab52e52f8568f73e9ffb85086844398a5fa076f9  update.json"
      ].join("\n"),
      changes: [
        {
          type: "feat",
          title: "阅读菜单与全屏二级页面统一显示顶部状态栏",
          details: [
            "文本与漫画阅读菜单栏顶部及全部全屏二级子页面统一展示系统状态栏（时间、Wi-Fi、蓝牙、电量与充电标识），界面信息与交互体验更一致。",
            "支持每 60 秒自动刷新电量与像素级分钟时钟局刷，不影响纯阅读画面与模态弹层。"
          ]
        },
        {
          type: "feat",
          title: "段落间距升级为多档连续滑杆调节",
          details: [
            "将原先的段落间距开关升级为 0.00em–2.00em 共 9 档调节滑杆（步进 0.25em），支持拖动实时预览与微调按钮，并无损兼容迁移旧版配置。"
          ]
        },
        {
          type: "fix",
          title: "修复局域网「网页管理」在网卡别名环境被防火墙拦截",
          details: [
            "修复 Kindle 绑定 wlan0:0 等 IPv4 别名（如 LAN 文件服务固定虚拟地址）时，网页管理写入异常防火墙规则导致手机无法连通的问题。",
            "优先选择真实 Wi-Fi 主接口，并在程序与防火墙脚本双层剥离 :alias 后缀，仅存在别名地址时也可正常放行连接。"
          ]
        },
        {
          type: "improve",
          title: "EPUB 兼容性与图片排版优化",
          details: [
            "支持含冒号混淆相对路径的 EPUB 书籍解析与自动重扫，修复此前无法扫描或打不开的问题。",
            "支持 EPUB 图片的 em/rem/px/pt 宽高与 max-width CSS 约束，避免行内小图标、脚注徽章等被拉伸占满整页。",
            "提升单章样式表与规则解析上限，并优化 CSS 选择器匹配缓存性能。"
          ]
        },
        {
          type: "improve",
          title: "阅读背景定时全刷优化",
          details: [
            "开启阅读背景时，定时全刷清残影与品质模式切章改为整屏全刷，统一清理页眉页脚与四边背景花边残影、消除内区接缝；普通翻页与扫动翻页继续保持正文内区局部刷新。"
          ]
        }
      ]
    },
    {
      tag: "v0.1.3",
      build: "build 4",
      date: "2027-01-01",
      publishedAt: "2026-12-31T20:01:00Z",
      isInitial: false,
      headline: "阅读背景内区局刷、5%–100% 质感滑杆与本地时区时钟修复",
      summary: "大幅提升阅读背景翻页观感，四边花边静止不闪动，背景深浅支持无级精细调节，并修复 Kindle 本地时间与屏保日期偏差。",
      otaNote: "支持从 v0.1.0 – v0.1.2 机内一键在线更新。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.3",
      assets: makeStandardAssets("v0.1.3", {
        kindlehf: 10331176,
        universal: 20291211,
        kindlepw2: 10318952
      }),
      sha256: [
        "391678051d012d3e53d1971a41da4cbbaa9d8d8ad03ed80229e96ce2b2a527cd  amber-reader-kindlehf.tar.gz",
        "0f1e845f29ff540b5f9d847443b4b7c38d77852f72fb68b9c11dc6408f6b3fe4  amber-reader-kindlepw2.tar.gz",
        "3cdc8618e7d1535f1486798bca242756654cc9485f1ea335810953d903ff1cad  amber-reader-universal.tar.gz",
        "b6afa17bda2141317f69be944493536ebafda49692c5f725264b018998750ec5  amber-update-kindlehf.zip",
        "7b750271c8e335a22af1f139f5acf5286cbcc99b14cd183fc1764d18257fbec3  amber-update-kindlepw2.zip",
        "9e791b29d2bb5cce637705c3ac436f246dce4029d0d8ad4a45b7bad176614064  update.json"
      ].join("\n"),
      changes: [
        {
          type: "improve",
          title: "阅读背景正文内区局部刷新（花边静止不闪烁）",
          details: [
            "开启阅读背景时，普通翻页局刷、扫动翻页（含 MTK 硬件扫动与软件分段扫动）及定时全刷均限定在 8 像素对齐的正文内区执行。",
            "页眉、页脚变化区域按独立 2D 岛屿分别刷新，让四边装饰花边在翻页时保持静止不闪动；跨页累积记录脏区范围，章末短页也能彻底清理前页满屏残影。"
          ]
        },
        {
          type: "feat",
          title: "阅读背景质感深浅升级为 5%–100% 精细调节",
          details: [
            "将原先「淡 / 适中 / 浓」三档升级为 5%–100% 连续百分比调节（100% 保留完整纯黑墨水对比度），无损兼容迁移旧版配置。",
            "优化浅色页面四边细花边背景的灰阶校准，带透明通道的 PNG / WebP 背景图正确叠白合成；解耦底图解码缩放缓存，拖动滑杆实时预览更顺滑。",
            "Kindle 实时预览抽屉、背景图库以及局域网网页管理端统一升级为滑杆与微调按钮。"
          ]
        },
        {
          type: "fix",
          title: "修复 Kindle 本地时区时钟与屏保日期偏差",
          details: [
            "修复静态 musl 无法解析 Kindle 自定义时区文件而退回 UTC 的问题，Kindle 端统一读取系统本地时间并在启动与唤醒时缓存。",
            "同步复用缓存的本地时区偏移，修复休眠引文屏保日期与实际本地时间不一致的问题。"
          ]
        }
      ]
    },
    {
      tag: "v0.1.2",
      build: "build 3",
      date: "2027-01-01",
      publishedAt: "2026-12-31T18:42:57Z",
      isInitial: false,
      headline: "网页端流式传书、在线章节插图与 rotate=3 竖屏机型修复",
      summary: "新增手机/电脑浏览器无线传书与在线书源章节插图显示，并修复多款物理横屏面板 Kindle 启动失败的兼容性问题。",
      otaNote: "支持从 v0.1.0 / v0.1.1 机内一键在线更新。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.2",
      assets: makeStandardAssets("v0.1.2", {
        kindlehf: 10313995,
        universal: 20264517,
        kindlepw2: 10305429
      }),
      sha256: [
        "6f6b7d79e7dadc0a38a8df558549b0c222c405281c791172183241262e9cdb48  amber-reader-kindlehf.tar.gz",
        "01cf0d601c1db227711498aeafe0466b8c96b040741840ef929f84fc0167ed8f  amber-reader-kindlepw2.tar.gz",
        "693ca161c3aa12f13c67ca62593c4815e708537a9041e742bb79d5cfa2793137  amber-reader-universal.tar.gz",
        "daff5ed56c16b65f9dfb73d0954b6a775091fc96d881bebba8e3f386e66bda48  amber-update-kindlehf.zip",
        "7bd54001f623b6a70743b12167e1d29040f8f6c12826e20bfa1e16b158a34ecb  amber-update-kindlepw2.zip",
        "aec84af07b370c5c3d544b97b7684a54d1abc2342c692ab456318378fd755ffc  update.json"
      ].join("\n"),
      changes: [
        {
          type: "feat",
          title: "局域网网页端本地传书（流式上传）",
          details: [
            "网页管理端新增本地传书页面，支持通过手机或电脑浏览器向 Kindle 流式上传 TXT、EPUB、MOBI、AZW、AZW3 电子书，不占用大量内存。",
            "自动校验格式与体积，写入 Kindle 根目录 documents/（或 amber-reader/books/）并自动处理重名，上传完成后书架立即刷新可见。"
          ]
        },
        {
          type: "feat",
          title: "在线书源章节插图渲染与本地缓存",
          details: [
            "支持解析并渲染在线书源章节中的 <img> 插图（适配墨水屏灰度缩放与像素预算），支持 data: 内联图片与自定义请求头。",
            "支持书源 imageDecode 脚本解码与本地磁盘缓存，减少重复拉取并支持已缓存章节离线看图。"
          ]
        },
        {
          type: "fix",
          title: "EPUB 插图与样式兼容修复",
          details: [
            "新增对 EPUB 中 CSS background-image / background url(...) 背景插图的提取与展示支持。",
            "完善 EPUB 图片宽度样式解析，改善多图和限定宽度插图的排版效果。"
          ]
        },
        {
          type: "fix",
          title: "修复 rotate=3 竖屏机型与横屏启动兼容性问题",
          details: [
            "修复 PW2 / PW3 / PW4 / Voyage / Basic 1–3 / Oasis 1 等物理横屏面板机型（竖屏状态内核上报 rotate=3）启动校验失败无法进入的问题，并保持触控与实体翻页键映射一致。",
            "支持 0↔2 与 3↔1 两种面板规范的 180° 倒置旋转；从横屏启动时自动切回正向竖屏运行，退出时恢复原系统方向。"
          ]
        }
      ]
    },
    {
      tag: "v0.1.1",
      build: "build 2",
      date: "2026-12-31",
      publishedAt: "2026-12-31T13:29:01Z",
      isInitial: false,
      headline: "对角线双角截屏体验优化与原生闪屏确认",
      summary: "优化双指对角线截屏手感、热区与多指触控稳定性，截屏直接保存在 Kindle 根目录 screenshots/ 中。",
      otaNote: "支持从 v0.1.0 机内一键在线更新。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.1",
      assets: makeStandardAssets("v0.1.1", {
        kindlehf: 10173718,
        universal: 19979716,
        kindlepw2: 10164118
      }),
      sha256: [
        "db99d448ef20fb6efb227a51da2ac08ef0df9040721fa21f36943669aa14985a  amber-reader-kindlehf.tar.gz",
        "16cb5842422abc570d4666fe4aa57a4e32f0f2cabf62f947c286f9a1bd110b2f  amber-reader-kindlepw2.tar.gz",
        "04deaaeb86afe478e7891e570a0ae3b5b06ade2649dd10b126c74a17a1b45556  amber-reader-universal.tar.gz",
        "7c2e79c96a9510f0d504ab59883db784278b3afecd998d31f113cebc7719e634  amber-update-kindlehf.zip",
        "9ebd0bc5b89be485cf0c2f1ed925c1911b13ff128c05453c2d383c8360c9bdc6  amber-update-kindlepw2.zip",
        "3566d17bcc7cb7c45fbe9f6d239426ad5dd09e212114fb1a577d0ac6e41852df  update.json"
      ].join("\n"),
      changes: [
        {
          type: "improve",
          title: "对角线双角截屏增加 GC16 全刷闪屏确认",
          details: [
            "任意界面同时按住屏幕对角线两个角（左上+右下或右上+左下）触发截屏后，立即执行一次 GC16 全刷闪屏确认，与 Kindle 原生系统手感一致且不污染截取画面。"
          ]
        },
        {
          type: "improve",
          title: "放宽角落触控热区并改用本地时间命名",
          details: [
            "将角落判定热区从短边 1/10 放宽至 1/6，更易触发且不误触翻页或双底角握持。",
            "截屏灰度 PNG 保存在 Kindle 根目录 screenshots/（与 Kindle 原生系统共用），文件名改为易读的本地时间格式 screenshot-YYYYMMDD-HHMMSS-xxxx.png。"
          ]
        },
        {
          type: "fix",
          title: "修复多指触控幽灵触点导致吞掉截屏的问题",
          details: [
            "修复部分触控驱动同时上报 BTN_TOUCH 时在非 0 槽位误入幽灵触点，导致对角截屏手势被忽略的问题。"
          ]
        }
      ]
    },
    {
      tag: "v0.1.0",
      build: "build 1",
      date: "2026-12-31",
      publishedAt: "2026-12-31T12:26:17Z",
      isInitial: true,
      headline: "安泊阅读（Amber Reader）首个公开发布版本",
      summary: "专为越狱 Kindle 原生打造的 16 阶墨水屏阅读器首发上线，集全格式本地精排、漫画、Legado 书源、插件、划线屏保与签名在线更新于一身。",
      otaNote: "首个公开基线版本（build 1），支持后续全部版本机内一键在线升级。",
      htmlUrl: RELEASE_BASE + "/tag/v0.1.0",
      assets: makeStandardAssets("v0.1.0", {
        kindlehf: 10172385,
        universal: 19976108,
        kindlepw2: 10162283
      }),
      sha256: [
        "8e8955fe377f9b0f3b91057a2060eba37c578e7906ec40a24ace1122e9c87f1c  amber-reader-kindlehf.tar.gz",
        "38e83cd0e29f8b2c91711ae64aa9e46d85b92979899cdc7f5268163246b0274e  amber-reader-kindlepw2.tar.gz",
        "72cfd882426a5576bce00c0e26cf7890f1f59125d3c9d46caa34c0fb01c331f9  amber-reader-universal.tar.gz",
        "f4db62bf8afb27f58bd79a92dbb3fe60cb7d0ad70838883ecfbda0aa72fc4c18  amber-update-kindlehf.zip",
        "fd76b61405c4ae88ee6bf798ecca50860ddcf24c49f81d9e687aab70537e580e  amber-update-kindlepw2.zip",
        "fe39554784ca5c9fc47be980cb2d2b9f9feea13836602c32eccacf9cfed41df9  update.json"
      ].join("\n"),
      changes: [
        {
          type: "feat",
          title: "本地电子书精排与无边框全屏漫画",
          details: [
            "原生支持 TXT 与无 DRM 的 EPUB（2/3）、MOBI / AZW / AZW3（KF8），自动扫描 Kindle 根目录 documents/ 与 amber-reader/books/。",
            "支持书内嵌入字体与高级分字体配置、四边独立边距、纯图漫画自动裁边 / 横图旋转 / 日漫右翻、插图全屏放大，以及 16 阶纸纹与自定义阅读背景。"
          ]
        },
        {
          type: "feat",
          title: "兼容 Legado 开放书源与手机扫码网页管理",
          details: [
            "支持声明式规则与常见 JS 脚本书源、全源并发搜索、发现页、批量追更、智能换源、提前下载与离线续读。",
            "同一 Wi-Fi 下手机扫码即可管理书源、订阅、正文净化规则（replaceRule.json）及阅读背景图。"
          ]
        },
        {
          type: "feat",
          title: "内置 Z-Library、OPDS、WebDAV 在线书库插件",
          details: [
            "在「设置 → 阅读与外观 → 插件」按需启用，下载书籍直接保存至 Kindle 根目录 documents/，原生系统与安泊阅读均可直接打开。"
          ]
        },
        {
          type: "feat",
          title: "页书签、跨页画线、阅读统计与进度同步",
          details: [
            "支持下拉挂书签与同章跨页连续画线（5 种笔迹样式）、阅读统计、电量日志，以及通过 webdav.json 同步 Legado 格式阅读进度。"
          ]
        },
        {
          type: "feat",
          title: "墨水屏刷新策略与多样式待机屏保",
          details: [
            "独立界面/正文刷新档位与智能 Wi-Fi 省电待机，休眠屏保支持书籍封面、划线引用（5 款 16 阶排版）与 Kindle 系统屏保三种模式。"
          ]
        },
        {
          type: "feat",
          title: "应用内 Ed25519 签名 A/B 双槽自动更新",
          details: [
            "在「设置 → 关于安泊阅读」自动检查 GitHub Releases 新版本，按本机架构仅拉取单份压缩包，验签与 SHA-256 校验通过后试启动，异常自动回退不丢数据。"
          ]
        }
      ]
    }
  ];

  function formatSizeMB(bytes) {
    if (typeof bytes !== "number" || !Number.isFinite(bytes) || bytes <= 0) return "";
    return (bytes / (1024 * 1024)).toFixed(1) + " MB";
  }

  function formatDateCST(iso) {
    if (!iso) return "";
    const d = new Date(iso);
    if (Number.isNaN(d.getTime())) return "";
    // Display in Beijing Time (UTC+8) consistently for Chinese users
    const cst = new Date(d.getTime() + 8 * 60 * 60 * 1000);
    const y = cst.getUTCFullYear();
    const m = String(cst.getUTCMonth() + 1).padStart(2, "0");
    const day = String(cst.getUTCDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function cleanUserPaths(text) {
    return String(text || "")
      .replace(/\/mnt\/us\//g, "Kindle 根目录 ")
      .replace(/\/mnt\/us\b/g, "Kindle 根目录")
      .replace(/\*\*/g, "")
      .replace(/`/g, "")
      .trim();
  }

  function inferChangeType(title) {
    const t = String(title || "");
    if (/修复|解决|兼容修复|拦截|偏差|幽灵/.test(t)) return "fix";
    if (/优化|提升|放宽|改善|刷新|性能/.test(t) && !/新增|升级为|支持/.test(t)) return "improve";
    if (/优化|定时全刷|局部刷新/.test(t)) return "improve";
    return "feat";
  }

  /**
   * Parse a GitHub Release API item for versions published after the built-in snapshot.
   */
  function parseGitHubRelease(raw) {
    const tag = raw.tag_name || "";
    const body = String(raw.body || "");
    const buildMatch = body.match(/build\s+(\d+)/i);
    const build = buildMatch ? "build " + buildMatch[1] : "";
    const date = formatDateCST(raw.published_at) || "";

    // Extract "更新内容" or "核心功能一览" bullets
    const sectionMatch = body.match(/###\s*(?:更新内容|核心功能一览|更新日志)[\r\n]+([\s\S]*?)(?=\n###\s|$)/);
    const changes = [];
    if (sectionMatch) {
      const lines = sectionMatch[1].split(/\r?\n/);
      let current = null;
      lines.forEach(function (line) {
        const topBullet = line.match(/^- \*\*(.+?)\*\*[：:]?\s*(.*)$/);
        const plainTop = !topBullet && line.match(/^- (.+)$/);
        const subBullet = line.match(/^\s{2,}- (.+)$/);
        if (topBullet) {
          current = {
            type: inferChangeType(topBullet[1]),
            title: cleanUserPaths(topBullet[1]),
            details: topBullet[2] ? [cleanUserPaths(topBullet[2])] : []
          };
          changes.push(current);
        } else if (subBullet && current) {
          current.details.push(cleanUserPaths(subBullet[1]));
        } else if (plainTop) {
          current = {
            type: inferChangeType(plainTop[1]),
            title: cleanUserPaths(plainTop[1]),
            details: []
          };
          changes.push(current);
        }
      });
    }

    if (changes.length === 0) {
      changes.push({
        type: "feat",
        title: cleanUserPaths(raw.name || tag),
        details: ["详见 GitHub Release 完整发布说明。"]
      });
    }

    // Extract SHA-256 block if present
    const shaMatch = body.match(/```(?:text)?\s*\n([\s\S]*?)```/);
    const sha256 = shaMatch ? shaMatch[1].trim() : "";

    // Extract manual package assets
    const rawAssets = Array.isArray(raw.assets) ? raw.assets : [];
    const byName = {};
    rawAssets.forEach(function (a) {
      byName[a.name] = a;
    });
    const wanted = [
      { key: "kindlehf", label: "kindlehf（固件 5.16.3+）", name: "amber-reader-kindlehf.tar.gz" },
      { key: "universal", label: "universal（通用全兼容）", name: "amber-reader-universal.tar.gz" },
      { key: "kindlepw2", label: "kindlepw2（固件 < 5.16.3）", name: "amber-reader-kindlepw2.tar.gz" }
    ];
    const assets = wanted.map(function (w) {
      const hit = byName[w.name];
      return {
        key: w.key,
        label: w.label,
        name: w.name,
        size: hit ? hit.size : 0,
        url: hit ? hit.browser_download_url : assetUrl(tag, w.name)
      };
    });

    const headline = changes.slice(0, 2).map(function (c) { return c.title; }).join(" · ");

    return {
      tag: tag,
      build: build,
      date: date,
      publishedAt: raw.published_at || "",
      isInitial: false,
      headline: headline || ("安泊阅读 " + tag),
      summary: "来自 GitHub Releases 实时同步的最新发布记录。",
      otaNote: "已安装旧版本的用户，连接 Wi-Fi 后进入「设置 → 关于安泊阅读」即可一键在线更新。",
      htmlUrl: raw.html_url || (RELEASE_BASE + "/tag/" + encodeURIComponent(tag)),
      assets: assets,
      sha256: sha256,
      changes: changes,
      fromLiveApi: true
    };
  }

  /**
   * Fetch GitHub Releases and merge with built-in curated snapshots.
   * Newer versions from GitHub are automatically prepended; existing built-in entries
   * keep curated Chinese copy while refreshing exact file sizes / links.
   */
  function syncReleases() {
    return fetch("https://api.github.com/repos/" + REPO + "/releases?per_page=30", {
      headers: { Accept: "application/vnd.github+json" }
    })
      .then(function (r) {
        if (!r.ok) return null;
        return r.json();
      })
      .then(function (list) {
        if (!Array.isArray(list) || list.length === 0) {
          return { releases: BUILTIN_RELEASES.slice(), liveSynced: false, addedCount: 0 };
        }
        const builtinMap = {};
        BUILTIN_RELEASES.forEach(function (rel) {
          builtinMap[rel.tag] = rel;
        });

        const merged = [];
        const seen = {};
        let addedCount = 0;

        list.forEach(function (raw) {
          if (!raw || raw.draft || !raw.tag_name) return;
          const tag = raw.tag_name;
          seen[tag] = true;
          if (builtinMap[tag]) {
            const base = Object.assign({}, builtinMap[tag]);
            if (Array.isArray(raw.assets) && raw.assets.length > 0) {
              const sizeMap = {};
              raw.assets.forEach(function (a) {
                sizeMap[a.name] = a;
              });
              base.assets = base.assets.map(function (a) {
                const hit = sizeMap[a.name];
                return hit
                  ? Object.assign({}, a, { size: hit.size, url: hit.browser_download_url })
                  : a;
              });
            }
            merged.push(base);
          } else {
            merged.push(parseGitHubRelease(raw));
            addedCount += 1;
          }
        });

        BUILTIN_RELEASES.forEach(function (rel) {
          if (!seen[rel.tag]) merged.push(rel);
        });

        return { releases: merged, liveSynced: true, addedCount: addedCount };
      })
      .catch(function () {
        return { releases: BUILTIN_RELEASES.slice(), liveSynced: false, addedCount: 0 };
      });
  }

  function initMobileNav() {
    const toggle = document.getElementById("navToggle");
    const drawer = document.getElementById("navMobile");
    if (!toggle || !drawer) return;

    function setOpen(open) {
      drawer.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
    }

    toggle.addEventListener("click", function () {
      setOpen(!drawer.classList.contains("is-open"));
    });

    drawer.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setOpen(false);
      });
    });
  }

  global.AmberData = {
    REPO: REPO,
    BUILTIN_RELEASES: BUILTIN_RELEASES,
    formatSizeMB: formatSizeMB,
    formatDateCST: formatDateCST,
    syncReleases: syncReleases,
    initMobileNav: initMobileNav,
    TYPE_META: {
      feat: { label: "新功能", cls: "change-tag--feat" },
      improve: { label: "体验优化", cls: "change-tag--improve" },
      fix: { label: "问题修复", cls: "change-tag--fix" }
    }
  };
})(window);
