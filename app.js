const $ = (selector, scope = document) => scope.querySelector(selector);
const $$ = (selector, scope = document) => [...scope.querySelectorAll(selector)];

const HTML_LANG = document.documentElement.lang || 'es';
const LANG = HTML_LANG.startsWith('zh') ? 'zh' : HTML_LANG.startsWith('en') ? 'en' : 'es';

const UI = {
  es: {
    locale: 'es-ES',
    all: 'todo',
    noDate: 'Sin fecha',
    imageOf: name => `Imagen de ${name || 'artista'}`,
    unnamed: 'Sin nombre',
    livingArchive: 'Archivo vivo',
    archive: 'archivo',
    archiveEntry: 'Entrada del archivo vivo',
    miniEntry: 'Entrada de MiniMoto Gallery',
    anonymous: 'Anónimo',
    imageArchive: 'Imagen del archivo',
    noResults: 'No hay entradas que coincidan con la búsqueda.',
    sending: 'Enviando…',
    sent: 'Entrada enviada. Se publicará después de revisión.',
    sendError: 'No se ha podido enviar. Escríbenos a lacentralbaja@gmail.com.',
    fallbacks: {
      artists: [
        { name: 'Aitana de Nit', role: 'Artista', bio: 'Práctica instalativa y material centrada en los vínculos entre cuerpo, espacio y ficción.', tags: ['instalación', 'escultura'] },
        { name: 'MiniMoto Gallery', role: 'Dispositivo expositivo', bio: 'Galería site-specific y plataforma de mediación dentro de La Central Baja.', tags: ['exposición', 'mediación'] },
        { name: 'Diego Lobenal', role: 'Artista y gestor cultural', bio: 'Investigación, performance, fotografía y construcción de infraestructuras culturales.', tags: ['performance', 'curaduría'] }
      ],
      posts: [
        { title: 'La nave como proceso', body: 'Montajes, pruebas, reuniones y tiempos de trabajo que hacen visible la construcción cotidiana del espacio.', author: 'La Central Baja', tags: ['proceso'] },
        { title: 'MiniMoto: activación 01', body: 'Un espacio expositivo mínimo que trabaja con la escala, la proximidad y la recepción de propuestas.', author: 'MiniMoto Gallery', tags: ['exposición'] },
        { title: 'Puestos en uso', body: 'El espacio empieza a tomar forma a través de quienes lo trabajan y modifican diariamente.', author: 'La Central Baja', tags: ['espacio'] }
      ]
    }
  },
  en: {
    locale: 'en-GB',
    all: 'all',
    noDate: 'No date',
    imageOf: name => `Image of ${name || 'artist'}`,
    unnamed: 'Untitled',
    livingArchive: 'Living archive',
    archive: 'archive',
    archiveEntry: 'Living archive entry',
    miniEntry: 'MiniMoto Gallery entry',
    anonymous: 'Anonymous',
    imageArchive: 'Archive image',
    noResults: 'No entries match your search.',
    sending: 'Sending…',
    sent: 'Entry submitted. It will be published after review.',
    sendError: 'The entry could not be sent. Write to lacentralbaja@gmail.com.',
    fallbacks: {
      artists: [
        { name: 'Aitana de Nit', role: 'Artist', bio: 'An installation and material practice focused on the links between body, space and fiction.', tags: ['installation', 'sculpture'] },
        { name: 'MiniMoto Gallery', role: 'Exhibition device', bio: 'A site-specific gallery and mediation platform within La Central Baja.', tags: ['exhibition', 'mediation'] },
        { name: 'Diego Lobenal', role: 'Artist and cultural manager', bio: 'Research, performance, photography and the construction of cultural infrastructures.', tags: ['performance', 'curating'] }
      ],
      posts: [
        { title: 'The industrial space as process', body: 'Installations, tests, meetings and working time that make the daily construction of the space visible.', author: 'La Central Baja', tags: ['process'] },
        { title: 'MiniMoto: activation 01', body: 'A minimal exhibition space working with scale, proximity and the reception of proposals.', author: 'MiniMoto Gallery', tags: ['exhibition'] },
        { title: 'Workspaces in use', body: 'The space begins to take shape through those who work in it and modify it every day.', author: 'La Central Baja', tags: ['space'] }
      ]
    }
  },
  zh: {
    locale: 'zh-CN',
    all: '全部',
    noDate: '无日期',
    imageOf: name => `${name || '艺术家'}的图片`,
    unnamed: '未命名',
    livingArchive: '活态档案',
    archive: '档案',
    archiveEntry: '活态档案条目',
    miniEntry: 'MiniMoto Gallery 条目',
    anonymous: '匿名',
    imageArchive: '档案图片',
    noResults: '没有符合搜索条件的条目。',
    sending: '正在提交…',
    sent: '条目已提交，将在审核后发布。',
    sendError: '提交失败，请联系 lacentralbaja@gmail.com。',
    fallbacks: {
      artists: [
        { name: 'Aitana de Nit', role: '艺术家', bio: '以身体、空间与虚构之间的关系为核心的装置与材料实践。', tags: ['装置', '雕塑'] },
        { name: 'MiniMoto Gallery', role: '展览装置', bio: '位于 La Central Baja 内部的场域特定画廊与文化中介平台。', tags: ['展览', '文化中介'] },
        { name: 'Diego Lobenal', role: '艺术家与文化管理者', bio: '研究、行为表演、摄影与文化基础设施的建构。', tags: ['行为表演', '策展'] }
      ],
      posts: [
        { title: '工业空间作为过程', body: '布展、测试、会议与工作时间，让空间的日常建构变得可见。', author: 'La Central Baja', tags: ['过程'] },
        { title: 'MiniMoto：激活 01', body: '一个围绕尺度、临近性与提案接收方式展开工作的微型展览空间。', author: 'MiniMoto Gallery', tags: ['展览'] },
        { title: '正在使用的工作空间', body: '空间通过每天在其中工作并改变它的人逐渐成形。', author: 'La Central Baja', tags: ['空间'] }
      ]
    }
  }
}[LANG];

