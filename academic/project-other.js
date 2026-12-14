const otherProjectMaterials = {
  toolbox: {
    cover: 'assets/projects/other/toolbox-cover-v014.webp',
    details: [
      { label: ['适用平台', 'Platform'], text: ['Android 8.0 及以上。v0.14.0 新增 20 个工具，共 98 个。', 'Android 8.0 and newer. Version 0.14.0 adds 20 tools for a total of 98.'] },
      { label: ['本版亮点', 'What’s new'], text: ['科学计算器支持四次以内多项式实根、位运算和七种回归。新增气泡水平仪、RC 滤波计算、数据直方图和文本流水线。', 'The calculator adds real roots through degree four, bitwise operations and seven regression models. New tools include a bubble level, RC filter calculator, histogram and text processing pipeline.'] },
      { label: ['功能分类', 'Tool categories'], text: ['随机工具、计算与转换、文本与编码、影音图像、函数绘图、学习查询和实用工具。', 'Randomization, calculation and conversion, text and encoding, media, function plotting, study, and everyday utilities.'] },
      { label: ['应用结构', 'Architecture'], text: ['使用 Kotlin 和 Jetpack Compose。工具注册表连接各工具界面，首页提供分类、收藏、最近使用和搜索。', 'Built with Kotlin and Jetpack Compose. A registry connects the tool screens to categories, favorites, recents, and search.'] },
      { label: ['离线使用', 'Offline use'], text: ['常用工具在设备上运行。词义与例句补充、版本检查由用户选择是否联网。', 'Common tools run on the device. Online vocabulary lookups and update checks are optional.'] }
    ],
    resources: [
      { title: ['功能与架构一览', 'Features and architecture'], type: ['项目资料', 'Project notes'], href: 'assets/projects/other/toolbox-guide.html' },
      { title: ['源码与 README', 'Source code and README'], type: ['GitHub 仓库', 'GitHub repository'], href: 'https://github.com/jingqiwen/xiaowen-toolbox' },
      { title: ['下载 Android 安装包 v0.14.0', 'Download Android v0.14.0'], type: ['APK · 14.6 MB', 'APK · 14.6 MB'], href: 'https://github.com/jingqiwen/xiaowen-toolbox/releases/download/v0.14.0/xiaowen-toolbox-v0.14.0-release.apk' },
      { title: ['v0.14.0 更新说明', 'v0.14.0 release notes'], type: ['GitHub Release', 'GitHub release'], href: 'https://github.com/jingqiwen/xiaowen-toolbox/releases/tag/v0.14.0' }
    ]
  },
  mambo: {
    cover: 'assets/projects/other/mambo-cover.webp',
    details: [
      { label: ['控制器', 'Controller'], text: ['基于 STM32F10x 的四足机器人控制工程，通过舵机完成姿态和步态动作。', 'STM32F10x-based quadruped firmware drives servo poses and gaits.'] },
      { label: ['交互与检测', 'Input and sensing'], text: ['蓝牙串口接收手机端控制，语音识别串口接收语音命令。资料同时包含超声波和红外检测的硬件接口。', 'A Bluetooth serial link takes commands from the phone. A separate serial link receives voice commands. The hardware documentation also lists ultrasonic and infrared sensing interfaces.'] },
      { label: ['机身与电路', 'Mechanics and PCB'], text: ['机械资料包含可打印的机身和圆形腿模型，电路资料包含 PCB 工程和 Gerber 制板文件。封面取自原始 CAD 模型。', 'The mechanical files include printable body and round leg models. The electronics package includes the PCB design and Gerbers. The cover uses the original CAD meshes.'] }
    ],
    resources: [
      { title: ['系统组成与物料概览', 'System and component guide'], type: ['项目资料', 'Project notes'], href: 'assets/projects/other/mambo-guide.html' },
      { title: ['STM32 控制程序与 Keil 工程', 'STM32 Firmware and Keil Project'], type: ['工程压缩包', 'Project ZIP'], href: 'assets/projects/other/mambo-firmware.zip' },
      { title: ['PCB 与原理图工程', 'PCB and Schematic Project'], type: ['嘉立创 EDA 专业版', 'EasyEDA Pro project'], href: 'assets/projects/other/mambo-pcb.epro' },
      { title: ['PCB 制板层与钻孔文件', 'PCB Gerbers and Drill Files'], type: ['Gerber 压缩包', 'Gerber ZIP'], href: 'assets/projects/other/mambo-gerber.zip' },
      { title: ['安卓控制端项目', 'Android Controller Project'], type: ['App Inventor 源工程', 'App Inventor source'], href: 'assets/projects/other/mambo-appinventor.aia' },
      { title: ['机身 3D 模型', 'Body 3D model'], type: ['STL 原始模型', 'Original STL mesh'], href: 'assets/projects/other/mambo-body.stl' },
      { title: ['圆形腿 3D 模型', 'Round leg 3D model'], type: ['STL 原始模型', 'Original STL mesh'], href: 'assets/projects/other/mambo-leg.stl' }
    ]
  },
  game: {
    cover: 'assets/projects/other/game-cover.webp',
    details: [
      { label: ['运行方式', 'Runtime'], text: ['使用 Python 和 Pygame 开发的俯视动作游戏，可通过 PyInstaller 打包为 Windows 程序。', 'A top-down action game built with Python and Pygame and packaged for Windows with PyInstaller.'] },
      { label: ['角色动画', 'Character animation'], text: ['支持八方向移动动画。角色静止时显示独立待机贴图，移动时按方向切换行走序列。', 'Characters use eight directional walk cycles with separate sprites for standing still.'] },
      { label: ['地图与寻路', 'Map and pathfinding'], text: ['沙虫荒漠采用分块渲染。深水和墙壁限制通行，建筑屋顶会在角色进入时淡出。不同体型的角色使用各自的通行网格。', 'The desert map renders in chunks. Deep water and walls block movement, and roofs fade when the player enters a building. Navigation grids account for actor size.'] },
      { label: ['地图编辑器', 'Map editor'], text: ['可以摆放物件、修改物件属性、用地形笔刷调整通行区域，并把修改保存到地图文件。', 'The editor places objects, edits their properties, adjusts walkable areas with a terrain brush, and saves the map.'] }
    ],
    resources: [
      { title: ['动画、场景与地图编辑说明', 'Animation, scenes, and map editing'], type: ['项目资料', 'Project notes'], href: 'assets/projects/other/game-guide.html' },
      { title: ['地图编辑器界面', 'Map editor screenshot'], type: ['项目截图', 'Project screenshot'], href: 'assets/projects/other/game-editor.webp' },
      { title: ['沙虫荒漠世界地图', 'Desert world map'], type: ['项目截图', 'Project screenshot'], href: 'assets/projects/other/game-world-map.webp' }
    ]
  },
  modeling: {
    cover: 'assets/projects/other/modeling-cover.webp',
    details: [
      { label: ['参赛主题', 'Competition topic'], text: ['2025 年全国大学生数学建模竞赛 B 题，研究如何通过红外反射干涉谱估算碳化硅外延层厚度。', 'Problem B of the 2025 China Undergraduate Mathematical Contest in Modeling, estimating silicon carbide epitaxial layer thickness from infrared reflectance fringes.'] },
      { label: ['建模过程', 'Method'], text: ['先用双光束模型推导干涉峰间距与厚度的关系，再用 MATLAB 比较双光束和多光束反射谱，并通过拟合反推厚度。', 'The work first relates fringe spacing to thickness with a two-beam model, then compares two-beam and multibeam spectra and fits thickness in MATLAB.'] },
      { label: ['计算条件', 'Assumptions'], text: ['仿真采用近法向入射和固定折射率。模型比较使用已设定厚度生成的反射谱。', 'The simulations assume near-normal incidence and a constant refractive index. The compared spectra use prescribed thicknesses.'] }
    ],
    resources: [
      { title: ['建模原理与仿真说明', 'Model and simulation notes'], type: ['项目资料', 'Project notes'], href: 'assets/projects/other/modeling-guide.html' },
      { title: ['双光束与多光束反射谱对比图', 'Two-beam and multibeam spectra'], type: ['论文插图', 'Paper figure'], href: 'assets/projects/other/modeling-comparison.webp' },
      { title: ['反射率随厚度与波长变化图', 'Reflectance by thickness and wavelength'], type: ['论文插图', 'Paper figure'], href: 'assets/projects/other/modeling-reflectance.webp' },
      { title: ['MATLAB 多光束干涉仿真', 'MATLAB multibeam simulation'], type: ['MATLAB 脚本', 'MATLAB script'], href: 'assets/projects/other/modeling-simulation.m' }
    ]
  },
  science: {
    cover: 'assets/projects/other/science-cover.webp',
    details: [
      { label: ['参赛作品', 'Competition entry'], text: ['2025 年太原工业学院「青春派，科普达人」短视频大赛作品，获校级一等奖。封面来自参赛资料。', 'A first-prize entry in Taiyuan Institute of Technology’s 2025 science communication short-video contest. The artwork is the original submission cover.'] },
      { label: ['主题内容', 'Topics'], text: ['从人工智能的定义和发展历史讲起，结合实验室四足机器狗说明语音交互和机器人应用。', 'The film introduces AI concepts and history, then uses a lab quadruped to illustrate voice interaction and robotics applications.'] },
      { label: ['制作资料', 'Production materials'], text: ['答辩按选题、视频片段、制作过程和作品评估组织，包含封面、稿件和剪辑三个制作环节。', 'The presentation covers topic selection, footage excerpts, production, and evaluation, including cover design, scripting, and editing.'] }
    ],
    resources: [
      { title: ['短片内容与制作说明', 'Film and production notes'], type: ['项目资料', 'Project notes'], href: 'assets/projects/other/science-guide.html' },
      { title: ['26 页参赛答辩幻灯片', '26-slide competition presentation'], type: ['PPTX 静态版', 'Static PPTX'], href: 'assets/projects/other/science-presentation.pptx' }
    ]
  }
};
