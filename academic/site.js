'use strict';

const projects = {
  pingpong: {
    zh: ['Pingpong Master', '这套乒乓球训练系统由移动发球、视觉捡球和缺陷分拣三部分组成。视频展示移动样机在实验室地面进行捡球测试。'],
    en: ['Pingpong Master', 'The training system combines mobile serving, vision-guided collection, and quality sorting. The clip shows the mobile prototype collecting balls during a lab test.'],
    image: 'pong-demo.jpg', clips: [
      ['pong-full', '项目完整演示', 'Full project demonstration'], ['pong-02', '收球模块动画', 'Collection animation'],
      ['pong-03', '发球模块动画', 'Serving animation'], ['pong-04', '分拣识别测试', 'Sorting recognition test'],
      ['pong-05', '移动样机测试', 'Mobile prototype test'], ['pong-06', '视觉识别测试', 'Vision test'],
      ['pong-07', '机构动画', 'Mechanism animation']
    ]
  },
  soil: {
    zh: ['土壤墒情检测智能车', 'SQ-GX001 采用履带底盘、双探针和 STM32 控制器，采集土壤温湿度、pH、电导率等数据，并通过 OneNet 上传。视频展示不同地面上的样机测试。'],
    en: ['Soil Sensing Rover', 'SQ-GX001 combines a tracked chassis, two probes, and an STM32 controller. It measures soil temperature, moisture, pH, and conductivity and sends readings to OneNet. The clip shows prototype tests on different surfaces.'],
    image: 'soil-robot.jpg', clips: [['soil-field', '户外测试', 'Outdoor testing']]
  },
  underwater: {
    zh: ['藤壶清理机器人', '团队为船体附着物清理设计了水下作业机器人，将推进、吸附、清理和控制模块集成到同一平台。图为项目资料中的三维模型。'],
    en: ['Barnacle Cleaning Robot', 'The team designed a robot for removing fouling from ship hulls. The platform integrates propulsion, adhesion, cleaning, and control. The image shows a 3D model from the project materials.'],
    image: 'underwater-robot.jpg', clips: [['underwater-01', '国赛项目视频 1', 'Competition video 1'], ['underwater-02', '国赛项目视频 2', 'Competition video 2']]
  },
  aquarium: {
    zh: ['观赏鱼智能生态鱼缸', '系统使用 CH32V307 采集水位、温度和光照，驱动水泵、舵机等部件，并支持语音控制和自动喂食。'],
    en: ['Smart Aquarium', 'The CH32V307 monitors water level, temperature, and lighting and controls pumps and servos. The system also supports voice control and automatic feeding.'],
    image: 'aquarium.jpg', clips: [['aquarium', '样机完整演示', 'Full prototype demonstration']]
  },
  smartcar: {
    zh: ['室外智能驾驶赛车', '第十九届全国大学生智能汽车竞赛室外赛视频，包括现场录制和竞赛宣传片。'],
    en: ['Outdoor Autonomous Driving Smart Car', 'Course footage and the competition film from the 19th National University Smart Car Competition.'],
    clips: Array.from({length: 9}, (_, i) => {
      const n = i + 1;
      return ['smartcar-0' + n, n === 9 ? '竞赛宣传片' : '室外赛视频 ' + n, n === 9 ? 'Competition film' : 'Outdoor course footage ' + n];
    })
  },
  science: {
    zh: ['什么是人工智能？', '科普达人大赛参赛正片。'],
    en: ['What Is Artificial Intelligence?', 'The complete science communication competition entry.'],
    clips: [['science-ai', '参赛正片', 'Complete competition film']]
  }
};