const COMMON_TAGS = {
  'todo': { en: 'all', zh: '全部' },
  'proceso': { en: 'process', zh: '过程' },
  'historia': { en: 'history', zh: '历史' },
  'espacio': { en: 'space', zh: '空间' },
  'montaje': { en: 'installation', zh: '布展' },
  'encuentro': { en: 'encounter', zh: '相遇' },
  'exposición': { en: 'exhibition', zh: '展览' },
  'mediación': { en: 'mediation', zh: '文化中介' },
  'artistas': { en: 'artists', zh: '艺术家' },
  'apertura': { en: 'opening', zh: '开放' },
  'colaboración': { en: 'collaboration', zh: '合作' },
  'crowdfunding': { en: 'crowdfunding', zh: '众筹' },
  'instalación': { en: 'installation', zh: '装置' },
  'escultura': { en: 'sculpture', zh: '雕塑' },
  'performance': { en: 'performance', zh: '行为表演' },
  'curaduría': { en: 'curating', zh: '策展' },
  'polivalente': { en: 'multipurpose', zh: '多功能' },
  'archivo vivo': { en: 'living archive', zh: '活态档案' }
};

const MINIMOTO_URL = 'https://minimotogallery.github.io/minimoto-gallery/';
const state = { posts: [], query: '', tag: '__all__' };

function clean(value) {
  return String(value || '').replace(/\s+/g, ' ').trim();
}

function excerpt(value, max = 260) {
  const text = clean(value);
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  if (LANG === 'zh') return `${cut.trim()}…`;
  const lastSpace = cut.lastIndexOf(' ');
  return `${cut.slice(0, lastSpace > max * .7 ? lastSpace : max).trim()}…`;
}

function safeUrl(value) {
  try {
    const url = new URL(String(value || ''), location.origin);
    return ['http:', 'https:'].includes(url.protocol) ? url.href : '';
  } catch {
    return '';
  }
}

function fieldCandidates(key) {
  const suffix = LANG === 'en' ? 'en' : LANG === 'zh' ? 'zh' : 'es';
  const camel = suffix[0].toUpperCase() + suffix.slice(1);
  return [
    `${key}_${suffix}`,
    `${key}${camel}`,
    `${key}-${suffix}`
  ];
}

function localizedField(item, key, fallback = '') {
  if (!item || typeof item !== 'object') return fallback;
  if (LANG !== 'es') {
    for (const candidate of fieldCandidates(key)) {
      if (item[candidate] !== undefined && item[candidate] !== null && clean(item[candidate])) {
        return item[candidate];
      }
    }
    const nested = item.translations?.[LANG]?.[key];
    if (nested !== undefined && nested !== null && clean(nested)) return nested;
  }
  return item[key] !== undefined && item[key] !== null ? item[key] : fallback;
}

function normalizeTags(value) {
  if (Array.isArray(value)) return value.map(clean).filter(Boolean);
  return clean(value).split(',').map(clean).filter(Boolean);
}

function translateTag(tag) {
  const original = clean(tag);
  if (!original || LANG === 'es') return original;
  const match = COMMON_TAGS[original.toLocaleLowerCase('es')];
  return match?.[LANG] || original;
}

function localizedTags(item) {
  if (!item) return [];
  if (LANG !== 'es') {
    for (const candidate of fieldCandidates('tags')) {
      if (item[candidate] !== undefined && item[candidate] !== null && clean(item[candidate])) {
        return normalizeTags(item[candidate]);
      }
    }
    const nested = item.translations?.[LANG]?.tags;
    if (nested) return normalizeTags(nested);
  }
  return normalizeTags(item.tags).map(translateTag);
}

function localizeArtist(item) {
  return {
    ...item,
    name: localizedField(item, 'name', item?.name),
    role: localizedField(item, 'role', item?.role),
    bio: localizedField(item, 'bio', item?.bio),
    tags: localizedTags(item)
  };
}

function localizePost(item) {
  return {
    ...item,
    title: localizedField(item, 'title', item?.title),
    body: localizedField(item, 'body', item?.body),
    author: localizedField(item, 'author', item?.author),
    tags: localizedTags(item)
  };
}

function isMiniMoto(item = {}) {
  const values = [
    item.name, item.title, item.author, item.role,
    ...(Array.isArray(item.tags) ? item.tags : []),
    item.title_en, item.title_zh, item.role_en, item.role_zh
  ];
  return values.some(value => clean(value).toLocaleLowerCase().includes('minimoto'));
}

function isPolyvalent(item = {}) {
  const values = [
    item.name, item.title, item.author, item.role,
    ...(Array.isArray(item.tags) ? item.tags : []),
    item.title_en, item.title_zh, item.role_en, item.role_zh
  ].map(value => clean(value).toLocaleLowerCase());
  return values.some(value =>
    value.includes('polivalente') ||
    value.includes('multipurpose') ||
    value.includes('多功能')
  );
}

function formatDate(value) {
  const date = new Date(Number(value) || value);
  return Number.isNaN(date.getTime())
    ? UI.noDate
    : new Intl.DateTimeFormat(UI.locale, {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      }).format(date);
}

async function getJson(path) {
  const response = await fetch(path, {
    headers: { Accept: 'application/json' },
    cache: 'no-store'
  });
  if (!response.ok) throw new Error(String(response.status));
  return response.json();
}

function setupMenu() {
  const button = $('.menu-button');
  const nav = $('#site-nav');
  if (!button || !nav) return;

  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    nav.classList.toggle('is-open', open);
  });

  $$('a', nav).forEach(link => link.addEventListener('click', () => {
    button.setAttribute('aria-expanded', 'false');
    nav.classList.remove('is-open');
  }));
}

function setupTime() {
  const clock = $('#local-time');
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  const update = () => {
    if (!clock) return;
    clock.textContent = new Intl.DateTimeFormat(UI.locale, {
      timeZone: 'Europe/Madrid',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    }).format(new Date());
  };

  update();
  setInterval(update, 30000);
}

