'use strict';

// Add articles here. The grid, search, and category list update automatically.
const noteEntries = [
  {
    category: 'mathematics',
    zh: {
      title: '用交互练习理解复变函数',
      summary: '把洛朗级数、孤立奇点分类和解析性判定做成开放性实验中的交互练习。',
      paragraphs: ['奇点分类练习会随机生成含可去奇点、极点或本性奇点的函数，让学习者判断其类型。']
    },
    en: {
      title: 'An interactive way to learn complex functions',
      summary: 'An open laboratory exercise on Laurent series, singularities, and analyticity.',
      paragraphs: ['The program generates functions with removable singularities, poles, or essential singularities, then asks the learner to classify them.']
    }
  },
  {
    category: 'embedded',
    zh: {
      title: '从双探针采样到远程读数',
      summary: '记录土壤墒情检测智能车如何取样，以及测量数据如何上传。',
      paragraphs: ['先导探针先预打孔并检测阻力，检测探针随后下探取样。控制端汇总土壤和环境两路读数，经 OneNet 上传，供远程监测。']
    },
    en: {
      title: 'From soil probes to remote readings',
      summary: 'How the soil sensing rover samples and uploads sensor measurements.',
      paragraphs: ['A pilot probe opens a path and checks for resistance before the sensing probe reaches the sample depth. The controller combines soil and environmental readings and sends them to OneNet for remote monitoring.']
    }
  }
];

const noteCategories = {
  mathematics: {zh: '数学与建模', en: 'Mathematics and modeling'},
  embedded: {zh: '嵌入式与物联网', en: 'Embedded systems and IoT'}
};
const noteSearch = document.querySelector('#note-search');
const noteCategory = document.querySelector('#note-category');
const noteGrid = document.querySelector('#note-grid');
const noteEmpty = document.querySelector('#note-empty');

function createNoteCard(note, lang) {
  const content = note[lang];
  const article = document.createElement('article');
  article.className = 'note-card';
  const header = document.createElement('header');
  const category = document.createElement('span');
  category.textContent = noteCategories[note.category][lang];
  header.append(category);
  const title = document.createElement('h3');
  title.textContent = content.title;
  const description = document.createElement('p');
  description.textContent = content.summary;
  const body = document.createElement('details');
  const summary = document.createElement('summary');
  summary.textContent = lang === 'en' ? 'Read note' : '展开笔记';
  body.append(summary);
  for (const text of content.paragraphs) {
    const paragraph = document.createElement('p');
    paragraph.textContent = text;
    body.append(paragraph);
  }
  article.append(header, title, description, body);
  return article;
}

function updateNotes() {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'zh';
  const query = noteSearch.value.trim().toLocaleLowerCase();
  const selection = noteCategory.value;
  const matching = noteEntries.filter(note => {
    if (selection && selection !== note.category) return false;
    return [note[lang].title, note[lang].summary, noteCategories[note.category][lang], ...note[lang].paragraphs]
      .some(text => text.toLocaleLowerCase().includes(query));
  });
  noteGrid.replaceChildren(...matching.map(note => createNoteCard(note, lang)));
  noteEmpty.hidden = matching.length !== 0;
}

function updateNoteCategories() {
  const lang = document.documentElement.lang === 'en' ? 'en' : 'zh';
  const selection = noteCategory.value;
  const categories = [...new Set(noteEntries.map(note => note.category))];
  noteCategory.replaceChildren(
    new Option(lang === 'en' ? 'All topics' : '全部分类', ''),
    ...categories.map(category => new Option(noteCategories[category][lang], category))
  );
  noteCategory.value = selection;
  updateNotes();
}
noteSearch.addEventListener('input', updateNotes);
noteCategory.addEventListener('change', updateNotes);
document.addEventListener('site-language', updateNoteCategories);
updateNoteCategories();