const languageButton = document.querySelector('#language');
const dialog = document.querySelector('#project-dialog');
const dialogTitle = document.querySelector('#dialog-title');
const dialogDescription = document.querySelector('#dialog-description');
const dialogMedia = document.querySelector('#dialog-media');
const playlist = document.querySelector('#dialog-playlist');
const playback = document.querySelector('#dialog-playback');
const playbackStatus = document.querySelector('#dialog-status');
const directVideo = document.querySelector('#dialog-direct');
const retryVideo = document.querySelector('#dialog-retry');
const qualityButton = document.querySelector('#dialog-quality');
const textBindings = [];
for (const [selector, attribute, key] of [
  ['[data-en]', 'textContent', 'en'],
  ['[data-en-label]', 'aria-label', 'enLabel'],
  ['[data-en-alt]', 'alt', 'enAlt']
]) {
  for (const element of document.querySelectorAll(selector)) {
    const property = attribute === 'textContent';
    textBindings.push({element, attribute, property, zh: property ? element.textContent : element.getAttribute(attribute), en: element.dataset[key]});
  }
}

let language = 'zh';
function setLanguage(value) {
  language = value === 'en' ? 'en' : 'zh';
  document.documentElement.lang = language === 'en' ? 'en' : 'zh-CN';
  document.title = language === 'en' ? 'Jingqi Wen · Academic Homepage' : '温景淇 · 学术主页';
  languageButton.textContent = language === 'en' ? '中文' : 'EN';
  languageButton.setAttribute('aria-label', language === 'en' ? '切换至中文' : 'Switch to English');
  for (const binding of textBindings) {
    if (binding.property) binding.element.textContent = binding[language];
    else binding.element.setAttribute(binding.attribute, binding[language]);
  }
  document.dispatchEvent(new Event('site-language'));
}

try { setLanguage(localStorage.getItem('jingqi-home-language')); } catch { setLanguage('zh'); }
languageButton.addEventListener('click', () => {
  setLanguage(language === 'zh' ? 'en' : 'zh');
  try { localStorage.setItem('jingqi-home-language', language); } catch { /* Local-file settings may be disabled. */ }
});

const clockDate = document.querySelector('#clock-date');
const clockTime = document.querySelector('#clock-time');
const clockFormats = {
  zh: new Intl.DateTimeFormat('zh-CN', {timeZone:'Asia/Shanghai',year:'numeric',month:'long',day:'numeric',weekday:'long'}),
  en: new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai',year:'numeric',month:'long',day:'numeric',weekday:'short'}),
  time: new Intl.DateTimeFormat('en-GB', {timeZone:'Asia/Shanghai',hour:'2-digit',minute:'2-digit',second:'2-digit',hourCycle:'h23'})
};
function updateClock() {
  const now = new Date();
  clockDate.textContent = clockFormats[language].format(now);
  clockTime.textContent = clockFormats.time.format(now);
  clockTime.dateTime = now.toISOString();
}
updateClock();
setInterval(updateClock, 1000);
document.addEventListener('site-language', updateClock);

const qqButton = document.querySelector('#copy-qq');
qqButton.addEventListener('click', async () => {
  const number = qqButton.querySelector('strong').textContent;
  const status = document.querySelector('#contact-status');
  try {
    await navigator.clipboard.writeText(number);
    status.textContent = language === 'en' ? 'QQ number copied.' : 'QQ 号已复制。';
  } catch {
    status.textContent = language === 'en' ? 'Select and copy the QQ number.' : '可选中上面的 QQ 号手动复制。';
  }
});