function artistCard(rawArtist, index) {
  const artist = localizeArtist(rawArtist);
  const article = document.createElement('article');
  article.className = 'artist-card';
  if (rawArtist.id) { article.dataset.practice = rawArtist.id; article.id = 'p-' + rawArtist.id; }
  if (isMiniMoto(rawArtist)) article.classList.add('is-minimoto');

  const media = document.createElement('div');
  media.className = 'artist-media';

  const number = document.createElement('span');
  number.className = 'artist-number';
  number.textContent = String(index + 1).padStart(2, '0');
  media.append(number);

  if (artist.imageUrl) {
    const image = document.createElement('img');
    image.src = artist.imageUrl;
    image.alt = UI.imageOf(artist.name);
    image.loading = index < 2 ? 'eager' : 'lazy';
    media.append(image);
  } else {
    const placeholder = document.createElement('div');
    placeholder.className = 'artist-placeholder';
    placeholder.textContent = (artist.name || 'LCB').slice(0, 1);
    media.append(placeholder);
  }

  const copy = document.createElement('div');
  copy.className = 'artist-copy';

  if (artist.role) {
    const role = document.createElement('span');
    role.className = 'artist-role';
    role.textContent = artist.role;
    copy.append(role);
  }

  const heading = document.createElement('h3');
  const url = safeUrl(artist.link) || (isMiniMoto(rawArtist) ? MINIMOTO_URL : '');

  if (url) {
    const link = document.createElement('a');
    link.href = url;
    link.target = '_blank';
    link.rel = 'noreferrer';
    link.textContent = artist.name || UI.unnamed;
    heading.append(link);
  } else {
    heading.textContent = artist.name || UI.unnamed;
  }
  copy.append(heading);

  if (artist.bio) {
    const bio = document.createElement('p');
    bio.textContent = artist.bio;
    copy.append(bio);
  }

  if (artist.tags.length) {
    const list = document.createElement('div');
    list.className = 'artist-tags';
    artist.tags.slice(0, 5).forEach(tag => {
      const span = document.createElement('span');
      span.textContent = tag;
      list.append(span);
    });
    copy.append(list);
  }

  article.append(media, copy);
  return article;
}

function renderArtists(artists) {
  const grid = $('#artists-grid');
  if (!grid) return;

  grid.replaceChildren();
  grid.setAttribute('aria-busy', 'false');

  const source = artists.length ? artists : UI.fallbacks.artists;
  source.slice(0, 8).forEach((artist, index) => {
    grid.append(artistCard(artist, index));
  });
}

function renderLatest(rawPosts) {
  const rawPost = rawPosts[0];
  if (!rawPost) return;
  const post = localizePost(rawPost);

  const minimoto = isMiniMoto(rawPost);
  const polyvalent = !minimoto && isPolyvalent(rawPost);
  const feature = $('#latest-post');

  feature?.classList.toggle('is-minimoto', minimoto);
  feature?.classList.toggle('is-polyvalent', polyvalent);

  $('#latest-post-tag').textContent = post.tags?.[0] || UI.livingArchive;
  $('#latest-post-date').textContent = formatDate(post.createdAt);

  const heading = $('#latest-post-title');
  heading.replaceChildren();

  if (minimoto) {
    const link = document.createElement('a');
    link.href = MINIMOTO_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = post.title || UI.miniEntry;
    heading.append(link);
  } else {
    heading.textContent = post.title || UI.archiveEntry;
  }

  $('#latest-post-body').textContent =
    post.body || `${post.author || UI.anonymous}.`;

  if (post.imageUrl) {
    const media = $('#latest-post-media');
    const image = document.createElement('img');
    image.src = post.imageUrl;
    image.alt = post.title ? UI.imageOf(`“${post.title}”`) : UI.imageArchive;
    media.replaceChildren(image);
  }
}

function tagsFrom(posts) {
  const count = new Map();
  posts.forEach(rawPost => {
    localizePost(rawPost).tags.forEach(tag => {
      const value = clean(tag);
      if (value) count.set(value, (count.get(value) || 0) + 1);
    });
  });
  return [...count]
    .sort((a, b) => b[1] - a[1])
    .slice(0, 8)
    .map(([tag]) => tag);
}

function renderFilters() {
  const root = $('#archive-filters');
  if (!root) return;
  root.replaceChildren();

  const entries = [
    { key: '__all__', label: UI.all },
    ...tagsFrom(state.posts).map(tag => ({ key: tag, label: tag }))
  ];

  entries.forEach(({ key, label }) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'filter-button';
    button.textContent = label;
    button.setAttribute('aria-pressed', String(state.tag === key));
    button.addEventListener('click', () => {
      state.tag = key;
      renderFilters();
      renderArchive();
    });
    root.append(button);
  });
}

function archiveEntry(rawPost) {
  const post = localizePost(rawPost);
  const minimoto = isMiniMoto(rawPost);
  const polyvalent = !minimoto && isPolyvalent(rawPost);

  const article = document.createElement('article');
  article.className = 'archive-entry';
  if (rawPost.id) { article.dataset.document = rawPost.id; article.id = 'a-' + rawPost.id; }
  article.setAttribute('role', 'listitem');
  if (minimoto) article.classList.add('is-minimoto');
  if (polyvalent) article.classList.add('is-polyvalent');

  const time = document.createElement('time');
  time.textContent = formatDate(post.createdAt);

  const type = document.createElement('span');
  type.className = 'archive-entry-type';
  type.textContent = post.tags?.[0] || UI.archive;

  const content = document.createElement('div');
  const heading = document.createElement('h3');

  if (minimoto) {
    const link = document.createElement('a');
    link.href = MINIMOTO_URL;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = post.title || 'MiniMoto Gallery';
    heading.append(link);
  } else if (rawPost.id) {
    const link = document.createElement('a');
    const query = new URLSearchParams({ id: String(rawPost.id), lang: LANG });
    link.href = `https://lacentralbaja.com/noticia.html?${query.toString()}`;
    link.target = '_blank';
    link.rel = 'noopener noreferrer';
    link.textContent = post.title || UI.unnamed;
    heading.append(link);
  } else {
    heading.textContent = post.title || UI.unnamed;
  }

  content.append(heading);

  if (post.body) {
    const paragraph = document.createElement('p');
    paragraph.textContent = post.body;
    content.append(paragraph);
  }

  if (Array.isArray(post.attachments) && post.attachments.length) {
    const files = document.createElement('div');
    files.className = 'archive-attachments';
    post.attachments.forEach((attachment) => {
      if (!attachment?.url) return;
      const link = document.createElement('a');
      link.className = 'archive-attachment-link';
      link.href = attachment.url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.textContent = `↳ ${attachment.name || 'documento'}`;
      link.addEventListener('click', event => event.stopPropagation());
      files.append(link);
    });
    content.append(files);
  }

  article.append(time, type, content);

  if (post.imageUrl) {
    const image = document.createElement('img');
    image.src = post.imageUrl;
    image.alt = post.title ? UI.imageOf(`“${post.title}”`) : '';
    image.loading = 'lazy';
    article.append(image);
  }

  return article;
}

