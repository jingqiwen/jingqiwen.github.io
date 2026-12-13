const roboticsProjectMaterials = {
  pingpong: {
    cover: 'assets/pong-demo.jpg',
    details: [
      {label:['系统模块','System modules'],text:['移动发球、视觉捡球与乒乓球外观分拣。','Mobile serving, vision-guided collection, and ball appearance sorting.']},
      {label:['视觉示例','Vision examples'],text:['提供 OpenMV 圆形检测和颜色阈值脚本，并以 UART 发送候选球心坐标。','OpenMV examples detect candidate circles and send ball-center coordinates over UART.']},
      {label:['资料范围','Available material'],text:['项目演示、视觉脚本、分拣脚本及 PCB 布局图。','Project demonstration, vision and sorting scripts, and a PCB layout image.']}
    ],
    resources:[
      {title:['系统与模块说明','System and module guide'],type:['项目资料','Project notes'],href:'assets/projects/robotics/pingpong-guide.html'},
      {title:['视觉检测示例脚本','Vision detection example'],type:['OpenMV Python','OpenMV Python'],href:'assets/projects/robotics/pingpong-detection.py'},
      {title:['球体分拣示例脚本','Ball sorting example'],type:['OpenMV Python','OpenMV Python'],href:'assets/projects/robotics/pingpong-sorting.py'},
      {title:['控制板布局','PCB layout'],type:['项目图片','Project image'],href:'assets/projects/robotics/pingpong-pcb.png'}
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
      {label:['参赛经历','Competition experience'],text:['这是我第一次参加比赛。我主要协助学长学姐推进项目，并参与技术报告与说明文档的整理撰写。','This was my first competition. I mainly assisted senior students and contributed to the project report and documentation.']},
      {label:['感知与定位','Perception and localization'],text:['技术报告记载了双目相机标定、SGM 立体匹配与组合惯导定位融合，用于估计锥桶位置并形成赛道地图。','The report documents calibrated stereo vision, SGM matching, and inertial-navigation fusion for cone localization and track mapping.']},
      {label:['赛道规划','Track planning'],text:['报告记录了 Delaunay 三角剖分、三次样条中心线，以及 Frenet 坐标系下的轨迹规划，并提及 MATLAB 仿真验证。','The report describes Delaunay triangulation, spline centerlines, and Frenet-coordinate trajectory planning, with MATLAB simulation.']},
      {label:['电控与遥测','Control and telemetry'],text:['报告描述了双路 CAN、可编程 HMI 与基于 LoRa 的轮速、电压和减震位移数据遥测。以上是报告所述的项目方案。','The report describes dual CAN buses, a programmable HMI, and LoRa telemetry for wheel speed, voltage, and suspension travel.']}
    ],
    resources:[
      {title:['技术报告要点与参与说明','Report notes and contribution'],type:['去名技术摘要','Name-free technical summary'],href:'assets/projects/robotics/smartcar-guide.html'}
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
