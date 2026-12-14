const roboticsProjectMaterials = {
  pingpong: {
    cover: 'assets/pong-demo.jpg',
    details: [
      {label:['名字的由来','The name'],text:['“乒乓大师”既指我们追求的大师级智能技术，也寄托着让球友通过训练成为高手的愿望。','The name reflects two goals — to build expert training equipment and to help players master the sport.']},
      {label:['我的工作','My role'],text:['我负责传感器、线路和控制器的布局与集成，基于 STM32 HAL 库编写嵌入式控制程序。','I integrated sensors, wiring, and controllers and wrote embedded control software using the STM32 HAL library.']},
      {label:['研发与验证','Development and testing'],text:['团队自主研发核心算法，在 OpenMV 和 Jetson 上用 Python 实现视觉检测，使用 SolidWorks 设计机械结构，并通过 3D 打印验证。','Our team developed the algorithms, implemented vision in Python on OpenMV and Jetson, and tested our SolidWorks designs with 3D-printed prototypes.']},
      {label:['硬件成本','Hardware cost'],text:['每台样机的硬件成本低于 1,000 元，让训练场和生产线都能用得起这套设备。','Prototype hardware costs less than RMB 1,000 per unit, keeping the system affordable for training facilities and factories.']}
    ],
    resources:[
      {title:['项目总览 PPT','Project presentation'],highlight:['项目总览 PPT','Project presentation'],type:['19 页 · 含 5 段视频 · 原件下载','19 slides · 5 videos · Download PPTX'],href:'assets/projects/robotics/pingpong-slides.html?v=video'},
      {title:['控制板布局','PCB layout'],highlight:['控制板正反面与 3D 旋转','Interactive PCB'],type:['正面与背面 · 可旋转缩放','Both sides · Rotate and zoom'],href:'assets/projects/robotics/pingpong-board.html'},
      {title:['系统与模块说明','System and module guide'],type:['项目资料','Project notes'],href:'assets/projects/robotics/pingpong-guide.html'},
      {title:['视觉检测示例脚本','Vision detection example'],type:['OpenMV Python','OpenMV Python'],href:'assets/projects/robotics/pingpong-detection.py'},
      {title:['球体分拣示例脚本','Ball sorting example'],type:['OpenMV Python','OpenMV Python'],href:'assets/projects/robotics/pingpong-sorting.py'}
    ]
  },
  soil:{
    cover:'assets/soil-robot.jpg',
    details:[
      {label:['移动平台','Mobile platform'],text:['履带式底盘用于户外及不平整地面。','A tracked chassis for outdoor and uneven terrain.']},
      {label:['探针与测量','Probes and sensing'],text:['自动探针机构配合土壤与环境传感器，采集墒情数据。','An automated probe mechanism works with soil and environmental sensors.']},
      {label:['数据链路','Data link'],text:['STM32 采集和控制，ESP8266 与 OneNet 支持远程查看。','STM32 data collection and control, with ESP8266 and OneNet remote access.']}
    ],
    resources:[
      {title:['系统组成与测量流程','System and sensing workflow'],type:['项目资料','Project notes'],href:'assets/projects/robotics/soil-guide.html'}
    ]
  },
  smartcar:{
    cover:'assets/projects/robotics/smartcar-cover.webp',
    details:[
      {label:['参赛项目','Competition'],text:['第十九届全国大学生智能汽车竞赛室外智能驾驶挑战赛。','Outdoor Autonomous Driving Challenge, 19th National University Smart Car Competition.']},
      {label:['文档内容','Report content'],text:['报告沿着赛车从人工驾驶建图到自主行驶的流程，介绍锥桶识别、赛道中心线生成、轨迹跟踪和整车调试。','The report follows the transition from manual mapping to autonomous driving, covering cone detection, centerline generation, trajectory tracking, and vehicle testing.']}
    ],
    resources:[
      {title:['室外智能驾驶挑战赛技术报告','Outdoor Autonomous Driving Challenge Technical Report'],type:['Word · 51 页 · 在线预览与下载','Word · 51 pages · Preview and download'],href:'assets/projects/robotics/smartcar-report.html'}
    ]
  },
  underwater:{
    cover:'assets/underwater-robot.jpg',
    details:[
      {label:['任务场景','Use case'],text:['面向船体水下附着物的清理概念方案。','A concept for removing fouling from underwater hull surfaces.']},
      {label:['机电系统','Mechatronics'],text:['推进、贴合与吸附、清洁机构及控制模块构成项目方案。','The concept combines propulsion, hull adhesion, cleaning mechanisms, and control.']},
      {label:['设计资料','Design material'],text:['使用项目三维模型和竞赛设计资料展示构型；性能仍以样机与水池测试为准。','The 3D model and competition materials illustrate the design. Performance requires prototype testing.']}
    ],
    resources:[
      {title:['系统结构与作业流程','System structure and workflow'],type:['项目资料','Project notes'],href:'assets/projects/robotics/underwater-guide.html'},
      {title:['三维结构图','3D model view'],type:['项目图片','Project image'],href:'assets/underwater-robot.jpg'}
    ]
  },
  aquarium:{
    cover:'assets/aquarium.jpg',
    details:[
      {label:['控制器','Controller'],text:['基于 CH32V307 的嵌入式鱼缸控制系统。','An embedded aquarium controller based on CH32V307.']},
      {label:['环境采集','Environmental sensing'],text:['监测水位、温度和光照状态。','Monitors water level, temperature, and illumination.']},
      {label:['自动执行','Actuation'],text:['控制水泵与喂食舵机，并包含语音交互设计。','Controls pumps and a feeding servo, with voice interaction.']}
    ],
    resources:[
      {title:['传感器、控制与功能说明','Sensing and control guide'],type:['项目资料','Project notes'],href:'assets/projects/robotics/aquarium-guide.html'}
    ]
  }
};