function renderArchive() {
  const root = $('#archive-list');
  if (!root) return;
  root.replaceChildren();

  const query = state.query.toLocaleLowerCase(UI.locale);
  const filtered = state.posts.filter(rawPost => {
    const post = localizePost(rawPost);
    const matchesTag =
      state.tag === '__all__' ||
      post.tags.some(tag => clean(tag).toLocaleLowerCase(UI.locale) === state.tag.toLocaleLowerCase(UI.locale));

    const haystack = [
      post.title, post.body, post.author, ...post.tags
    ].map(clean).join(' ').toLocaleLowerCase(UI.locale);

    return matchesTag && (!query || haystack.includes(query));
  });

  if (!filtered.length) {
    const paragraph = document.createElement('p');
    paragraph.className = 'archive-empty';
    paragraph.textContent = UI.noResults;
    root.append(paragraph);
    return;
  }

  filtered.forEach(post => root.append(archiveEntry(post)));
  root.dispatchEvent(new Event('lcb:listed'));
}

function setupSearch() {
  const input = $('#archive-search');
  input?.addEventListener('input', () => {
    state.query = input.value.trim();
    renderArchive();
  });
}

function setupForm() {
  const form = $('#contribution-form');
  const status = $('#form-status');
  if (!form || !status) return;

  form.addEventListener('submit', async event => {
    event.preventDefault();
    const button = $('button[type="submit"]', form);
    button.disabled = true;
    status.textContent = UI.sending;

    try {
      const data = new FormData(form);
      const body = String(data.get('body') || '').trim();
      const image = data.get('image');
      const attachments = data.getAll('attachments').filter(file => file instanceof File && file.size > 0);
      const hasImage = image instanceof File && image.size > 0;
      if (!body && !hasImage && !attachments.length) {
        throw new Error('content_required');
      }
      if (attachments.length > 6 || attachments.some(file => file.size > 15 * 1024 * 1024)) {
        throw new Error('attachments_invalid');
      }
      const response = await fetch('/api/board/submit', {
        method: 'POST',
        body: data
      });
      if (!response.ok) throw new Error(String(response.status));
      form.reset();
      const langInput = $('input[name="lang"]', form);
      if (langInput) langInput.value = LANG;
      status.textContent = UI.sent;
    } catch {
      status.textContent = UI.sendError;
    } finally {
      button.disabled = false;
    }
  });
}

async function init() {
  setupMenu();
  setupTime();
  setupSearch();
  setupForm();

  const [artistsResult, postsResult] = await Promise.allSettled([
    getJson('/api/artists?limit=200'),
    getJson('/api/board?limit=200')
  ]);

  const artistsRaw = artistsResult.status === 'fulfilled'
    ? artistsResult.value
    : UI.fallbacks.artists;

  const postsRaw = postsResult.status === 'fulfilled'
    ? postsResult.value
    : UI.fallbacks.posts.map((post, index) => ({
        ...post,
        createdAt: Date.now() - index * 86400000 * 4
      }));

  const artists = Array.isArray(artistsRaw)
    ? artistsRaw
    : (artistsRaw.artists || UI.fallbacks.artists);

  const posts = Array.isArray(postsRaw)
    ? postsRaw
    : (postsRaw.posts || postsRaw.items || UI.fallbacks.posts);

  state.posts = posts
    .filter(post => post && post.approved !== false)
    .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0));

  renderArtists(artists);
  renderLatest(state.posts);
  renderFilters();
  renderArchive();
  startCover(state.posts);
  window.LCBDoble?.start(artists, state.posts);
  if (/^#[ap]-/.test(location.hash)) requestAnimationFrame(()=>(document.getElementById(location.hash.slice(1)) || document.querySelector('#archivo')).scrollIntoView());
}

window.LCB_I18N = {
  lang: LANG,
  locale: UI.locale,
  ui: UI,
  clean,
  excerpt,
  formatDate,
  localizePost,
  localizeArtist,
  translateTag,
  isMiniMoto,
  isPolyvalent
};

document.addEventListener('DOMContentLoaded', init);