for (const button of document.querySelectorAll('[data-open]')) {
  button.addEventListener('click', () => {
    const project = projects[button.dataset.open];
    const [title, description] = project[language];
    dialogTitle.textContent = title;
    dialogDescription.textContent = description;
    const media = document.createElement(project.clips ? 'video' : 'img');
    playlist.replaceChildren();
    playlist.hidden = !project.clips;
    playback.hidden = !project.clips;
    if (project.clips) {
      if (project.image) media.poster = 'assets/' + project.image;
      media.controls = true;
      media.playsInline = true;
      media.preload = 'metadata';
      const messages = language === 'en' ?
        ['Loading video…', 'Video is taking longer to load. You can retry or open the full MP4.', 'Playback failed. Retry or open the full MP4.'] :
        ['视频加载中…', '视频加载较慢，可重试或直接打开完整 MP4。', '视频播放失败，可重试或直接打开完整 MP4。'];
      let selected = -1;
      let timer;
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
        media.play().catch(error => {
          if (error.name === 'NotAllowedError') clearStatus();
        });
      }
      function updateQualityLabel() {
        qualityButton.textContent = quality === 'hd'
          ? (language === 'en' ? 'Switch to smooth playback' : '切换流畅版')
          : (language === 'en' ? 'Switch to HD' : '切换高清版');
      }
      document.addEventListener('site-language', updateQualityLabel);
      function loadVideo(play, resumeAt = 0) {
        const source = 'assets/full/' + project.clips[selected][0];
        const next = source + (quality === 'hd' ? '.mp4' : '.webm');
        if (resumeAt > 0) {
          media.addEventListener('loadedmetadata', () => {
            if (media.currentSrc === new URL(next, document.baseURI).href) media.currentTime = Math.min(resumeAt, media.duration);
          }, {once: true});
        }
        media.src = next;
        qualityButton.hidden = !(supportsSmooth && supportsHD);
        updateQualityLabel();
        showLoading();
        if (play) playSelected();
      }
      function showClip(index, play = false, reload = false) {
        if (index === selected && !reload) {
          if (play) playSelected();
          return;
        }
        selected = index;
        const clip = project.clips[index];
        directVideo.href = 'assets/full/' + clip[0] + '.mp4';
        media.setAttribute('aria-label', clip[language === 'en' ? 2 : 1]);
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
      dialog.addEventListener('close', () => {
        clearTimeout(timer);
        retryVideo.onclick = null;
        qualityButton.onclick = null;
        document.removeEventListener('site-language', updateQualityLabel);
      }, {once:true});
      for (const [index, clip] of project.clips.entries()) {
        const control = document.createElement('button');
        control.type = 'button';
        control.textContent = clip[language === 'en' ? 2 : 1];
        control.addEventListener('click', () => showClip(index, true));
        playlist.append(control);
      }
      dialogMedia.replaceChildren(media);
      showClip(0);
    } else {
      media.src = 'assets/' + project.image;
      media.alt = title;
    }
    if (!project.clips) dialogMedia.replaceChildren(media);
    dialog.showModal();
  });
}
dialog.querySelector('button').addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
dialog.addEventListener('close', () => { dialogMedia.replaceChildren(); playlist.replaceChildren(); });

const earth = document.querySelector('.earth-cursor');
const finePointer = matchMedia('(hover:hover) and (pointer:fine)');
window.heroMouse = {active:false,x:0,y:0};
function hideEarth() {
  document.body.classList.remove('earth-active');
  window.heroMouse.active = false;
}
window.addEventListener('pointermove', event => {
  if (!finePointer.matches || event.pointerType !== 'mouse' || event.target.closest('dialog, video')) return hideEarth();
  window.heroMouse.active = true;
  window.heroMouse.x = 2 * event.clientX / window.innerWidth - 1;
  window.heroMouse.y = 2 * event.clientY / window.innerHeight - 1;
  earth.style.transform = 'translate(' + event.clientX + 'px,' + event.clientY + 'px) translate(-50%,-50%)';
  earth.classList.toggle('is-hover', Boolean(event.target.closest('a,button,summary')));
  document.body.classList.add('earth-active');
}, {passive:true});
document.documentElement.addEventListener('pointerleave', hideEarth);
window.addEventListener('blur', hideEarth);
finePointer.addEventListener('change', hideEarth);

const nav = [...document.querySelectorAll('nav a')];
const sections = nav.map(link => document.querySelector(link.hash));
let scrollFrame = 0;
function updateNavigation() {
  scrollFrame = 0;
  const line = document.querySelector('.header').offsetHeight + 70;
  let current = -1;
  sections.forEach((section, index) => { if (section.getBoundingClientRect().top <= line) current = index; });
  if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) current = sections.length - 1;
  nav.forEach((link, index) => {
    if (index === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateNavigation);
}, {passive: true});
window.addEventListener('resize', updateNavigation);
updateNavigation();
