# Typola Rebranding & Integration Plan

## Context

将 Typora 1.9.5 (Windows) 完全重新打包为 "Typola" 品牌，整合目录下的 3 个软件包（typora-copilot、typora-plugin、winmm.dll patch）以及第 4 个 GitHub 项目 typora-terminal。

源文件位于 `C:\yys\Typora\`（已解压安装），目标输出全新的 Typola 品牌应用。

---

## 核心发现

1. **app.asar 中的 atom.js 是加密的**（base64 编码），无法修改内部 Typora 引用
2. **Typora 的 `ty-` CSS 前缀和 `typora://` 协议是内部架构**，修改会破坏应用
3. **copilot 和 plugin 已经预装在 `resources/` 中**——只需重新品牌和更新
4. **winmm.dll 已存在于安装目录**（用于激活 patch）
5. **typora-terminal 是 xterm.js 终端插件**，已有预编译的 `terminal/index.js`

## 品牌替换策略

### 安全可修改（仅用户可见文本）
- 窗口标题、标题栏文字
- package.json 元数据（name, author, homepage, concat）
- conf.default.json 中的 URL
- 所有 locale 文件中的 "Typora" → "Typola"
- 文档文件 (Docs/*.md)
- copilot 插件元数据
- page-dist/*.html 页面
- plugin 系统的可见字符串

### 不可修改（内部架构，修改会破坏应用）
- `ty-` CSS 类名前缀
- `typora://` 协议 URL
- DOM IDs (typora-sidebar, typora-quick-open 等)
- JS 函数/变量名 (typoraVersion, exitTypora 等)
- `--tyopt=` CLI 参数
- `typora-root-url` YAML front-matter key
- atom.js 加密内容

---

## 实施步骤

### 步骤 1: 创建目标目录并复制安装文件
- 目标: `C:\yys\Typola\`
- 从 `C:\yys\Typora\` 复制所有文件
- 重命名 `Typora.exe` → `Typola.exe`

### 步骤 2: 修改 package.json
- `C:\yys\Typola\resources\package.json`
  - name: "Typora" → "Typola"
  - author: "typora.io" → "typola.io"
  - homepage: "https://typora.io" → "https://typola.io"
  - concat: "hi@typora.io" → "hi@typola.io"
- `C:\yys\Typola\resources\copilot\package.json`
  - name: "typora-copilot" → "typola-copilot"
  - description: "GitHub Copilot plugin for Typola"
  - keywords 中 "Typora" → "Typola"
  - homepage/repository/bugs URL 保持不变（指向原项目）

### 步骤 3: 修改 window.html
- `<title>Typora</title>` → `<title>Typola</title>`
- `#title-text` 内容 "Typora" → "Typola"
- 保留所有 `typora-` CSS 类名和 `typora://` 协议

### 步骤 4: 修改 conf.default.json
- `https://support.typora.io/Shortcut-Keys/#windows--linux`
  → `https://support.typola.io/Shortcut-Keys/#windows--linux`

### 步骤 5: 修改所有 locale 文件（~151 处引用）
- 39 个 locale 目录 × 4 个 JSON 文件
- 将所有 "Typora" 替换为 "Typola"
- 将 `typora.io` URL 替换为 `typola.io`
- 将 `hi@typora.io` 替换为 `hi@typola.io`
- 将 `support.typora.io` 替换为 `support.typola.io`
- 将 `theme.typora.io` 替换为 `theme.typola.io`

### 步骤 6: 修改页面文件 (page-dist/)
- `page-dist/index.html` - Typora → Typola
- `page-dist/local-setting.html` - Typora → Typola
- `page-dist/setting.html` - Typora → Typola
- `page-dist/welcome.html` - Typora → Typola
- `page-dist/static/js/localSettingIndex.*.chunk.js` - Typora → Typola（可见文本）

### 步骤 7: 修改 HTML 页面
- `html/content.html` - 用户可见文本中 "Typora" → "Typola"
- `html/preview.html` - 标题中 "Typora" → "Typola"

### 步骤 8: 修改 plugin 系统可见文本
- 插件控制台横幅、警告消息、菜单项中的 "Typora" → "Typola"
- 保留内部函数名（typoraVersion, exitTypora 等）
- 保留配置路径（.config/typora_plugin/ → .config/typola_plugin/）

### 步骤 9: 修改 copilot 文件
- `copilot/README.md` 和 `copilot/README.zh-CN.md` 中的 "Typora" → "Typola"

### 步骤 10: 修改文档文件 (Docs/*.md)
- 所有 markdown 文档中的 "Typora" → "Typola"

### 步骤 11: 修改 appsrc 文件
- `appsrc/finder-worker.js` - 用户可见字符串
- `appsrc/window/frame.js` - 用户可见字符串（仅改字符串，不改函数名）

### 步骤 12: 集成 typora-terminal
- 复制 `/tmp/typora-terminal/terminal/` → `resources/plugin/terminal/`
- 复制 `/tmp/typora-terminal/addons/` → `resources/plugin/terminal/addons/`
- 复制 `/tmp/typora-terminal/css/` → `resources/plugin/terminal/css/`
- 创建 plugin 入口文件 `resources/plugin/terminal/init.js`
- 修改 `/tmp/typora-terminal/terminal/index.js` 中的 "typora" → "typola" （CSS 类名、ID 等）
- 在 `resources/plugin/index.js` 中注册 terminal 加载

### 步骤 13: 验证和整理
- 确认所有可见 "Typora" 已替换为 "Typola"
- 确认 `typora://` 协议、`ty-` CSS 前缀未被修改
- 确认 `typora-terminal` 样式/脚本 ID 已更新为 `typola-terminal`

### 步骤 14: 创建启动/分发说明
- 生成使用说明
- 创建 Typola 专属的版本文件

---

## 文件修改清单（关键文件）

| 优先级 | 文件路径 | 修改类型 |
|--------|---------|---------|
| P0 | `resources/package.json` | 元数据 |
| P0 | `resources/window.html` | 窗口标题 |
| P0 | `resources/conf.default.json` | URL |
| P0 | `resources/locales/*/Front.json` | 全部 39 locale |
| P0 | `resources/locales/*/Menu.json` | 全部 39 locale |
| P0 | `resources/locales/*/Panel.json` | 全部 39 locale |
| P0 | `resources/locales/*/Welcome.json` | 全部 39 locale |
| P1 | `resources/page-dist/*.html` | 页面文本 |
| P1 | `resources/html/content.html` | 用户文本 |
| P1 | `resources/html/preview.html` | 标题 |
| P1 | `resources/copilot/package.json` | 元数据 |
| P1 | `resources/copilot/README.md` | 文档 |
| P1 | `resources/copilot/README.zh-CN.md` | 文档 |
| P1 | `resources/Docs/*.md` | 文档 |
| P2 | `resources/plugin/**/*.js` | 插件文本 |
| P2 | `resources/appsrc/**/*.js` | 用户文本 |
| P3 | `Typora.exe` → `Typola.exe` | 重命名 |
| P3 | typora-terminal 集成 | 新文件 |

---

## 验证方法

1. 确认窗口标题显示 "Typola"
2. 确认标题栏显示 "Typola"
3. 确认关于对话框显示 "Typola"
4. 确认菜单项显示 "About Typola", "Hide Typola", "Quit Typola"
5. 确认欢迎页显示 "Welcome to Typola"
6. 确认设置面板中的激活/许可证文字使用 "Typola"
7. 确认 plugin 控制台横幅显示 "typola_plugin"
8. 确认 Typola.exe 可正常启动
9. 确认终端插件可通过面板打开
10. 确认 copilot 插件正常工作