function connectTicker(){
  const track=document.querySelector('.ticker-track');
  if(!track)return;
  const targets=['p-jMvqqFMmksZ0','a-GpfCCbNXhVJw','a-HsJEcCJWfBm0','p-hWzJePo2-guE','p-minimoto-pintura-aspersion-2026','p-mYQbi_A5uVdw'];
  const names=['Joaquín Manchón','Cheril Linett','Perro Feo','Diego Lobenal','MiniMoto Gallery','La Carpa Base'];
  const unit=document.createElement('div');
  unit.className='signal';
  track.querySelectorAll('span:not([aria-hidden])').forEach((label,i)=>{
    const a=document.createElement('a');
    a.href=i===4?MINIMOTO_URL:'#'+targets[i];
    a.setAttribute('aria-label',label.textContent+' · '+names[i]);
    const preview=document.createElement('b');
    preview.textContent=names[i]+' ↗';
    a.append(label,preview);
    const sep=document.createElement('i');
    sep.setAttribute('aria-hidden','true');
    unit.append(a,sep);
  });
  track.replaceChildren(unit);
  track.classList.add('wired');
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  function fit(){
    const w=unit.getBoundingClientRect().width;
    if(!w)return;
    const count=reduced.matches?1:Math.ceil(track.parentElement.clientWidth/w)+1;
    track.style.setProperty('--step',-w+'px');
    track.style.setProperty('--period',w/44+'s');
    while(track.children.length>count)track.lastChild.remove();
    while(track.children.length<count){
      const copy=unit.cloneNode(true);
      copy.setAttribute('aria-hidden','true');
      copy.querySelectorAll('a').forEach(a=>a.tabIndex=-1);
      track.append(copy);
    }
  }
  fit();
  const resize=new ResizeObserver(fit);
  resize.observe(unit);resize.observe(track.parentElement);
  reduced.addEventListener('change',fit);
  track.addEventListener('click',event=>{
    const a=event.target.closest('a');
    if(!a||!a.hash||event.metaKey||event.ctrlKey||event.shiftKey)return;
    const id=a.hash.slice(1);
    if(id.startsWith('a-')&&!document.getElementById(id)&&state.posts.length){
      state.query='';state.tag='__all__';
      document.querySelector('#archive-search').value='';
      renderFilters();renderArchive();
    }
    const card=document.getElementById(id);
    if(card){
      card.tabIndex=-1;
      card.focus({preventScroll:true});
    }
  });
}
document.addEventListener('DOMContentLoaded',connectTicker);

