(function () {
  'use strict';

  const projects = {
    pingpong: {
      zh: ['Pingpong Master乒乓球智能训练系统', '作为团队核心成员，我负责“乒乓大师”的电控开发。我们将移动发球、自主捡球和凹陷检测分拣集成在一套系统中，为学校、俱乐部和乒乓球生产厂家提供低成本的训练与质检设备。'],
      en: ['Pingpong Master Table Tennis Training System', 'As a core team member, I developed the control electronics for Pingpong Master. We combined mobile serving, autonomous ball collection, and visual dent detection and sorting in an affordable system for schools, clubs, and ball manufacturers.'],
      category: ['机器人 · 机器视觉', 'Robotics · Machine vision'],
      clips: [
        ['pong-full', '项目完整演示', 'Full project demonstration'], ['pong-02', '收球模块动画', 'Collection animation'],
        ['pong-03', '发球模块动画', 'Serving animation'], ['pong-04', '分拣识别测试', 'Sorting recognition test'],
        ['pong-05', '移动样机测试', 'Mobile prototype test'], ['pong-06', '视觉识别测试', 'Vision test'],
        ['pong-07', '机构动画', 'Mechanism animation']
      ]
    },
    soil: {
      zh: ['土壤墒情检测智能车', 'SQ-GX001 采用履带底盘、双探针和 STM32 控制器，采集土壤温湿度、pH、电导率等数据，并通过 OneNet 上传。视频展示不同地面上的样机测试。'],
      en: ['Soil Sensing Rover', 'SQ-GX001 combines a tracked chassis, two probes, and an STM32 controller. It measures soil temperature, moisture, pH, and conductivity and sends readings to OneNet. The clip shows prototype tests on different surfaces.'],
      category: ['嵌入式 · 农业机器人', 'Embedded systems · Agricultural robotics'],
      clips: [['soil-field', '户外测试', 'Outdoor testing']]
    },
    smartcar: {
      zh: ['室外智能驾驶赛车的文档编写', '大一上学期，我通过考核进入实验室，第一次参与学科竞赛。我主要协助学长梳理和整合项目资料，共同编写了室外智能驾驶赛车的技术报告和说明文档。'],
      en: ['Technical Documentation for an Outdoor Autonomous Race Car', 'In my first semester at university, I passed the lab’s entrance assessment and joined my first engineering competition. I helped senior students organize the project materials and co-wrote the technical report and documentation for our autonomous race car.'],
      category: ['智能车室外赛智能驾驶栏', 'Smart Car Competition · Outdoor autonomous driving'],
      clips: [['smartcar-01', '室外演示', 'Outdoor demonstration']]
    },
    underwater: {
      zh: ['藤壶清理机器人', '团队为船体附着物清理设计了水下作业机器人，将推进、吸附、清理和控制模块集成到同一平台。图为项目资料中的三维模型。'],
      en: ['Barnacle Cleaning Robot', 'The team designed a robot for removing fouling from ship hulls. The platform integrates propulsion, adhesion, cleaning, and control. The image shows a 3D model from the project materials.'],
      category: ['水下机器人 · 机械设计', 'Underwater robotics · Mechanical design'],
      clips: [['underwater-01', '国赛项目视频 1', 'Competition video 1'], ['underwater-02', '国赛项目视频 2', 'Competition video 2']]
    },
    aquarium: {
      zh: ['观赏鱼智能生态鱼缸', '系统使用 CH32V307 采集水位、温度和光照，驱动水泵、舵机等部件，并支持语音控制和自动喂食。'],
      en: ['Smart Aquarium', 'The CH32V307 monitors water level, temperature, and lighting and controls pumps and servos. The system also supports voice control and automatic feeding.'],
      category: ['RISC-V · 感知与控制', 'RISC-V · Sensing and control'],
      clips: [['aquarium', '样机完整演示', 'Full prototype demonstration']]
    },
    toolbox: {
      zh: ['小温工具箱', '离线优先的 Android 工具箱，涵盖计算、函数绘图、学习查询和影音处理。'],
      en: ['Xiaowen Toolbox', 'An offline-first Android toolbox for calculations, plotting, study, and media tasks.'],
      category: ['Android · 开源', 'Android · Open source']
    },
    mambo: {
      zh: ['曼波机器狗', '四足机器人集成实践，资料包含 STM32 固件、电路板、3D 打印结构、语音模型和安卓控制端。'],
      en: ['Mambo Robot Dog', 'A quadruped integration project with STM32 firmware, a PCB, 3D-printed parts, voice recognition, and an Android controller.'],
      category: ['嵌入式 · 四足机器人', 'Embedded systems · Quadruped robotics']
    },
    game: {
      zh: ['林妄者', '基于 Pygame 的 2D 动作游戏，包含多方向动画、障碍寻路和场景渲染。'],
      en: ['Lin Wang Zhe', 'A Pygame action game with directional animation, obstacle-aware pathfinding, and scene rendering.'],
      category: ['Python · 交互软件', 'Python · Interactive software']
    },
    modeling: {
      zh: ['碳化硅外延层厚度的确定', '数学建模竞赛作品，围绕碳化硅外延层厚度的测量与求解展开。'],
      en: ['Estimating Silicon Carbide Epitaxial Layer Thickness', 'A mathematical modeling entry on measuring and estimating the thickness of silicon carbide epitaxial layers.'],
      category: ['工程数学 · 建模', 'Engineering mathematics · Modeling']
    },
    science: {
      zh: ['什么是人工智能？', '科普达人大赛参赛正片。'],
      en: ['What Is Artificial Intelligence?', 'The complete science communication competition entry.'],
      category: ['科学传播 · 视频', 'Science communication · Film'],
      clips: [['science-ai', '参赛正片', 'Complete competition film']]
    }
  };

  const materials = {...roboticsProjectMaterials, ...otherProjectMaterials};
  const list = document.querySelector('#project-list');
  const rowTemplate = document.querySelector('#project-row-template');
  const dialog = document.querySelector('#project-dialog');
  const dialogHeader = dialog.querySelector('.project-dialog-header');
  const dialogTitle = document.querySelector('#dialog-title');
  const dialogType = document.querySelector('#dialog-project-type');
  const dialogDescription = document.querySelector('#dialog-description');
  const detailsList = document.querySelector('#project-details');
  const filesList = document.querySelector('#project-files');
  const videoSection = document.querySelector('#project-video');
  const mediaContainer = document.querySelector('#dialog-media');
  const playlist = document.querySelector('#dialog-playlist');
  const playbackStatus = document.querySelector('#dialog-status');
  const directVideo = document.querySelector('#dialog-direct');
  const retryVideo = document.querySelector('#dialog-retry');
  const qualityButton = document.querySelector('#dialog-quality');
  const preview = document.querySelector('#project-hover');
  const previewImage = preview.querySelector('img');
  const previewTitle = preview.querySelector('strong');
  const previewSummary = preview.querySelector('p');
  const canHover = matchMedia('(hover: hover) and (pointer: fine)');
  const expanded = new Set();
  let closePlayer;

  function language() {
    return document.documentElement.lang === 'en' ? 'en' : 'zh';
  }

  function hidePreview() {
    preview.hidden = true;
  }

  function positionPreview(event) {
    if (preview.hidden) return;
    const gap = 34;
    const edge = 12;
    const {offsetWidth: width, offsetHeight: height} = preview;
    const right = event.clientX + gap + width <= innerWidth - edge;
    const below = event.clientY + gap + height <= innerHeight - edge;
    const left = right ? event.clientX + gap : event.clientX - gap - width;
    const top = below ? event.clientY + gap : event.clientY - gap - height;
    preview.style.left = Math.max(edge, Math.min(left, innerWidth - width - edge)) + 'px';
    preview.style.top = Math.max(edge, Math.min(top, innerHeight - height - edge)) + 'px';
  }

  function renderProjects() {
    hidePreview();
    const lang = language();
    const translation = lang === 'en' ? 1 : 0;
    list.replaceChildren(...Object.entries(projects).map(([key, project]) => {
      const [title, description] = project[lang];
      const {cover, resources} = materials[key];
      const row = rowTemplate.content.firstElementChild.cloneNode(true);
      const opener = row.querySelector('.project-open');
      const image = opener.querySelector('img');
      image.src = cover;
      opener.setAttribute('aria-label', (lang === 'en' ? 'Open ' : '打开') + title);
      row.querySelector('.project-type').textContent = project.category[translation];
      row.querySelector('.project-title').textContent = title;
      row.querySelector('.project-row-copy').addEventListener('click', () => openProject(key));
      const summary = row.querySelector('.project-summary');
      summary.textContent = description;
      const toggle = row.querySelector('.project-expand');
      const more = row.querySelector('.project-expanded');
      more.id = 'project-summary-' + key;
      more.querySelector('p').textContent = description;
      const openDetails = more.querySelector('button');
      openDetails.textContent = lang === 'en' ? 'Open full project ↗' : '打开完整项目 ↗';
      openDetails.addEventListener('click', () => openProject(key));
      let counts = lang === 'en' ? resources.length + ' resources' : resources.length + ' 份项目资料';
      if (project.clips) counts += lang === 'en' ? ' · ' + project.clips.length + ' videos' : ' · ' + project.clips.length + ' 段视频';
      more.querySelector('.project-summary-count').textContent = counts;
      toggle.setAttribute('aria-controls', more.id);
      function updateExpansion(open) {
        more.hidden = !open;
        toggle.setAttribute('aria-expanded', String(open));
        toggle.setAttribute('aria-label', lang === 'en'
          ? (open ? 'Collapse ' : 'Expand ') + title
          : (open ? '收起' : '展开') + title);
      }
      updateExpansion(expanded.has(key));
      toggle.addEventListener('click', () => {
        if (expanded.has(key)) expanded.delete(key);
        else expanded.add(key);
        updateExpansion(expanded.has(key));
      });
      opener.addEventListener('click', () => openProject(key));
      function showPreview(event) {
        if (!canHover.matches || event.pointerType !== 'mouse') return;
        previewImage.src = cover;
        previewTitle.textContent = title;
        previewSummary.textContent = description;
        preview.hidden = false;
        positionPreview(event);
      }
      row.addEventListener('pointerenter', showPreview);
      row.addEventListener('pointermove', event => {
        if (preview.hidden) showPreview(event);
        else positionPreview(event);
      });
      row.addEventListener('pointerleave', hidePreview);
      return row;
    }));
  }

  function openProject(key) {
    hidePreview();
    closePlayer?.();
    closePlayer = undefined;
    const lang = language();
    const translation = lang === 'en' ? 1 : 0;
    const project = projects[key];
    const {cover, details, resources} = materials[key];
    const [title, description] = project[lang];
    dialogTitle.textContent = title;
    dialogType.textContent = project.category[translation];
    dialogDescription.textContent = description;
    const highlights = document.querySelector('#project-highlights');
    const featured = resources.filter(resource => resource.highlight);
    highlights.hidden = !featured.length;
    highlights.replaceChildren(...featured.map(resource => {
      const link = document.createElement('a');
      link.href = resource.href;
      link.target = '_blank';
      link.rel = 'noopener';
      link.textContent = resource.highlight[translation] + ' ↗';
      return link;
    }));
    const dialogCover = document.querySelector('#project-dialog-cover');
    dialogCover.src = cover;
    dialogCover.alt = title;
    detailsList.replaceChildren(...details.map(({label, text}) => {
      const item = document.createElement('div');
      const name = document.createElement('dt');
      name.textContent = label[translation];
      const value = document.createElement('dd');
      value.textContent = text[translation];
      item.append(name, value);
      return item;
    }));
    filesList.replaceChildren(...resources.map(resource => {
      const item = document.createElement('li');
      const link = document.createElement('a');
      link.href = resource.href;
      link.target = '_blank';
      link.rel = 'noopener';
      const format = document.createElement('span');
      format.textContent = resource.type[translation];
      const name = document.createElement('strong');
      name.textContent = resource.title[translation];
      const arrow = document.createElement('span');
      arrow.textContent = '↗';
      arrow.setAttribute('aria-hidden', 'true');
      link.append(format, name, arrow);
      item.append(link);
      return item;
    }));

    videoSection.hidden = !project.clips;
    if (project.clips) closePlayer = openPlayer(project.clips, cover, translation);
    const sections = [...dialog.querySelectorAll('.project-dialog-section:not([hidden])')];
    dialog.querySelector('.project-dialog-nav').replaceChildren(...sections.map(section => {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = section.querySelector('h3').textContent;
      button.addEventListener('click', () => {
        dialog.scrollTo({top: section.offsetTop - dialogHeader.offsetHeight - 8});
      });
      return button;
    }));
    dialog.showModal();
    dialog.scrollTop = 0;
  }

  function openPlayer(clips, cover, translation) {
    const media = document.createElement('video');
    media.poster = cover;
    media.controls = true;
    media.playsInline = true;
    media.preload = 'metadata';
    const messages = translation
      ? ['Loading video…', 'Video is taking longer to load. You can retry or open the full MP4.', 'Playback failed. Retry or open the full MP4.']
      : ['视频加载中…', '视频加载较慢，可重试或直接打开完整 MP4。', '视频播放失败，可重试或直接打开完整 MP4。'];
    let selected;
    let timer;
    let pendingSeek;
    const supportsSmooth = Boolean(media.canPlayType('video/webm'));
    const supportsHD = Boolean(media.canPlayType('video/mp4'));
    let quality = supportsHD ? 'hd' : 'smooth';
    let fallbackUsed = false;

    function showLoading() {
      clearTimeout(timer);
      playbackStatus.textContent = messages[0];
      timer = setTimeout(() => { playbackStatus.textContent = messages[1]; }, 8500);
    }
    function clearStatus() {
      clearTimeout(timer);
      playbackStatus.textContent = '';
    }
    function playSelected() {
      showLoading();
      media.play().catch(error => {
        if (error.name === 'NotAllowedError') clearStatus();
      });
    }
    function loadVideo(play = false, resumeAt = 0) {
      if (pendingSeek) media.removeEventListener('loadedmetadata', pendingSeek);
      const next = 'assets/full/' + clips[selected][0] + (quality === 'hd' ? '.mp4' : '.webm');
      if (resumeAt > 0) {
        pendingSeek = () => { media.currentTime = Math.min(resumeAt, media.duration); };
        media.addEventListener('loadedmetadata', pendingSeek, {once:true});
      }
      media.src = next;
      qualityButton.hidden = !(supportsSmooth && supportsHD);
      qualityButton.textContent = quality === 'hd'
        ? (translation ? 'Switch to smooth playback' : '切换流畅版')
        : (translation ? 'Switch to HD' : '切换高清版');
      clearStatus();
      if (play) playSelected();
    }
    function showClip(index, play = false, reload = false) {
      if (index === selected && !reload) {
        if (play) playSelected();
        return;
      }
      selected = index;
      const clip = clips[index];
      directVideo.href = 'assets/full/' + clip[0] + '.mp4';
      media.setAttribute('aria-label', clip[translation + 1]);
      [...playlist.children].forEach((control, i) => control.setAttribute('aria-pressed', String(i === index)));
      fallbackUsed = false;
      loadVideo(play);
    }
    media.addEventListener('loadeddata', clearStatus);
    media.addEventListener('playing', clearStatus);
    media.addEventListener('waiting', showLoading);
    media.addEventListener('error', () => {
      if (!fallbackUsed && supportsHD && supportsSmooth) {
        fallbackUsed = true;
        quality = quality === 'hd' ? 'smooth' : 'hd';
        loadVideo(true, media.currentTime);
        return;
      }
      clearTimeout(timer);
      playbackStatus.textContent = messages[2];
    });
    retryVideo.onclick = () => showClip(selected, true, true);
    qualityButton.onclick = () => {
      const position = media.currentTime;
      const keepPlaying = !media.paused;
      quality = quality === 'hd' ? 'smooth' : 'hd';
      fallbackUsed = false;
      loadVideo(keepPlaying, position);
    };
    for (const [index, clip] of clips.entries()) {
      const control = document.createElement('button');
      control.type = 'button';
      control.textContent = clip[translation + 1];
      control.addEventListener('click', () => showClip(index, true));
      playlist.append(control);
    }
    mediaContainer.append(media);
    showClip(0);
    return () => {
      clearStatus();
      media.pause();
      media.removeAttribute('src');
      media.load();
      mediaContainer.replaceChildren();
      playlist.replaceChildren();
      retryVideo.onclick = null;
      qualityButton.onclick = null;
    };
  }

  dialog.querySelector('.dialog-close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => {
    closePlayer?.();
    closePlayer = undefined;
  });
  window.addEventListener('scroll', hidePreview, {passive:true});
  window.addEventListener('resize', hidePreview);
  window.addEventListener('blur', hidePreview);
  document.addEventListener('site-language', renderProjects);
  renderProjects();
})();
