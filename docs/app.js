(async () => {
  const $ = id => document.getElementById(id);
  const root = document.documentElement;
  const calm = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const thrifty = navigator.connection?.saveData;
  const store = { get: k => { try { return localStorage[k]; } catch { } }, set: (k, v) => { try { localStorage[k] = v; } catch { } } };
  const make = (tag, props = {}, ...kids) => { const e = Object.assign(document.createElement(tag), props); e.append(...kids); return e; };

  let data;
  try { data = await (await fetch('works.json')).json(); }
  catch { $('found').textContent = 'The list did not load. Reload the page to try again.'; return; }
  const { cats, picks, works } = data;
  const byId = Object.fromEntries(works.map(w => [w.id, w]));
  const total = works.reduce((n, w) => n + w.s, 0);
  const authors = new Set(works.map(w => w.a.toLowerCase())).size;
  const hours = Math.floor(total / 3600), minutes = Math.floor(total % 3600 / 60);

  /* Words */
  const T = {
    en: {
      h1: `${hours} hours ${minutes} minutes of video, written as code`,
      sub: `${works.length} works by ${authors} people who asked Claude Opus 5.6 to write the animation, the 3D scene or the game.`,
      play: 'Play the reel', browse: 'Browse the works', star: 'Star on GitHub', works: 'The works',
      prompts: 'Prompts to copy', promptsLead: 'Most posts leave the prompt out. These include it.',
      credits: 'Written by', submit: 'Submit a work', fine: 'Unofficial. Not affiliated with Anthropic.',
      end: 'Every video belongs to its creator and plays from the original post. If yours should be changed or removed, open an issue.',
      prev: 'Previous', next: 'Next', close: 'Close', pause: 'Pause', resume: 'Resume',
      search: 'Search title, creator, tool', all: 'All', live: 'Open live', prompt: 'With prompt', anyTool: 'Any tool',
      likes: 'Most liked', newest: 'Newest', long: 'Longest', short: 'Shortest',
      found: n => n === 1 ? '1 work' : `${n} works`, none: 'Nothing matches.', clear: 'Clear filters',
      demo: 'Open it live', repo: 'Source code', post: 'Original post', link: 'Copy link', copy: 'Copy prompt', copied: 'Copied', watch: 'Watch',
      said: 'What the creator wrote', asked: 'Prompt', pre: 'posted before launch', nLikes: n => `${n} likes`,
      fail: 'This video will not load here. Try it on X:', other: '中文',
    },
    zh: {
      h1: `${hours} 小时 ${minutes} 分钟的画面，\n由代码写成`,
      sub: `${works.length} 个作品，来自 ${authors} 位创作者。他们让 Claude Opus 5.6 直接写出动画、3D 场景和游戏。`,
      play: '从头播放', browse: '浏览全部作品', star: '去 GitHub 点 Star', works: '全部作品',
      prompts: '可以直接抄的提示词', promptsLead: '大多数帖子没写提示词，这几个写了。',
      credits: '创作者', submit: '提交作品', fine: '非官方项目，与 Anthropic 无关。',
      end: '所有视频归原作者所有，并从原帖直接播放。如果是你的作品，想修改或移除，提个 issue 就行。',
      prev: '上一个', next: '下一个', close: '关闭', pause: '暂停', resume: '继续',
      search: '搜标题、作者、工具', all: '全部', live: '可在线玩', prompt: '附提示词', anyTool: '所有工具',
      likes: '最多点赞', newest: '最新发布', long: '时长最长', short: '时长最短',
      found: n => `${n} 个作品`, none: '没有符合条件的作品。', clear: '清除筛选',
      demo: '打开试玩', repo: '源码', post: '原帖', link: '复制链接', copy: '复制提示词', copied: '已复制', watch: '看成片',
      said: '作者原文', asked: '提示词', pre: '正式上线前发布', nLikes: n => `${n} 赞`,
      fail: '这个视频在这里加载不出来，去 X 上看：', other: 'English',
    },
  };
  let lang = store.get('lang') || (navigator.language.startsWith('zh') ? 'zh' : 'en');
  const t = k => T[lang][k];
  const title = w => lang === 'zh' ? w.z : w.t;
  const cat = k => cats[k][lang === 'zh' ? 1 : 0];
  const clock = s => `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
  const num = n => n.toLocaleString(lang === 'zh' ? 'zh-CN' : 'en');
  const poster = w => w.p.startsWith('https://pbs.twimg.com/') ? w.p + '?name=small' : w.p;
  const light = w => root.style.setProperty('--lit', w.k);
  const copy = async (b, text) => {
    try { await navigator.clipboard.writeText(text); } catch { return; }
    const was = b.textContent; b.textContent = t('copied'); setTimeout(() => b.textContent = was, 1400);
  };

  /* Reel: every work as one strip, as wide as it is long. The strip in hand opens up. */
  const reel = $('reel'), ctx = reel.getContext('2d'), atlas = new Image();
  const CW = 240, CH = 135, COLS = 16;
  const ticks = new Map(), starts = []; works.reduce((n, w, i) => (starts[i] = n / total, n + w.s), 0);
  let W = 0, H = 0, held = null, shown = works.indexOf(byId[picks[0].slug]), frame = 0;
  const open = works.map((_, i) => +(i === shown));
  const at = f => { let i = starts.length - 1; while (starts[i] > f) i--; return Math.max(i, 0); };
  function draw() {
    frame = 0;
    const goal = held ?? shown;
    let moving = false, x = 0;
    open.forEach((v, i) => {
      const g = +(i === goal), n = calm || Math.abs(g - v) < .004 ? g : v + (g - v) * .17;
      if (n !== v) moving = true;
      open[i] = n;
    });
    const wide = Math.min(H * 16 / 9, W * .5), used = open.reduce((a, b) => a + b) * wide;
    ctx.clearRect(0, 0, W, H);
    works.forEach((w, i) => {
      const width = w.s / total * Math.max(W - used, W * .3) + open[i] * wide;
      const part = Math.min(1, width / H * CH / CW), sw = CW * part, sh = Math.min(CH, sw * H / width);
      if (width > .2) ctx.drawImage(atlas, w.i % COLS * CW + (CW - sw) / 2, Math.floor(w.i / COLS) * CH + (CH - sh) / 2, sw, sh, x, 0, width + .6, H);
      if (ticks.has(i)) ticks.get(i).x = x;
      x += width;
    });
    // Longest sections claim their place first, so a narrow screen drops the smallest labels.
    const taken = [];
    ticks.forEach(k => {
      const end = k.x + k.wide, clash = end > W || taken.some(([l, r]) => k.x < r && end > l);
      if (!clash) taken.push([k.x, end]);
      k.b.style.visibility = clash ? 'hidden' : '';
      k.b.style.transform = `translateX(${k.x}px)`;
    });
    if (moving) frame = requestAnimationFrame(draw);
  }
  const redraw = () => { if (!frame && atlas.complete) frame = requestAnimationFrame(draw); };
  function label() {
    const w = works[held ?? shown];
    $('now').textContent = `${title(w)} · @${w.a} · ${clock(w.s)}`;
    reel.setAttribute('aria-valuenow', works.indexOf(w) + 1);
    reel.setAttribute('aria-valuetext', $('now').textContent);
  }
  const hold = i => { if (i !== held) { held = i; label(); redraw(); } };
  const point = e => at((e.clientX - reel.getBoundingClientRect().left) / W);
  reel.setAttribute('aria-valuemax', works.length);
  reel.onpointermove = reel.onpointerdown = e => hold(point(e));
  reel.onpointerleave = () => hold(null);
  reel.onblur = () => hold(null);
  reel.onclick = e => view(works[point(e)], works);
  reel.onkeydown = e => {
    const i = held ?? shown, n = works.length;
    const to = { ArrowRight: i + 1, ArrowUp: i + 1, ArrowLeft: i - 1, ArrowDown: i - 1, Home: 0, End: n - 1 }[e.key];
    if (to !== undefined) { e.preventDefault(); hold((to + n) % n); }
    else if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); view(works[i], works); }
  };
  function marks() {
    const box = $('marks');
    box.replaceChildren(); ticks.clear();
    Object.keys(cats).map(k => {
      const mine = works.filter(w => w.c === k);
      return { k, first: works.indexOf(mine[0]), size: mine.reduce((n, w) => n + w.s, 0) };
    }).filter(c => c.first >= 0).sort((a, b) => b.size - a.size).forEach(({ k, first }) => {
      const b = make('button', { type: 'button', textContent: cat(k), onclick: () => { state.cat = k; wall(); $('works').scrollIntoView(); } });
      box.append(b);
      ticks.set(first, { b, x: 0, wide: b.offsetWidth + 14 });
    });
    redraw();
  }
  new ResizeObserver(() => {
    const d = Math.min(devicePixelRatio || 1, 2);
    W = reel.clientWidth; H = reel.clientHeight;
    reel.width = W * d; reel.height = H * d; ctx.scale(d, d);
    redraw(); marks();
  }).observe(reel);
  atlas.onload = redraw;
  atlas.src = 'reel.webp';

  /* First screen: short cuts from the picks, silent */
  const screens = [...$('screen').querySelectorAll('video')];
  let cut = 0, timer, paused = calm || thrifty, visible = true;
  $('screen').style.backgroundImage = `url("${byId[picks[0].slug].p}")`;
  const load = (v, i) => {
    const p = picks[i % picks.length], w = byId[p.slug];
    if (v.dataset.id !== w.id) { v.dataset.id = w.id; v.src = `${w.v}#t=${p.start}`; v.preload = 'auto'; }
  };
  function cutTo() {
    clearTimeout(timer);
    if (paused || !visible || $('viewer').open) return;
    const v = screens[cut % 2], other = screens[1 - cut % 2], mine = cut;
    const skip = () => { if (mine === cut) { cut++; cutTo(); } };
    load(v, cut);
    v.onerror = () => setTimeout(skip, 1500);
    timer = setTimeout(skip, 9000);
    v.play().then(() => {
      if (mine !== cut || paused || $('viewer').open) return v.pause();
      const w = byId[v.dataset.id];
      v.classList.add('on'); other.classList.remove('on'); other.pause();
      shown = works.indexOf(w); label(); redraw(); light(w);
      clearTimeout(timer);
      timer = setTimeout(skip, 6500);
      setTimeout(() => { if (mine === cut && !paused) load(other, cut + 1); }, 2500);
    }).catch(() => { });
  }
  const halt = () => { clearTimeout(timer); screens.forEach(v => v.pause()); };
  const pauseLabel = () => $('pause').textContent = t(paused ? 'resume' : 'pause');
  $('pause').hidden = false;
  $('pause').onclick = () => { paused = !paused; pauseLabel(); paused ? halt() : cutTo(); };
  new IntersectionObserver(([e]) => { visible = e.isIntersecting; visible ? cutTo() : halt(); }, { threshold: .15 }).observe($('screen'));
  document.addEventListener('visibilitychange', () => document.hidden ? halt() : cutTo());

  /* Wall */
  const state = { cat: 'all', q: '', tag: '', sort: 'likes' };
  const orders = { likes: (a, b) => b.l - a.l, newest: (a, b) => b.d.localeCompare(a.d) || b.l - a.l, long: (a, b) => b.s - a.s, short: (a, b) => a.s - b.s };
  const inCat = (w, k) => k === 'all' || (k === 'live' ? !!w.demo : k === 'prompt' ? !!w.prompt : w.c === k);
  const tags = [...works.reduce((m, w) => (w.g?.forEach(g => m.set(g, (m.get(g) || 0) + 1)), m), new Map())].sort((a, b) => b[1] - a[1]);
  let list = works;
  const tiles = new Map();
  function tile(w) {
    const pic = make('span', { className: 'pic' }, make('img', { src: poster(w), alt: '', loading: 'lazy', decoding: 'async' }));
    const a = make('a', { href: '#' + w.id }, pic, make('b'), make('span', { className: 'by' }));
    a.style.setProperty('--r', Math.min(2.4, Math.max(.8, w.w / w.h)).toFixed(3));
    a.style.setProperty('--k', w.k);
    a.onclick = e => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); view(w, list); };
    let wait, v;
    a.onpointerenter = e => {
      if (e.pointerType !== 'mouse' || calm || thrifty) return;
      wait = setTimeout(() => { v = make('video', { src: w.v, muted: true, loop: true, playsInline: true }); v.style.opacity = 0; v.onplaying = () => v.style.opacity = 1; pic.append(v); v.play().catch(() => { }); }, 220);
    };
    a.onpointerleave = () => { clearTimeout(wait); if (v) { v.pause(); v.removeAttribute('src'); v.load(); v.remove(); v = null; } };
    return a;
  }
  function wall() {
    const words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
    list = works.filter(w => inCat(w, state.cat) && (!state.tag || w.g?.includes(state.tag)) &&
      words.every(q => `${w.t} ${w.z} ${w.a} ${(w.g || []).join(' ')} ${w.x || ''}`.toLowerCase().includes(q))).sort(orders[state.sort]);
    $('cats').replaceChildren(...['all', ...Object.keys(cats), 'live', 'prompt'].map(k => {
      const b = make('button', { type: 'button', textContent: k in cats ? cat(k) : t(k), onclick: () => { state.cat = k; wall(); $('cats').querySelector('[aria-pressed=true]').focus({ preventScroll: true }); } },
        make('small', { textContent: works.filter(w => inCat(w, k)).length }));
      b.setAttribute('aria-pressed', state.cat === k);
      return b;
    }));
    $('found').replaceChildren(list.length ? t('found')(list.length) : t('none'));
    if (state.cat !== 'all' || state.q || state.tag)
      $('found').append(make('button', { type: 'button', textContent: t('clear'), onclick: () => { Object.assign(state, { cat: 'all', q: '', tag: '' }); $('q').value = $('tag').value = ''; wall(); } }));
    $('wall').replaceChildren(...list.map(w => {
      if (!tiles.has(w.id)) tiles.set(w.id, tile(w));
      const a = tiles.get(w.id);
      a.children[1].textContent = title(w);
      a.children[2].replaceChildren(make('span', { textContent: '@' + w.a }), make('span', { textContent: clock(w.s) }),
        ...(w.demo ? [make('i', { textContent: t('live') })] : []), ...(w.prompt ? [make('i', { textContent: t('prompt') })] : []));
      return a;
    }));
  }
  $('q').oninput = e => { state.q = e.target.value; wall(); };
  $('tag').onchange = e => { state.tag = e.target.value; wall(); };
  $('sort').onchange = e => { state.sort = e.target.value; wall(); };

  /* Viewer */
  const viewer = $('viewer'), film = $('film');
  let queue = works, playing;
  const out = (href, text) => make('a', { href, textContent: text, target: '_blank', rel: 'noreferrer' });
  function words() {
    const w = playing;
    $('vt').textContent = title(w);
    $('vm').replaceChildren(out('https://x.com/' + w.a, '@' + w.a), ' · ' + [clock(w.s), t('nLikes')(num(w.l)), w.d, ...(w.g || []), ...(w.pre ? [t('pre')] : [])].join(' · '));
    const share = make('button', { type: 'button', textContent: t('link') });
    share.onclick = () => copy(share, location.href.split('#')[0] + '#' + w.id);
    $('vl').replaceChildren(...(w.demo ? [out(w.demo, t('demo'))] : []), ...(w.repo ? [out(w.repo, t('repo'))] : []), out(w.u, t('post')), share);
    const x = $('vx'); x.replaceChildren();
    if (lang === 'zh' && w.sz) x.append(make('p', { textContent: w.sz }));
    if (w.prompt) {
      const b = make('button', { type: 'button', textContent: t('copy') });
      b.onclick = () => copy(b, w.prompt);
      x.append(make('h3', { textContent: t('asked') }), make('p', { textContent: w.prompt }), make('p', { className: 'links' }, b));
    }
    if (w.x) x.append(make('h3', { textContent: t('said') }), make('p', { textContent: w.x, lang: '' }));
    $('fail').replaceChildren(make('span', {}, t('fail') + ' ', out(w.u, t('post'))));
  }
  function view(w, from) {
    if (!w) return;
    if (from) queue = from.includes(w) ? from : works;
    playing = w; words(); light(w);
    $('fail').hidden = true;
    film.poster = w.p; film.src = w.v;
    if (!viewer.open) { halt(); viewer.showModal(); film.focus({ preventScroll: true }); }
    viewer.scrollTop = 0;
    history.replaceState(null, '', '#' + w.id);
    film.play().catch(() => { });
  }
  const step = n => view(queue[(queue.indexOf(playing) + n + queue.length) % queue.length]);
  film.onended = () => step(1);
  film.onerror = () => { if (film.getAttribute('src')) $('fail').hidden = false; };
  $('prev').onclick = () => step(-1);
  $('next').onclick = () => step(1);
  $('close').onclick = () => viewer.close();
  viewer.onclose = () => {
    film.pause(); film.removeAttribute('src'); film.load();
    history.replaceState(null, '', location.pathname + location.search);
    cutTo();
  };
  viewer.onkeydown = e => {
    if (e.target === film || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'ArrowRight') step(1);
    if (e.key === 'ArrowLeft') step(-1);
  };
  $('play').onclick = () => view(byId[picks[0].slug], [...picks.map(p => byId[p.slug]), ...works.filter(w => !picks.some(p => p.slug === w.id))]);
  const fromHash = () => { const w = byId[decodeURIComponent(location.hash.slice(1))]; if (w && w !== (viewer.open && playing)) view(w, works); };
  addEventListener('hashchange', fromHash);

  /* Prompts and credits */
  function scripts() {
    $('scripts').replaceChildren(...works.filter(w => w.prompt).sort(orders.likes).map(w => {
      const pic = make('button', { type: 'button', className: 'pic', onclick: () => view(w, works) });
      pic.setAttribute('aria-label', `${t('watch')}: ${title(w)}`);
      pic.style.setProperty('--k', w.k); pic.style.backgroundImage = `url("${poster(w)}")`;
      const b = make('button', { type: 'button', textContent: t('copy') }); b.onclick = () => copy(b, w.prompt);
      return make('article', {}, pic, make('div', {}, make('q', { textContent: w.prompt, tabIndex: 0 }), make('p', {}, b, `@${w.a}`)));
    }));
  }
  function names() {
    const seen = new Set(), box = $('names'); box.replaceChildren();
    Object.keys(cats).forEach(k => {
      const mine = works.filter(w => w.c === k && !seen.has(w.a.toLowerCase()) && seen.add(w.a.toLowerCase()));
      if (!mine.length) return;
      box.append(make('small', { textContent: cat(k) }));
      mine.forEach(w => box.append(out('https://x.com/' + w.a, w.a), ' '));
    });
  }

  function speak() {
    root.lang = lang === 'zh' ? 'zh-CN' : 'en';
    document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
    $('lang').textContent = t('other'); $('lang').lang = lang === 'zh' ? 'en' : 'zh-CN';
    $('q').placeholder = t('search');
    $('tag').replaceChildren(new Option(t('anyTool'), ''), ...tags.map(([g, n]) => new Option(`${g} (${n})`, g))); $('tag').value = state.tag;
    $('sort').replaceChildren(...Object.keys(orders).map(k => new Option(t(k), k))); $('sort').value = state.sort;
    pauseLabel(); label(); marks(); wall(); scripts(); names();
    if (playing) words();
  }
  $('lang').onclick = () => { lang = lang === 'zh' ? 'en' : 'zh'; store.set('lang', lang); speak(); };
  speak(); light(works[shown]); fromHash();
  document.fonts?.ready.then(marks);
})();