/* Doble toma. Relaciones editoriales entre documentos públicos, sin duplicar imágenes. */
(() => {
 const ui=window.LCB_I18N;
 const t=(es,en,zh)=>({es,en,zh})[ui.lang];
 const label=t('Doble toma','Double exposure','双重曝光');
 const [joaquin,juan,diego,menemen,carpa,re,aitana,perro,cheril,nuevos,ambient,baile,nave]=[
 'jMvqqFMmksZ0','ipzUOJ8kChmf','hWzJePo2-guE','HRoD0xCoLLMv','mYQbi_A5uVdw','kD5Qb8xgqV6G','DiLZkU2-ugUd','HsJEcCJWfBm0','GpfCCbNXhVJw','6vftZdr9yLus','6QlKHiT9-YdH','3BEOIxNUBqVw','_RwB1FUinunh'];
 const pairs=[
 [nave,ambient,t('Abrir la nave dos veces','Opening twice','两次开门'),
 t('El 7 de diciembre de 2025 abrimos la nave con Ambientador.exe. Todavía estábamos construyéndola. Nueve meses después, bajo esas mismas cerchas, una traca dio paso a la voz de Ángela Brun. ¿En qué momento termina de hacerse una sala?',
 'On 7 December 2025 we opened the space with Ambientador.exe while we were still building it. Nine months later, beneath the same trusses, a string of firecrackers gave way to Ángela Brun’s voice. When is a venue finished?', '2025 年 12 月 7 日，场地尚在施工时，我们用 Ambientador.exe 首次开门。九个月后，在同一片屋架下，鞭炮声让位于 Ángela Brun 的歌声。一个空间何时才真正落成？')],
 [ambient,aitana,t('Hacer sitio a una voz','Making room for a voice','为声音留出空间'),
 t('Una cama para Juego de niños. Después, una figura que emerge de la escenografía de Aitana de Nit. En El Ángel Terrestre, Ángela Brun canta y, durante unos minutos, la sala parece tener el tamaño de su respiración.',
 'A bed for Juego de niños. Then a figure emerges from Aitana de Nit’s set. In El Ángel Terrestre, Ángela Brun sings and for a few minutes the room seems to be the size of her breath.', '先是为 Juego de niños 准备的床，随后一个人影从 Aitana de Nit 的布景中走出。在《El Ángel Terrestre》中，Ángela Brun 的歌声让整个空间仿佛随着她呼吸。')],
 [juan,baile,t('¿Quién hace la marca?','Who makes the mark?','谁留下痕迹？'),
 t('En MiniMoto, Juan Sánchez le encarga el gesto de pintar a un aspersor. En Baile de Espadas, el Sindicato de la Herida deja la carrocería de un Mégane en manos del público. Dos maneras de soltar la herramienta y seguir decidiendo dónde cae la marca.',
 'At MiniMoto, Juan Sánchez entrusts painting to a sprinkler. In Baile de Espadas, Sindicato de la Herida puts the body of a Mégane in the hands of the audience. Two ways to let go of a tool and still decide where the mark lands.', '在 MiniMoto，Juan Sánchez 让喷头作画。在《Baile de Espadas》中，Sindicato de la Herida 把一辆 Mégane 的车身交给观众。放开工具后，如何决定痕迹落在哪里？')],
 [baile,diego,t('Piel de chapa','A skin of metal','金属皮肤'),
 t('Una llave dibuja en la chapa. La aguja escribe en la piel. Al poner Baile de Espadas junto al trabajo de Diego Lobenal nos preguntamos quién se lleva el archivo a casa cuando acaba la acción.',
 'A key draws on metal. A needle writes on skin. Placing Baile de Espadas beside Diego Lobenal’s work raises a question: who takes the archive home when the action ends?', '钥匙在金属上画，针在皮肤上写。把《Baile de Espadas》与 Diego Lobenal 的作品并置，行动结束后，谁把档案带回家？')],
 [perro,cheril,t('De mirar a ensayar','From viewing to rehearsal','从观看到排练'),
 t('En Circuito Abierto, Perro Feo comparte trabajos para discutirlos con quienes han venido a verlos. El laboratorio de Cheril Linett propone trabajar con el cuerpo en grupo. ¿Qué pasa con una pregunta cuando hay que levantarse de la silla para responderla?',
 'Circuito Abierto invites people to discuss Perro Feo’s work. Cheril Linett’s workshop brings bodies together. What happens to a question when you have to leave your seat to answer it?', 'Circuito Abierto 邀请观众讨论 Perro Feo 的作品，Cheril Linett 的工作坊则让身体一起行动。当你得起身回答，问题会如何改变？')],
 [nuevos,menemen,t('Llegar en colectivo','Arriving together','集体入驻'),
 t('Menemen Estudio Colectivo se presenta como una «congregación». En septiembre llegó a la nave junto a La Carpa Base. ¿Cuánto espacio ocupa un colectivo cuando empieza a compartir sus herramientas?',
 'Menemen Estudio Colectivo calls itself a congregation. It arrived in September alongside La Carpa Base. How much space does a collective occupy once it shares its tools?', 'Menemen Estudio Colectivo 称自己为一个聚合体。九月，它与 La Carpa Base 一同入驻。当集体开始共享工具，它需要多少空间？')],
 [carpa,nuevos,t('Compartir el taller','Sharing a studio','共享工作室'),
 t('El anuncio de septiembre coloca dos nombres juntos en una página. La Carpa Base trabaja con algo que tarda bastante más: que las personas vuelvan a encontrarse una vez desmontada la actividad.',
 'September’s announcement places two names together on a page. La Carpa Base works on something that takes longer: bringing people together again once an activity is over.', '九月的公告把两个名字放在了一起。La Carpa Base 则在做一件更费时间的事：让人们在活动结束后再次相聚。')],
 [re,nave,t('De Canara a San Pío X','Canara to San Pío X','从 Canara 到 San Pío X'),
 t('Antes de compartir cartel compartimos días de trabajo. RE/UTOPÍA, impulsada por Nigredo en Canara, ha acompañado la construcción de La Central Baja desde el principio. En el archivo de la nave hay también una historia de Cehegín.',
 'Before sharing a bill, we shared working days. RE/UTOPÍA, initiated by Nigredo in Canara, has worked with La Central Baja since the beginning. Our archive holds a history of Cehegín too.', '在同台亮相前，我们已一起工作。由 Nigredo 在 Canara 发起的 RE/UTOPÍA 从一开始便与我们同行。厂房的档案里也有 Cehegín 的故事。')],
 [nave,joaquin,t('Mirar hacia arriba','Looking up','抬头看'),
 t('La cubierta sale en la foto porque alguien miró hacia arriba. Joaquín Manchón habla de la «monumentalidad accidental» de ciertas construcciones. Leída desde su pintura, esta foto de obra podría ser ya una composición.',
 'The roof is in the picture because someone looked up. Joaquín Manchón speaks of the “accidental monumentality” of buildings. Seen through his painting, a construction photograph becomes a composition.', '因为有人抬起头，屋架才进入照片。Joaquín Manchón 谈及建筑的「偶然纪念性」。从他的绘画看去，施工照也成了一幅构图。')]
 ];
 const num=v=>String(v).padStart(2,'0');
 function start(artists,posts){
   const el=document.querySelector('#doble');
   if(!el)return;
   const db=new Map();
   for(const [list,isPost] of [[artists,false],[posts,true]]){
     for(const raw of list){
       if(!raw?.id||raw.approved===false||(raw.status&&raw.status!=='approved')||!/^\/(uploads|assets)\/[\w.-]+$/.test(raw.imageUrl))continue;
       const item=isPost?ui.localizePost(raw):ui.localizeArtist(raw);
       db.set(raw.id,{title:item.title||item.name,text:isPost?item.body:item.bio,img:item.imageUrl,isPost,href:isPost?'https://lacentralbaja.com/noticia.html?'+new URLSearchParams({id:item.id,lang:ui.lang}):/^https?:\/\//i.test(item.link)?item.link:''});
     }
   }
   const editions=pairs.filter(([a,b])=>db.has(a)&&db.has(b));
   if(!editions.length)return;
   const half='<button class="dt-half" type="button"><img draggable="false" alt=""></button>';
   el.innerHTML='<div class="dt-frame">'+half+half+'</div>'+
   '<div class="dt-foot"><button class="dt-caption"><span class="dt-label"></span><strong aria-live="polite"></strong></button><button class="dt-next">'+t('Otra toma','Next pair','下一组')+'<i aria-hidden="true">＋</i></button></div>';
   const dlg=document.createElement('dialog');
   dlg.className='dt-reader';
   dlg.setAttribute('aria-labelledby','dt-title');
   dlg.innerHTML='<div class="dt-head"><span class="dt-label"></span><button autofocus>'+t('Cerrar','Close','关闭')+' ×</button></div>'+
   '<div class="dt-body"><figure><img alt=""></figure><div class="dt-text"><h2 id="dt-title"></h2><p></p><button class="dt-other"><span>'+t('Al otro lado','Other half','另一边')+'</span><b></b></button><details><summary></summary><p></p></details><a class="dt-out" target="_blank" rel="noopener noreferrer"></a></div></div>';
   document.body.append(dlg);
   const get=s=>dlg.querySelector(s), frame=el.querySelector('.dt-frame'), halves=[...frame.querySelectorAll('button')];
   const cover=el.closest('.imprenta'),copy=cover.querySelector('.hero-copy');
   cover.classList.add('edition');
   const locus=copy.querySelector('.site-locus');
   locus.innerHTML='<a href="#doble">'+label+' ↘</a><span></span>';
   const read=t('Leer el cruce','Read the pairing','阅读对照');
   const foot=el.querySelector('.dt-foot');
   foot.innerHTML='<button class="prev" aria-label="'+t('Pareja anterior','Previous pair','上一组')+'">←</button><div class="strip"></div><button class="dt-next" aria-label="'+t('Pareja siguiente','Next pair','下一组')+'">→</button>';
   foot.querySelector('.prev').onclick=()=>paint(at-1);
   editions.forEach((e,i)=>{
    const dot=document.createElement('button');dot.setAttribute('aria-label',e[2]);dot.title=e[2];
    dot.onclick=()=>paint(i);foot.querySelector('.strip').append(dot)
   });
   const seal=document.createElement('button');
   seal.className='seal';
   seal.type='button';
   seal.title=t('Siguiente tema','Next theme','下一个主题');
   seal.setAttribute('aria-label',seal.title);
   seal.innerHTML='<img alt="" src="./assets/logo-central-baja.png">';
   let turn=0;
   seal.onclick=()=>{
     seal.querySelector('img').style.transform='rotate('+(turn+=270)+'deg)';
     paint(at+1);
   };
   frame.append(seal);
   halves.forEach(b=>b.insertAdjacentHTML('beforeend','<small></small>'));
   const caption=document.createElement('button');caption.className='read-cross';caption.textContent=read+' ↗';
   copy.querySelector('.hero-links').prepend(caption);
   let at=0,side=0;
   const counter=()=>label+'  '+num(at+1)+' / '+num(editions.length);
   const reduced=matchMedia('(prefers-reduced-motion: reduce)');
   function paint(n){
     at=(n+editions.length)%editions.length;
     const e=editions[at];
     locus.querySelector('span').textContent=num(at+1)+' / '+num(editions.length);
     foot.querySelectorAll('.strip button').forEach((b,j)=>b.setAttribute('aria-current',String(j===at)));
     copy.querySelector('h2').setAttribute('aria-live','polite');
     copy.querySelector('h2').textContent=e[2];
     copy.querySelector('.hero-intro').textContent=e[3];

     halves.forEach((b,i)=>{
       const item=db.get(e[i]);
       b.querySelector('small').textContent=(i?'B':'A')+'   /   '+item.title.split(' · ')[0]+' ↗';
       b.setAttribute('aria-label',t('Abrir: ','Open: ','查看：')+item.title);
       b.style.setProperty('--lift',e[i]===ambient?'2.25':'1.12');
       b.querySelectorAll('img').forEach(im=>{im.onerror=()=>{im.hidden=true};im.hidden=false;im.src=item.img});
       if(!reduced.matches)b.animate([{transform:'translateY('+(i?-9:9)+'%)',opacity:.25},{transform:'none',opacity:1}],{duration:420,easing:'ease-out'});
     });
   }
   function openPair(index,i){
     if(index!==at)paint(index);
     side=i;
     const e=editions[at],item=db.get(e[i]);
     get('.dt-label').textContent=counter();
     get('h2').textContent=e[2];
     get('p').textContent=e[3];
     const img=get('img');
     img.alt=item.title;img.src=item.img;
     get('details').open=false;
     get('summary').textContent=(item.isPost?t('Documento','Document','文档'):t('Práctica','Practice','实践'))+' · '+item.title;
     get('details p').textContent=item.text||'';
     get('.dt-other b').textContent=db.get(e[1-i]).title;
     get('.dt-other').dataset.ink=String(1-i);
     const link=get('.dt-out');
     link.hidden=!item.href;
     if(item.href)link.href=item.href;
     link.textContent=item.isPost?t('Abrir publicación','Open post','打开文章'):t('Web del proyecto','Project website','项目网站');
     if(!dlg.open)dlg.showModal();
     dlg.scrollTop=0;
   }
   get('.dt-other').onclick=()=>openPair(at,1-side);
   get('.dt-head button').onclick=()=>dlg.close();
   dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
   caption.onclick=()=>openPair(at,0);
   const next=el.querySelector('.dt-next');
   next.hidden=editions.length===1;
   next.onclick=()=>paint(at+1);
   el.onkeydown=e=>{
     if(['ArrowRight','ArrowLeft'].includes(e.key)){e.preventDefault();paint(at+(e.key==='ArrowRight'?1:-1))}
   };
   let origin,swiped=false;
   frame.onpointerdown=e=>{
     if(e.target.closest('.seal')||!e.isPrimary||e.button!==0)return;
     swiped=false;origin=e.clientX;
     e.target.closest('button')?.setPointerCapture(e.pointerId);
   };
   frame.onpointercancel=()=>{origin=null};
   frame.onpointerup=e=>{
     if(origin==null)return;
     const dx=e.clientX-origin;origin=null;
     if(Math.abs(dx)>44){swiped=true;paint(at+(dx<0?1:-1))}
   };
   halves.forEach((b,i)=>b.onclick=e=>{if(!swiped||!e.detail)openPair(at,i);swiped=false});
   // Dimension and centre the two lenses on the outer ellipses of the original mark.
   function bind(){
     for(const card of document.querySelectorAll('[data-document],[data-practice]')){
       if(card.querySelector('.dt-inline'))continue;
       const id=card.dataset.document||card.dataset.practice;
       const pos=card.dataset.document?card.children[2]:card.querySelector('.artist-copy');
       if(!pos)continue;
       editions.forEach((pair,j)=>{
         const i=pair[0]===id?0:pair[1]===id?1:-1;
         if(i<0)return;
         const b=document.createElement('button');
         b.type='button';b.className='dt-inline';
         b.textContent=label+' · '+pair[2];
         b.onclick=ev=>{ev.stopPropagation();openPair(j,i)};
         pos.append(b);
       });
     }
   }
   paint(0);bind();
   const panel=document.querySelector('#dt-window'),launch=document.querySelector('#dt-launch');
   const openWindow=()=>{
     if(panel.open)return;
     stopLooking();panel.showModal();panel.scrollTop=0;
   };
   const intro=document.createElement('div');
   intro.className='dt-intro';
   intro.textContent=t('Doble Toma reúne dos fotos del archivo de La Central Baja y una pregunta. En cada cruce, una imagen cambia la forma de mirar la otra.','Double Exposure pairs two photos from La Central Baja’s archive with a question. Each image changes how we see the other.','双重曝光将中央低地档案中的两张照片与一个问题放在一起。每张照片都改变了我们观看另一张照片的方式。');
   cover.before(intro);
   const eyes=[...launch.querySelectorAll('.eye')];
   function look(e){
     for(const eye of eyes){
       const r=eye.getBoundingClientRect(),x=e.clientX-r.left-r.width/2,y=e.clientY-r.top-r.height/2;
       const scale=4/Math.max(20,Math.hypot(x,y));
       eye.style.setProperty('--look','translate('+x*scale+'px,'+y*scale+'px)');
     }
   }
   function stopLooking(){
     window.removeEventListener('pointermove',look);
     eyes.forEach(eye=>eye.style.removeProperty('--look'));
   }
   launch.onpointerenter=e=>{
     if(e.pointerType==='touch'||panel.open)return;
     look(e);window.addEventListener('pointermove',look,{passive:true});
   };
   launch.hidden=false;
   launch.onclick=openWindow;
   panel.querySelector('.dt-toolbar button').onclick=()=>panel.close();
   panel.onclick=e=>{
     if(e.target===panel||e.target.closest('a[href="#ahora"]'))panel.close();
   };
   const deep=()=>['#cruces','#doble'].includes(location.hash);
   panel.onclose=()=>{if(deep())history.replaceState(null,'',location.pathname+location.search)};
   window.addEventListener('hashchange',()=>{if(deep())openWindow();else if(panel.open)panel.close()});
   if(deep())openWindow();
   document.querySelector('#archive-list')?.addEventListener('lcb:listed',bind);
 }
 window.LCBDoble={start};
})();

(()=>{
if(!document.querySelector('.grid canvas,.stage canvas'))return;
const c=document.querySelector('.stage canvas,.grid canvas'),ctx=c.getContext('2d'),quiet=matchMedia('(prefers-reduced-motion: reduce)');
document.body.append(c);
c.style.cssText='position:fixed;inset:0;width:100%;height:100%;z-index:90;pointer-events:none;transition:opacity .42s;opacity:0';
function bolt(a,b,u,v,level=1){
 const len=Math.hypot(u-a,v-b),points=[[a,b]];
 function split(x,y,X,Y,d){
  if(d<9){points.push([X,Y]);return}
  const i=(x+X)/2+(Math.random()-.5)*d*.32,j=(y+Y)/2+(Math.random()-.5)*d*.32;
  split(x,y,i,j,d/2);split(i,j,X,Y,d/2)
 }
 split(a,b,u,v,len);
 ctx.beginPath();for(const p of points)ctx.lineTo(...p);
 ctx.shadowColor='#36bbff';ctx.shadowBlur=12;ctx.lineWidth=level*4;ctx.strokeStyle='#299fff61';ctx.stroke();
 ctx.strokeStyle='#dcffff';ctx.lineWidth=level*1.35;ctx.stroke();ctx.shadowBlur=0;
 if(level===1&&points.length>6)for(let k of [.35,.58,.74]){
 const [i,j]=points[Math.floor(points.length*k)];bolt(i,j,i+len*(Math.random()-.5)*.4,j+len*.18,.4)}
}

const selectors='h1:not(.cover-photo h1),h2,h3,.grid section a';
let last=-Infinity,near=null;
function strike(el,x){
 if(!el||quiet.matches||document.hidden||document.querySelector('dialog[open]')||performance.now()-last<3200)return;
 const r=el.getBoundingClientRect();
 last=performance.now();
 c.width=innerWidth;c.height=innerHeight;
 const u=Math.min(r.right,Math.max(r.left,x??r.left+r.width*.68)),v=r.top>80?r.top+3:r.bottom-3;
 const origin=document.querySelector('.grid section img,.transform img')?.getBoundingClientRect();
 const use=origin&&origin.top>0&&origin.bottom<innerHeight&&el.matches('h1,.grid section a');
 bolt(use?origin.left+origin.width/2:u+(u<innerWidth/2?1:-1)*145,use?origin.top+origin.height/2:v+(r.top>80?-135:135),u,v);
 c.style.transition='none';c.style.opacity='.88';
 setTimeout(()=>{c.style.transition='opacity .52s';c.style.opacity='0'},90);
}
function approach(e){
 if(quiet.matches)return;
 const item=[...document.querySelectorAll(selectors)].find(el=>{
 const r=el.getBoundingClientRect();
 return r.width&&e.clientX>r.left-24&&e.clientX<r.right+24&&e.clientY>r.top-28&&e.clientY<r.bottom+28
 });
 if(item&&near!==item)strike(item,e.clientX);
 near=item;
}
document.addEventListener('pointermove',approach,{passive:true});
document.addEventListener('pointerdown',approach,{passive:true});
document.addEventListener('focusin',e=>strike(e.target.closest(selectors)));
function schedule(){
 setTimeout(()=>{
 const items=[...document.querySelectorAll(selectors)].filter(el=>{const r=el.getBoundingClientRect();return r.width&&r.top>60&&r.bottom<innerHeight});
 strike(items[Math.floor(Math.random()*items.length)]);
 schedule()
 },14000+Math.random()*19000)
}
schedule();
})();

function startCover(posts){
 const order=['ipzUOJ8kChmf','kD5Qb8xgqV6G','HsJEcCJWfBm0','_RwB1FUinunh','6QlKHiT9-YdH'];
 const images=posts.filter(p=>p.id && /^\/(uploads|assets)\/[\w.-]+$/.test(p.imageUrl));
 const slides=[...new Set([...order.map(id=>images.find(p=>p.id===id)).filter(Boolean),...images])].slice(0,5);
 const stage=document.querySelector('#inicio'),mark=stage.querySelector('.photo-next'),scene=stage.querySelector('.scene'),link=stage.querySelector('.reel a');
 if(!mark||!slides.length)return;
 let index=0,turn=0;
 function step(dir){
 index=(index+dir+slides.length)%slides.length;
 const p=slides[index],title=localizePost(p).title;
 if(dir){
 turn+=dir*270;
 mark.style.setProperty('--spin',dir);
 mark.querySelector('img').style.transform='rotate('+turn+'deg)';
 mark.classList.remove('pulse');void mark.offsetWidth;mark.classList.add('pulse');
 }
 scene.src=p.imageUrl;scene.alt=title;scene.dataset.pic=index;
 link.textContent=title+' ↗';link.href='#a-'+p.id;
 stage.querySelector('output').value=[index+1,slides.length].map(n=>String(n).padStart(2,'0')).join(' / ');
 }
 step(0);
 mark.onclick=()=>step(1);
 stage.querySelectorAll('.reel button').forEach((b,j)=>b.onclick=()=>step(j?1:-1));
 let x,y;
 scene.ontouchstart=e=>{x=e.touches[0].clientX;y=e.touches[0].clientY};
 scene.ontouchend=e=>{const t=e.changedTouches[0],dx=t.clientX-x;if(Math.abs(dx)>Math.max(65,Math.abs(t.clientY-y)))step(-Math.sign(dx))};
}
