# 我自制的学术主页模板

**[查看模板演示](https://jingqiwen.github.io/)**

这是我用 HTML、CSS 和 JavaScript 制作的个人学术主页模板，适配电脑和手机。页面包含交互星空、地球光标、学习日记、项目展示、获奖证书墙、笔记和摄影作品集，支持明暗主题切换。

温景淇的[正式学术主页](https://jingqiwen.github.io/my-academic-page/)由[独立仓库](https://github.com/jingqiwen/my-academic-page)维护。`academic/` 仅用于转发以前分享的网址，使用模板时可以移除。

## 使用模板

点击 GitHub 页面上的 **Use this template** 创建自己的仓库。发布前，请将 `js/config.js` 中的示例信息、联系方式和 `assets/` 下的图片、视频、证书替换为自己的内容，并更新 `index.html` 中的网页标题与简介。

---

## 一、本地预览（二选一）

1. **最简单**：直接双击 `index.html` 即可在浏览器打开（所有脚本均为普通加载，不依赖本地服务器）。
   - 星空和首屏粒子使用本地 Canvas 脚本，离线也可显示。访问量统计需要联网。
2. **推荐（更接近线上效果）**：用 VS Code 安装 Live Server 插件，右键 `index.html` → Open with Live Server。

## 二、修改内容（最重要的一步）

打开 **`js/config.js`**，按其中的中文注释修改即可，全部可替换内容都集中在这一个文件里：

| 想改什么 | 去哪里改 |
|---|---|
| 姓名、专业、兴趣爱好、简介 | `SITE_CONFIG.hero`、`SITE_CONFIG.about` |
| 社交链接（GitHub / QQ / 邮箱 / B站） | `SITE_CONFIG.hero.socials`、`SITE_CONFIG.contact` |
| 技能名称与熟练度（进度条） | `SITE_CONFIG.skills.items` |
| 学习经历 / 教育经历 | `SITE_CONFIG.research`、`SITE_CONFIG.education` |
| 项目列表与 GitHub 仓库链接 | `SITE_CONFIG.projects` |
| 比赛及获奖情况 | `SITE_CONFIG.awards` |
| 我的笔记 | `SITE_CONFIG.notes` |
| 银河目录版块与天体图标 | `SITE_CONFIG.nav.links` |
| 照片墙图片 | `SITE_CONFIG.gallery` |
| 主题、统计开关、ICP 备案号 | `SITE_CONFIG.defaultTheme`、`SITE_CONFIG.footer` |
| 贪吃蛇速度 / 是否自动游动 | `SITE_CONFIG.snake` |

所有图片放入 `assets/` 文件夹，再把 `config.js` 中的路径改为文件名即可。

## 二点五、如何上传图片和视频到各内容框

学习经历、项目成果、比赛获奖、我的笔记都已预留 6 个填写框。每个框支持图片和视频：

1. **准备文件**
   - 图片建议使用 `.jpg` / `.png`，单张尽量控制在 500KB 以内。
   - 视频建议使用 `.mp4`（H.264 编码，浏览器都能播放），单个视频建议控制在 100MB 以内。
2. **把文件放进 `assets/` 文件夹**
   - 例如：`assets/项目1.jpg`、`assets/比赛1.mp4`、`assets/笔记1.png`。
3. **在 `js/config.js` 对应条目里填写路径**
   - 项目封面：`cover: "assets/项目1.jpg"`
   - 通用图片：`image: "assets/比赛1.jpg"`
   - 视频：`video: "assets/比赛1.mp4"`
   - 没想好就保持 `""`（空字符串），页面会自动隐藏该媒体框。
4. **示例（项目）**
   ```js
   {
     title: "我的项目名称",
     category: "嵌入式",
     summary: "项目介绍……",
     cover: "assets/项目1.jpg",
     video: "assets/项目1.mp4",
     tags: ["STM32"],
     github: "https://github.com/jingqiwen/项目仓库",
     demo: ""
   }
   ```
5. 修改完成后，用 Git 把图片/视频和 `config.js` 一起提交推送，GitHub Pages 会自动更新。

> 提示：视频超过 100MB 时建议先压缩，或上传到 B站/YouTube 后，把在线链接填到 `demo` 或笔记的 `link` 字段。

## 三、部署到 GitHub Pages

### 方式 A：项目主页（适合个人网站仓库）

1. 在 GitHub 新建仓库，例如 `my-homepage`。
2. 把本目录的全部文件上传（可拖拽上传，或用 Git）：
   ```bash
   git init
   git add .
   git commit -m "初始化个人学术主页"
   git branch -M main
   git remote add origin https://github.com/你的用户名/my-homepage.git
   git push -u origin main
   ```
3. 打开仓库页面 → **Settings** → 左侧 **Pages**。
4. Source 选择 **Deploy from a branch**，Branch 选 `main`，目录选 `/ (root)`，点 Save。
5. 稍等 1~2 分钟，访问：
   `https://你的用户名.github.io/my-homepage/`

### 方式 B：个人主页（直接用用户名域名）

1. 新建仓库，**仓库名必须叫**：`你的用户名.github.io`（例如 `jingqiwen.github.io`）。
2. 上传全部文件，Settings → Pages 选择 `main` 分支根目录。
3. 访问：`https://你的用户名.github.io/`，无需再加路径。

## 四、常见问题

### 1. 打开页面一片空白？
- 按 F12 打开控制台查看报错，多半是 `config.js` 被改坏（缺逗号 / 引号）。
- 检查文件名与路径是否和 `index.html` 中引用的一致。

### 2. 想调整粒子背景？
- 全站的星点由 `js/star-field.js` 绘制。深色主题的星云底图是 `assets/nebula-background.webp`。
- 首屏可拖动的粒子星云由 `js/particle-galaxy.js` 绘制。

### 3. 访问量统计不显示？
- “不蒜子”统计需要联网，并只能统计线上部署后的真实访问；本地打开时不会计数。
- 在 `config.js` 中把 `footer.statsEnabled` 改为 `false` 即可关闭。

### 4. 想关闭贪吃蛇？
- 在 `config.js` 中把 `snake.enabled` 改为 `false`。

### 5. 想换照片？
- 把照片放进 `assets/`，修改 `config.js` 中 `gallery.photos` 的 `src` 路径。
- 建议照片压缩到 300KB 以内，加载更快。

## 五、目录结构

```
├── index.html          # 页面结构
├── css/
│   └── style.css       # 全部样式（浅色/深色双主题）
├── js/
│   ├── config.js       # ★ 全站内容配置（你只需改这里）
│   ├── star-field.js   # 全站粒子背景
│   ├── sky-scene.js    # 亮色主题的天地场景
│   ├── particle-galaxy.js # 首屏交互星云
│   └── main.js         # 渲染与交互逻辑
├── assets/             # 头像、图标、照片、项目封面
└── README.md           # 本说明文档
```

祝部署顺利！
