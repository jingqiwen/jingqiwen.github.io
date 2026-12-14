'use strict';

const designLeague = ['全国三维数字化创新设计大赛 · 18 周年精英联赛', 'National 3D Digital Innovation Design Competition · 18th Anniversary Elite League'];

const honors = [
  ['2025–2026', 'national', '3d-national-second', designLeague, ['全国二等奖', 'National Second Prize'], ['乒乓球收发分拣系统', 'Table Tennis Serving, Collection and Sorting System']],
  ['2025–2026', 'national', '3d-national-third', designLeague, ['全国三等奖', 'National Third Prize'], ['藤壶清理机器人', 'Barnacle Cleaning Robot']],
  ['2026', 'national', 'robot-national', ['第九届中国高校智能机器人创意大赛', '9th China University Intelligent Robot Creative Competition'], ['全国三等奖', 'National Third Prize']],
  ['2026', 'regional', 'robot-shanxi', ['第九届中国高校智能机器人创意大赛山西选拔赛', '9th China University Intelligent Robot Creative Competition · Shanxi Qualifier'], ['山西赛区特等奖', 'Shanxi Grand Prize']],
  ['2025–2026', 'regional', '3d-shanxi-grand', designLeague, ['山西赛区特等奖', 'Shanxi Grand Prize'], ['藤壶清理机器人', 'Barnacle Cleaning Robot']],
  ['2025–2026', 'regional', '3d-shanxi-first', designLeague, ['山西赛区一等奖', 'Shanxi First Prize'], ['自动化土壤墒情检测智能车', 'Automated Soil Sensing Rover']],
  ['2026', 'regional', 'challenge-cup', ['第十五届「挑战杯」山西省大学生创业计划竞赛', '15th Challenge Cup · Shanxi College Student Business Plan Competition'], ['山西省三等奖', 'Shanxi Third Prize'], ['Pingpong Master 乒乓球智能训练系统', 'Pingpong Master Table Tennis Training System']],
  ['2026', 'regional', 'smart-equipment', ['中国大学生智能装备创新设计大赛', 'China College Student Intelligent Equipment Innovation Design Competition'], ['区域赛三等奖', 'Regional Third Prize'], ['自动化土壤墒情检测智能车', 'Automated Soil Sensing Rover']],
  ['2024', 'regional', 'smart-car', ['第十九届全国大学生智能汽车竞赛', '19th National University Smart Car Competition'], ['山西室外智能驾驶挑战赛三等奖', 'Third Prize, Shanxi Outdoor Autonomous Driving Challenge']],
  ['2025', 'campus', 'science-communication', ['太原工业学院第二届「青春派，科普达人」短视频大赛', 'Taiyuan Institute of Technology · 2nd Science Communication Short Video Contest'], ['校级一等奖', 'University First Prize']],
  ['2025', 'campus', 'energy-15', ['第十五届节能减排社会实践与科技竞赛', '15th Energy Conservation and Emission Reduction Competition'], ['校级二等奖', 'University Second Prize'], ['基于太阳能光热转换原理制太阳能热水器装置', 'Solar Water Heater Based on Solar Photothermal Conversion']],
  ['2026', 'campus', 'energy-16', ['第十六届节能减排社会实践与科技竞赛', '16th Energy Conservation and Emission Reduction Competition'], ['校级三等奖', 'University Third Prize'], ['自动化土壤墒情检测智能车', 'Automated Soil Sensing Rover']],
  ['2026', 'other', '', ['大学生创新创业训练计划', 'Undergraduate Innovation and Entrepreneurship Training Program'], ['学校拟推荐省级', 'Recommended by the university for provincial consideration'], ['自动化土壤墒情检测智能车 · 项目负责人', 'Automated Soil Sensing Rover · Project Lead']],
  ['2026', 'other', '', ['一种带车载探针机构的土壤检测车', 'Soil testing vehicle with an onboard probe mechanism'], ['专利申请已受理', 'Patent application accepted for processing']]
];

const honorGrid = document.querySelector('#honor-grid');
const honorTimeline = document.querySelector('#honor-timeline');
const honorDialog = document.querySelector('#honor-dialog');
const hoverPreview = document.querySelector('#honor-hover');
const hoverImage = hoverPreview.querySelector('img');
const hoverName = hoverPreview.querySelector('strong');
const hoverResult = hoverPreview.querySelector('span');
const canHover = matchMedia('(hover: hover) and (pointer: fine)');
const honorFilters = [...document.querySelectorAll('[data-honor-filter]')];
let currentHonorFilter = 'all';
const worksheets = new Set(['energy-15', 'energy-16']);
function honorImage(asset, thumbnail = false) {
  const suffix = worksheets.has(asset) ? '.png' : thumbnail ? '-thumb.webp' : '.webp';
  return 'assets/honors/' + asset + suffix;
}

function honorElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text) element.textContent = text;
  return element;
}

function openCertificate(item, index) {
  const [, , asset, name, result] = item;
  hideCertificatePreview();
  honorDialog.querySelector('h2').textContent = name[index];
  const image = honorDialog.querySelector('img');
  image.alt = name[index] + ' · ' + result[index];
  image.src = honorImage(asset);
  document.querySelector('#certificate-original').href = image.src;
  document.querySelector('#certificate-pdfs').hidden = asset !== 'smart-car';
  honorDialog.showModal();
}

function hideCertificatePreview() {
  hoverPreview.hidden = true;
}

function positionCertificatePreview(event) {
  const gap = 30;
  const edge = 10;
  const {offsetWidth:width, offsetHeight:height} = hoverPreview;
  const x = event.clientX + gap + width > innerWidth - edge ? event.clientX - gap - width : event.clientX + gap;
  const y = event.clientY + gap + height > innerHeight - edge ? event.clientY - gap - height : event.clientY + gap;
  hoverPreview.style.left = Math.max(edge, Math.min(x, innerWidth - width - edge)) + 'px';
  hoverPreview.style.top = Math.max(edge, Math.min(y, innerHeight - height - edge)) + 'px';
}

function showCertificatePreview(event, item, index) {
  if (!canHover.matches || event.pointerType !== 'mouse') return;
  const [, , asset, name, result] = item;
  hoverImage.src = honorImage(asset, true);
  hoverName.textContent = name[index];
  hoverResult.textContent = result[index];
  hoverPreview.hidden = false;
  positionCertificatePreview(event);
}

function renderHonors() {
  hideCertificatePreview();
  const index = document.documentElement.lang === 'en' ? 1 : 0;
  const cards = honors.filter(item => currentHonorFilter === 'all' || item[1] === currentHonorFilter);
  honorGrid.replaceChildren(...cards.map(item => {
    const [year, , asset, name, result, project] = item;
    const card = honorElement('article', 'honor-card');
    const preview = honorElement(asset ? 'button' : 'div', 'honor-preview');
    if (asset) {
      preview.type = 'button';
      preview.setAttribute('aria-label', (index ? 'View certificate for ' : '查看证书：') + name[index] + ' · ' + result[index]);
      const image = honorElement('img');
      image.loading = 'lazy';
      image.alt = '';
      image.src = honorImage(asset, true);
      if (worksheets.has(asset)) {
        preview.classList.add('worksheet');
        preview.setAttribute('aria-label', (index ? 'View results for ' : '查看获奖原表 ') + name[index]);
      }
      preview.append(image);
      preview.addEventListener('click', () => openCertificate(item, index));
      card.addEventListener('pointerenter', event => showCertificatePreview(event, item, index));
      card.addEventListener('pointermove', event => {
        if (!hoverPreview.hidden) positionCertificatePreview(event);
      });
      card.addEventListener('pointerleave', hideCertificatePreview);
    } else {
      preview.classList.add('honor-record');
      preview.append(honorElement('span', '', result[index]));
    }
    preview.append(honorElement('span', 'honor-year', year));
    const caption = honorElement('div', 'honor-caption');
    caption.append(honorElement('h3', '', name[index]));
    if (asset) caption.append(honorElement('p', 'honor-result', result[index]));
    if (project) caption.append(honorElement('p', 'honor-project', project[index]));
    card.append(preview, caption);
    return card;
  }));
  honorTimeline.replaceChildren(...[...honors].sort((a, b) => b[0].slice(-4).localeCompare(a[0].slice(-4))).map(item => {
    const [year, , , name, result, project] = item;
    const entry = honorElement('article');
    const date = honorElement('time', '', year);
    date.dateTime = year.slice(-4);
    const summary = honorElement('div');
    const description = project ? result[index] + ' · ' + project[index] : result[index];
    summary.append(honorElement('h3', '', name[index]), honorElement('p', '', description));
    entry.append(date, summary);
    return entry;
  }));
}

for (const filter of honorFilters) {
  filter.addEventListener('click', () => {
    currentHonorFilter = filter.dataset.honorFilter;
    for (const button of honorFilters) button.setAttribute('aria-pressed', String(button === filter));
    renderHonors();
  });
}
honorDialog.querySelector('button').addEventListener('click', () => honorDialog.close());
honorDialog.addEventListener('click', event => { if (event.target === honorDialog) honorDialog.close(); });
window.addEventListener('scroll', hideCertificatePreview, {passive:true});
window.addEventListener('resize', hideCertificatePreview);
window.addEventListener('blur', hideCertificatePreview);
document.addEventListener('site-language', renderHonors);
renderHonors();
