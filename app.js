/* Bible & Reference Study PWA — Client Application v0.1.0
 * 100% offline, zero external dependencies, strictly relative paths.
 */
(function (global) {
  'use strict';

  // ---------------------------------------------------------------------------
  // Constants & Helpers
  // ---------------------------------------------------------------------------
  const DATA_FILES = [
    { key: 'bsb', label: 'BSB Bible', src: './data/bsb_bible_data.js', global: 'BSB_BIBLE' },
    { key: 'web', label: 'WEB Bible', src: './data/web_bible_data.js', global: 'WEB_BIBLE' },
    { key: 'asv', label: 'ASV Bible (1901)', src: './data/asv_bible_data.js', global: 'ASV_BIBLE' },
    { key: 'strongs', label: "Strong's Concordance", src: './data/strongs_data.js', global: 'STRONGS_DATA' },
    { key: 'naves', label: "Nave's Topical Bible", src: './data/naves_data.js', global: 'NAVES_DATA' },
    { key: 'torreys', label: "Torrey's Topical Textbook", src: './data/torreys_data.js', global: 'TORREYS_DATA' },
    { key: 'josephus', label: 'Works of Josephus', src: './data/josephus_data.js', global: 'JOSEPHUS_DATA' },
  ];

  const ASV_FOOTER_RE = /\s+[1-3]?\s*[A-Za-z][A-Za-z ]*\s*<\s*\d+\s*>\s*$/;
  const STRONGS_ID_RE = /^\s*([HhGg])\s*0*(\d{1,5})\s*$/;
  const STRONGS_INLINE_RE = /\b([HG]\d{1,5})\b/g;
  const VERSE_REF_RE = /^\s*((?:[1-3]\s*)?[A-Za-z][A-Za-z.\s]{0,24}?)\s+(\d{1,3})(?:\s*[:.]\s*(\d{1,3})(?:\s*[-–]\s*(\d{1,3}))?)?\s*$/;

  const EXTRA_ALIASES = {
    ps: 'psalms', psa: 'psalms', psalm: 'psalms', pss: 'psalms',
    jn: 'john', jhn: 'john', joh: 'john',
    mk: 'mark', mrk: 'mark',
    mt: 'matthew', matt: 'matthew', mat: 'matthew',
    lk: 'luke', luk: 'luke',
    gn: 'genesis', ge: 'genesis', gen: 'genesis',
    ex: 'exodus', exo: 'exodus', exod: 'exodus',
    lv: 'leviticus', lev: 'leviticus',
    nm: 'numbers', num: 'numbers',
    dt: 'deuteronomy', deu: 'deuteronomy', deut: 'deuteronomy',
    jos: 'joshua', josh: 'joshua',
    jdg: 'judges', judg: 'judges', jg: 'judges',
    ru: 'ruth', rth: 'ruth',
    '1sa': '1 samuel', '1sam': '1 samuel',
    '2sa': '2 samuel', '2sam': '2 samuel',
    '1ki': '1 kings', '1kgs': '1 kings',
    '2ki': '2 kings', '2kgs': '2 kings',
    '1ch': '1 chronicles', '1chr': '1 chronicles',
    '2ch': '2 chronicles', '2chr': '2 chronicles',
    ezr: 'ezra', ne: 'nehemiah', neh: 'nehemiah',
    est: 'esther', esth: 'esther', jb: 'job',
    pr: 'proverbs', pro: 'proverbs', prov: 'proverbs',
    ec: 'ecclesiastes', ecc: 'ecclesiastes', eccl: 'ecclesiastes', qoh: 'ecclesiastes',
    ss: 'song of solomon', so: 'song of solomon', sos: 'song of solomon',
    sol: 'song of solomon', sng: 'song of solomon', song: 'song of solomon', cant: 'song of solomon',
    is: 'isaiah', isa: 'isaiah',
    jr: 'jeremiah', je: 'jeremiah', jer: 'jeremiah',
    la: 'lamentations', lam: 'lamentations',
    ez: 'ezekiel', eze: 'ezekiel', ezk: 'ezekiel', ezek: 'ezekiel',
    da: 'daniel', dan: 'daniel', dn: 'daniel',
    ho: 'hosea', hos: 'hosea',
    jl: 'joel', joe: 'joel', jol: 'joel',
    am: 'amos', amo: 'amos',
    ob: 'obadiah', oba: 'obadiah', obad: 'obadiah',
    jon: 'jonah', jnh: 'jonah',
    mi: 'micah', mic: 'micah',
    na: 'nahum', nah: 'nahum', nam: 'nahum',
    hab: 'habakkuk', hb: 'habakkuk',
    zep: 'zephaniah', zeph: 'zephaniah', zp: 'zephaniah',
    hag: 'haggai', hg: 'haggai',
    zec: 'zechariah', zech: 'zechariah', zc: 'zechariah',
    mal: 'malachi', ml: 'malachi',
    ac: 'acts', act: 'acts',
    ro: 'romans', rom: 'romans', rm: 'romans',
    '1co': '1 corinthians', '1cor': '1 corinthians',
    '2co': '2 corinthians', '2cor': '2 corinthians',
    ga: 'galatians', gal: 'galatians',
    eph: 'ephesians', ep: 'ephesians',
    php: 'philippians', phil: 'philippians', phi: 'philippians',
    col: 'colossians',
    '1th': '1 thessalonians', '1thess': '1 thessalonians',
    '2th': '2 thessalonians', '2thess': '2 thessalonians',
    '1ti': '1 timothy', '1tim': '1 timothy',
    '2ti': '2 timothy', '2tim': '2 timothy',
    tit: 'titus', ti: 'titus',
    phm: 'philemon', phlm: 'philemon',
    heb: 'hebrews', he: 'hebrews',
    ja: 'james', jas: 'james', jam: 'james', jm: 'james',
    '1pe': '1 peter', '1pet': '1 peter', '1pt': '1 peter',
    '2pe': '2 peter', '2pet': '2 peter', '2pt': '2 peter',
    '1jn': '1 john', '1jo': '1 john', '1john': '1 john',
    '2jn': '2 john', '2jo': '2 john', '2john': '2 john',
    '3jn': '3 john', '3jo': '3 john', '3john': '3 john',
    jud: 'jude', jd: 'jude',
    re: 'revelation', rev: 'revelation', rv: 'revelation', apoc: 'revelation',
  };

  const STOP_WORDS = new Set([
    'a', 'an', 'the', 'of', 'in', 'on', 'to', 'for', 'and', 'or', 'by', 'with',
    'from', 'at', 'as', 'is', 'are', 'was', 'were', 'be', 'been', 'being',
    'that', 'this', 'these', 'those', 'it', 'its', 'his', 'her', 'their', 'our',
    'my', 'your', 'about', 'into', 'over', 'after', 'before', 'what', 'does',
    'do', 'did', 'say', 'says', 'said', 'bible', 'scripture', 'verses', 'verse',
    'tell', 'me', 'show', 'find', 'search', 'about',
  ]);

  // Curated Biblical Concept / Synonym Map (bidirectional groups)
  const CONCEPT_GROUPS = [
    ['crucifixion', 'crucify', 'crucified', 'crucifies', 'crucifix', 'cross', 'calvary', 'golgotha', 'pierced', 'nailed', 'scourged'],
    ['resurrection', 'resurrect', 'resurrected', 'risen', 'raised', 'empty tomb', 'third day'],
    ['forgiveness', 'forgive', 'forgiven', 'forgiving', 'pardon', 'remission', 'mercy', 'merciful', 'absolve', 'atone', 'atonement'],
    ['immorality', 'fornication', 'adultery', 'lust', 'licentiousness', 'lasciviousness', 'uncleanness', 'impurity', 'whoredom', 'harlot', 'prostitute', 'unchaste', 'sensuality', 'debauchery', 'lewdness'],
    ['sexual', 'fornication', 'adultery', 'lust', 'licentiousness', 'lasciviousness', 'uncleanness', 'impurity', 'whoredom', 'chastity', 'sensuality'],
    ['christ', 'jesus', 'messiah', 'savior', 'saviour'],
    ['salvation', 'save', 'saved', 'redeem', 'redemption', 'deliver', 'deliverance'],
    ['grace', 'favor', 'favour', 'mercy', 'kindness'],
    ['faith', 'believe', 'belief', 'trust', 'faithful', 'faithfulness'],
    ['prayer', 'pray', 'praying', 'supplication', 'intercession', 'petition'],
    ['repentance', 'repent', 'contrite', 'remorse', 'confess', 'confession'],
    ['anger', 'wrath', 'rage', 'fury', 'indignation'],
    ['anxiety', 'worry', 'anxious', 'fear', 'afraid', 'troubled'],
    ['love', 'charity', 'agape', 'compassion', 'affection'],
    ['wisdom', 'wise', 'understanding', 'discernment', 'prudence'],
    ['baptism', 'baptize', 'baptized', 'immerse'],
    ['money', 'wealth', 'riches', 'mammon', 'greed', 'covet', 'covetousness', 'tithe'],
    ['marriage', 'husband', 'wife', 'wedding', 'divorce'],
    ['suffering', 'affliction', 'tribulation', 'persecution', 'sorrow', 'grief'],
    ['heaven', 'paradise', 'eternal', 'glory'],
    ['hell', 'gehenna', 'hades', 'sheol', 'perdition'],
    ['sin', 'transgression', 'iniquity', 'wickedness', 'guilt', 'trespass'],
    ['death', 'die', 'dead', 'grave', 'burial', 'tomb'],
    ['healing', 'heal', 'healed', 'cure', 'sickness', 'disease'],
    ['peace', 'shalom', 'reconcile', 'reconciliation'],
    ['holy', 'sanctify', 'sanctification', 'holiness', 'consecrate'],
    ['covenant', 'testament', 'promise', 'oath'],
    ['prophet', 'prophecy', 'prophesy', 'vision'],
    ['temple', 'tabernacle', 'sanctuary', 'altar'],
    ['demon', 'demons', 'devil', 'satan', 'evil spirit'],
  ];

  const CONCEPT_MAP = new Map();
  for (const grp of CONCEPT_GROUPS) {
    for (const term of grp) {
      if (!CONCEPT_MAP.has(term)) CONCEPT_MAP.set(term, new Set());
      const bucket = CONCEPT_MAP.get(term);
      for (const other of grp) {
        if (other !== term) bucket.add(other);
      }
    }
  }

  function esc(str) {
    return String(str == null ? '' : str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function stripHtml(raw) {
    if (!raw) return '';
    return String(raw)
      .replace(/<[^>]+>/g, ' ')
      .replace(/&nbsp;/gi, ' ')
      .replace(/&amp;/gi, '&')
      .replace(/&lt;/gi, '<')
      .replace(/&gt;/gi, '>')
      .replace(/&quot;/gi, '"')
      .replace(/&#39;/gi, "'")
      .replace(/\s+/g, ' ')
      .trim();
  }

  function cleanAsv(text) {
    return String(text || '').replace(ASV_FOOTER_RE, '').trim();
  }

  function normBookKey(s) {
    return String(s || '').toLowerCase().replace(/[.\s]+/g, '');
  }

  // Lightweight English Stemmer
  function stem(word) {
    let w = String(word || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    if (w.length <= 3) return w;

    // Special biblical word families
    if (/^crucif/.test(w)) return 'crucif';
    if (/^resurrect/.test(w)) return 'resurrect';
    if (/^forgiv/.test(w)) return 'forgiv';
    if (/^baptiz|^baptis|^baptism/.test(w)) return 'baptiz';
    if (/^prophes|^prophec|^prophet/.test(w)) return 'prophet';
    if (/^sanctif/.test(w)) return 'sanctif';
    if (/^redeem|^redempt/.test(w)) return 'redeem';
    if (/^fornicat/.test(w)) return 'fornicat';
    if (/^adulter/.test(w)) return 'adulter';
    if (/^immoral/.test(w)) return 'immoral';
    if (/^licentious|^lascivious/.test(w)) return w;

    if (w.endsWith('ies') && w.length > 4) w = w.slice(0, -3) + 'y';
    else if (w.endsWith('ied') && w.length > 4) w = w.slice(0, -3) + 'y';
    else if (w.endsWith('sses')) w = w.slice(0, -2);
    else if (w.endsWith('s') && !w.endsWith('ss') && w.length > 3) w = w.slice(0, -1);

    const suffixes = [
      'ation', 'ition', 'ution', 'xion', 'sion', 'tion',
      'ment', 'ness', 'ity', 'ous', 'ful', 'less', 'able', 'ible',
      'ing', 'ed', 'er', 'or', 'ly', 'al', 'es',
    ];
    for (const suf of suffixes) {
      if (w.endsWith(suf) && w.length - suf.length >= 3) {
        w = w.slice(0, -suf.length);
        break;
      }
    }
    // Collapse double trailing consonant (e.g., "sinn" -> "sin", "stopp" -> "stop")
    if (w.length > 3 && w[w.length - 1] === w[w.length - 2] && !/[aeioulsz]/.test(w[w.length - 1])) {
      w = w.slice(0, -1);
    }
    return w;
  }

  function tokenizeQuery(rawQuery) {
    const clean = String(rawQuery || '').toLowerCase().replace(/[^a-z0-9\s'-]/g, ' ');
    const rawTokens = clean.split(/\s+/).filter(Boolean);
    const core = [];
    const seen = new Set();
    for (const t of rawTokens) {
      const w = t.replace(/^['-]+|['-]+$/g, '');
      if (!w || w.length < 2 || STOP_WORDS.has(w)) continue;
      if (!seen.has(w)) {
        seen.add(w);
        core.push(w);
      }
    }
    if (!core.length && rawTokens.length) {
      return rawTokens.slice(0, 3);
    }
    return core;
  }

  function buildSearchPlan(rawQuery) {
    const raw = String(rawQuery || '').trim();
    const coreWords = tokenizeQuery(raw);
    const coreStems = Array.from(new Set(coreWords.map(stem)));
    const expanded = new Map(); // stem/term -> { term, isCore, weight }

    for (const w of coreWords) {
      const st = stem(w);
      expanded.set(w, { term: w, isCore: true, weight: 4 });
      if (st !== w && st.length >= 3) {
        expanded.set(st, { term: st, isCore: true, weight: 3.5 });
      }
      // Direct concept lookup on word or stem
      const synSet = new Set();
      if (CONCEPT_MAP.has(w)) CONCEPT_MAP.get(w).forEach((s) => synSet.add(s));
      for (const [k, v] of CONCEPT_MAP.entries()) {
        if (k === st || stem(k) === st) {
          synSet.add(k);
          v.forEach((s) => synSet.add(s));
        }
      }
      synSet.forEach((s) => {
        if (!expanded.has(s)) {
          expanded.set(s, { term: s, isCore: false, weight: 1.5 });
        }
        const ss = stem(s);
        if (ss !== s && ss.length >= 4 && !s.includes(' ') && !expanded.has(ss)) {
          expanded.set(ss, { term: ss, isCore: false, weight: 1.1 });
        }
      });
    }

    const coreList = [];
    const synList = [];
    const synTermsDisplay = new Set();
    for (const [term, info] of expanded.entries()) {
      if (info.isCore) coreList.push(info);
      else {
        synList.push(info);
        if (!coreWords.includes(term) && term.length >= 4) synTermsDisplay.add(term);
      }
    }

    return {
      raw,
      phrase: raw.toLowerCase(),
      coreWords,
      coreStems,
      coreList,
      synList,
      synDisplay: Array.from(synTermsDisplay).slice(0, 8),
    };
  }

  function scoreText(textLower, plan, titleLower) {
    if (!textLower) return 0;
    let score = 0;

    // Exact phrase boost
    if (plan.phrase.length >= 4 && textLower.includes(plan.phrase)) {
      score += 18;
      if (titleLower && titleLower.includes(plan.phrase)) score += 30;
    }

    // Core concepts matched (distinct core word groups)
    let coreHits = 0;
    for (const cw of plan.coreWords) {
      const st = stem(cw);
      const hitText = textLower.includes(cw) || (st.length >= 3 && textLower.includes(st));
      const hitTitle = titleLower && (titleLower.includes(cw) || (st.length >= 3 && titleLower.includes(st)));
      if (hitTitle) {
        score += 22;
        coreHits++;
      } else if (hitText) {
        score += 7;
        coreHits++;
      }
    }

    // Bonus when ALL core words match together
    if (plan.coreWords.length >= 2 && coreHits === plan.coreWords.length) {
      score += 16;
    }

    // Synonym expansion matches (capped so synonyms complement rather than swamp exact hits)
    let synHits = 0;
    let synTitleHits = 0;
    for (const info of plan.synList) {
      if (titleLower && titleLower.includes(info.term)) {
        synTitleHits++;
        if (synTitleHits <= 3) score += 12;
      } else if (textLower.includes(info.term)) {
        synHits++;
        if (synHits <= 5) score += 2.2;
      }
    }

    // Extra relevance when both a core word and synonym match, or multiple distinct synonyms hit
    if (synTitleHits > 0 && coreHits > 0) score += 10;
    if (coreHits === 0 && synHits === 0 && synTitleHits === 0) return 0;
    return score;
  }

  function highlightText(rawText, plan) {
    const safe = esc(rawText);
    const terms = Array.from(new Set(
      plan.coreWords.concat(plan.synDisplay).filter((t) => t && t.length >= 3)
    )).sort((a, b) => b.length - a.length).slice(0, 12);
    if (!terms.length) return safe;
    const escaped = terms.map((t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'));
    const re = new RegExp('(' + escaped.join('|') + ')', 'gi');
    return safe.replace(re, '<mark>$1</mark>');
  }

  function makeSnippet(plain, plan, maxLen) {
    const limit = maxLen || 220;
    if (!plain || plain.length <= limit) return plain || '';
    const lower = plain.toLowerCase();
    let idx = lower.indexOf(plan.phrase);
    if (idx === -1) {
      for (const w of plan.coreWords) {
        idx = lower.indexOf(w);
        if (idx !== -1) break;
        const st = stem(w);
        if (st.length >= 3) {
          idx = lower.indexOf(st);
          if (idx !== -1) break;
        }
      }
    }
    if (idx === -1) {
      for (const info of plan.synList) {
        idx = lower.indexOf(info.term);
        if (idx !== -1) break;
      }
    }
    if (idx === -1) idx = 0;
    const start = Math.max(0, idx - 60);
    const end = Math.min(plain.length, start + limit);
    return (start > 0 ? '…' : '') + plain.slice(start, end).trim() + (end < plain.length ? '…' : '');
  }

  // ---------------------------------------------------------------------------
  // Pure Data Store / Core Engine (usable in browser AND Node.js unit tests)
  // ---------------------------------------------------------------------------
  function createEngine() {
    const data = {
      bsb: null,
      web: null,
      asv: null,
      strongs: null,
      naves: null,
      torreys: null,
      josephus: null,
    };
    const books = [];
    const bookLookup = new Map();
    const strongsMap = new Map();
    const plainCache = {
      naves: [],
      torreys: [],
      josephus: [],
      strongs: [],
    };

    function buildBooks() {
      books.length = 0;
      bookLookup.clear();
      const base = data.bsb || data.web || data.asv || [];
      for (let i = 0; i < base.length; i++) {
        const b = base[i];
        const bsbB = data.bsb && data.bsb[i];
        const webB = data.web && data.web[i];
        const asvB = data.asv && data.asv[i];
        const chCount = Math.max(
          bsbB ? bsbB.ch.length : 0,
          webB ? webB.ch.length : 0,
          asvB ? asvB.ch.length : 0
        );
        const aliasSet = new Set();
        [bsbB, webB, asvB].forEach((src) => {
          if (!src) return;
          if (src.c) aliasSet.add(src.c.toLowerCase());
          if (src.n) aliasSet.add(src.n.toLowerCase());
          (src.a || []).forEach((a) => aliasSet.add(String(a).toLowerCase()));
        });
        const meta = {
          bookNum: i + 1,
          code: b.c,
          name: b.n,
          chapters: chCount,
          aliases: Array.from(aliasSet),
        };
        books.push(meta);
        bookLookup.set(normBookKey(meta.name), meta);
        bookLookup.set(normBookKey(meta.code), meta);
        meta.aliases.forEach((a) => bookLookup.set(normBookKey(a), meta));
      }
      for (const [alias, targetName] of Object.entries(EXTRA_ALIASES)) {
        const found = bookLookup.get(normBookKey(targetName));
        if (found) bookLookup.set(alias, found);
      }
    }

    function buildStrongsIndex() {
      strongsMap.clear();
      plainCache.strongs = [];
      if (!data.strongs) return;
      for (let i = 0; i < data.strongs.length; i++) {
        const e = data.strongs[i];
        const id = String(e[0] || '').trim().toUpperCase();
        strongsMap.set(id, e);
        plainCache.strongs.push((
          id + ' ' + (e[1] || '') + ' ' + (e[2] || '') + ' ' +
          (e[4] || '') + ' ' + (e[5] || '') + ' ' + (e[6] || '')
        ).toLowerCase());
      }
    }

    function buildRefCaches() {
      if (data.naves && !plainCache.naves.length) {
        plainCache.naves = data.naves.map((t) => ({
          title: String(t[1] || '').toLowerCase(),
          text: stripHtml(t[2]).toLowerCase(),
          plain: stripHtml(t[2]),
        }));
      }
      if (data.torreys && !plainCache.torreys.length) {
        plainCache.torreys = data.torreys.map((t) => ({
          title: String(t[1] || '').toLowerCase(),
          text: stripHtml(t[2]).toLowerCase(),
          plain: stripHtml(t[2]),
        }));
      }
      if (data.josephus && !plainCache.josephus.length) {
        plainCache.josephus = data.josephus.map((t) => ({
          title: (String(t[0] || '') + ' ' + String(t[1] || '')).toLowerCase(),
          text: stripHtml(t[2]).toLowerCase(),
          plain: stripHtml(t[2]),
        }));
      }
    }

    function resolveBook(raw) {
      if (!raw) return null;
      const norm = normBookKey(raw);
      if (bookLookup.has(norm)) return bookLookup.get(norm);
      if (norm.length >= 3) {
        for (const b of books) {
          if (normBookKey(b.name).startsWith(norm)) return b;
        }
      }
      return null;
    }

    function parseVerseRef(rawRef) {
      if (!rawRef) return null;
      const s = String(rawRef).replace(/\+/g, ' ').replace(/%20/g, ' ').trim();
      const m = VERSE_REF_RE.exec(s);
      if (!m) return null;
      const book = resolveBook(m[1]);
      if (!book) return null;
      const ch = parseInt(m[2], 10);
      if (ch < 1 || ch > book.chapters) return null;
      let v = m[3] ? parseInt(m[3], 10) : null;
      let vEnd = m[4] ? parseInt(m[4], 10) : v;
      if (v && vEnd && vEnd < v) {
        const tmp = v; v = vEnd; vEnd = tmp;
      }
      return {
        book,
        bookNum: book.bookNum,
        chapter: ch,
        verse: v,
        verseEnd: vEnd,
        label: v
          ? (vEnd && vEnd !== v ? `${book.name} ${ch}:${v}-${vEnd}` : `${book.name} ${ch}:${v}`)
          : `${book.name} ${ch}`,
      };
    }

    function getStrongs(rawId) {
      const m = STRONGS_ID_RE.exec(String(rawId || ''));
      if (!m) return null;
      const normId = m[1].toUpperCase() + String(parseInt(m[2], 10));
      return strongsMap.get(normId) || null;
    }

    function getChapterParallel(bookNum, chapter) {
      const idx = bookNum - 1;
      const chIdx = chapter - 1;
      const bsbCh = (data.bsb && data.bsb[idx] && data.bsb[idx].ch[chIdx]) || [];
      const webCh = (data.web && data.web[idx] && data.web[idx].ch[chIdx]) || [];
      const asvCh = (data.asv && data.asv[idx] && data.asv[idx].ch[chIdx]) || [];
      const maxV = Math.max(bsbCh.length, webCh.length, asvCh.length);
      const verses = [];
      for (let v = 0; v < maxV; v++) {
        verses.push({
          verse: v + 1,
          bsb: bsbCh[v] != null ? bsbCh[v] : '',
          web: webCh[v] != null ? webCh[v] : '',
          asv: asvCh[v] != null ? cleanAsv(asvCh[v]) : '',
        });
      }
      return verses;
    }

    function getPassageVerses(parsed) {
      const all = getChapterParallel(parsed.bookNum, parsed.chapter);
      if (!parsed.verse) return all.slice(0, 12);
      const start = Math.max(1, parsed.verse);
      const end = parsed.verseEnd ? Math.min(all.length, parsed.verseEnd) : start;
      return all.filter((r) => r.verse >= start && r.verse <= end);
    }

    function searchBibleVersion(verKey, plan, limit) {
      const arr = data[verKey];
      if (!arr) return { total: 0, items: [] };
      const hits = [];
      const isAsv = verKey === 'asv';
      for (let bi = 0; bi < arr.length; bi++) {
        const b = arr[bi];
        const chs = b.ch;
        for (let ci = 0; ci < chs.length; ci++) {
          const vs = chs[ci];
          for (let vi = 0; vi < vs.length; vi++) {
            const rawTxt = vs[vi];
            const lower = rawTxt.toLowerCase();
            const sc = scoreText(lower, plan, '');
            if (sc > 0) {
              hits.push({
                score: sc,
                bookNum: bi + 1,
                bookName: b.n,
                chapter: ci + 1,
                verse: vi + 1,
                text: isAsv ? cleanAsv(rawTxt) : rawTxt,
              });
            }
          }
        }
      }
      hits.sort((a, b) => b.score - a.score || a.bookNum - b.bookNum || a.chapter - b.chapter || a.verse - b.verse);
      return { total: hits.length, items: hits.slice(0, limit || 30) };
    }

    function searchTopics(sourceKey, plan, limit) {
      const arr = data[sourceKey];
      const cache = plainCache[sourceKey];
      if (!arr || !cache.length) return { total: 0, items: [] };
      const hits = [];
      for (let i = 0; i < arr.length; i++) {
        const c = cache[i];
        const sc = scoreText(c.text, plan, c.title);
        if (sc > 0) {
          hits.push({
            score: sc,
            index: i,
            letter: arr[i][0],
            title: arr[i][1],
            plain: c.plain,
          });
        }
      }
      hits.sort((a, b) => b.score - a.score || a.title.localeCompare(b.title));
      return { total: hits.length, items: hits.slice(0, limit || 25) };
    }

    function searchStrongs(plan, limit) {
      if (!data.strongs || !plainCache.strongs.length) return { total: 0, items: [] };
      const hits = [];
      for (let i = 0; i < data.strongs.length; i++) {
        const e = data.strongs[i];
        const titleLower = (String(e[0] || '') + ' ' + String(e[2] || '')).toLowerCase();
        const sc = scoreText(plainCache.strongs[i], plan, titleLower);
        if (sc > 0) {
          hits.push({ score: sc, entry: e });
        }
      }
      hits.sort((a, b) => b.score - a.score);
      return { total: hits.length, items: hits.slice(0, limit || 25) };
    }

    function searchJosephus(plan, limit) {
      if (!data.josephus || !plainCache.josephus.length) return { total: 0, items: [] };
      const hits = [];
      for (let i = 0; i < data.josephus.length; i++) {
        const c = plainCache.josephus[i];
        const sc = scoreText(c.text, plan, c.title);
        if (sc > 0) {
          hits.push({
            score: sc,
            index: i,
            work: data.josephus[i][0],
            title: data.josephus[i][1],
            plain: c.plain,
          });
        }
      }
      hits.sort((a, b) => b.score - a.score);
      return { total: hits.length, items: hits.slice(0, limit || 20) };
    }

    function runSmartSearch(rawQuery) {
      const q = String(rawQuery || '').trim();
      if (!q) return { mode: 'empty' };

      // 1. Strong's ID lookup
      const sEntry = getStrongs(q);
      if (sEntry) {
        return { mode: 'strongs', query: q, entry: sEntry };
      }

      // 2. Direct verse reference lookup
      const ref = parseVerseRef(q);
      if (ref) {
        return {
          mode: 'reference',
          query: q,
          ref,
          verses: getPassageVerses(ref),
        };
      }

      // 3. Concept / thought-aware cross-search across all 7 sources
      buildRefCaches();
      const plan = buildSearchPlan(q);
      const bsb = searchBibleVersion('bsb', plan, 35);
      const web = searchBibleVersion('web', plan, 35);
      const asv = searchBibleVersion('asv', plan, 35);
      const naves = searchTopics('naves', plan, 25);
      const torreys = searchTopics('torreys', plan, 25);
      const strongs = searchStrongs(plan, 25);
      const josephus = searchJosephus(plan, 20);
      return {
        mode: 'concept',
        query: q,
        plan,
        counts: {
          bsb: bsb.total,
          web: web.total,
          asv: asv.total,
          naves: naves.total,
          torreys: torreys.total,
          strongs: strongs.total,
          josephus: josephus.total,
        },
        results: { bsb, web, asv, naves, torreys, strongs, josephus },
      };
    }

    return {
      data,
      books,
      buildBooks,
      buildStrongsIndex,
      buildRefCaches,
      resolveBook,
      parseVerseRef,
      getStrongs,
      getChapterParallel,
      getPassageVerses,
      runSmartSearch,
    };
  }

  // Export core helpers for Node.js verification
  const CoreExport = {
    createEngine,
    stem,
    tokenizeQuery,
    buildSearchPlan,
    cleanAsv,
    stripHtml,
    EXTRA_ALIASES,
    STOP_WORDS,
  };
  if (typeof module !== 'undefined' && module.exports) {
    module.exports = CoreExport;
  }
  global.StudyAppCore = CoreExport;

  // Stop here when running headless in Node.js
  if (typeof window === 'undefined' || typeof document === 'undefined') return;

  // ---------------------------------------------------------------------------
  // Browser Application State & UI
  // ---------------------------------------------------------------------------
  const engine = createEngine();
  const state = {
    loadedCount: 0,
    ready: false,
    tab: 'search',
    searchResult: null,
    searchFilter: 'all',
    reader: {
      bookNum: 43, // John
      chapter: 3,
      hlStart: null,
      hlEnd: null,
      cols: loadColsPref(),
    },
    strongs: { lang: 'all', filter: '', selectedId: null },
    naves: { letter: 'A', filter: '', selectedIdx: null },
    torreys: { letter: 'A', filter: '', selectedIdx: null },
    josephus: { work: '', filter: '', selectedIdx: null },
  };

  function loadColsPref() {
    try {
      const saved = JSON.parse(localStorage.getItem('study_cols') || 'null');
      if (saved && typeof saved === 'object') {
        return {
          bsb: saved.bsb !== false,
          web: saved.web !== false,
          asv: saved.asv !== false,
        };
      }
    } catch (_) {}
    return { bsb: true, web: true, asv: true };
  }
  function saveColsPref() {
    try {
      localStorage.setItem('study_cols', JSON.stringify(state.reader.cols));
    } catch (_) {}
  }

  // DOM refs
  const mainEl = document.getElementById('appMain');
  const searchForm = document.getElementById('searchForm');
  const searchInput = document.getElementById('searchInput');
  const clearSearchBtn = document.getElementById('clearSearchBtn');
  const tabsEl = document.getElementById('mainTabs');
  const loaderBar = document.getElementById('loaderBar');
  const loaderStatus = document.getElementById('loaderStatus');
  const loaderCount = document.getElementById('loaderCount');
  const loaderFill = document.getElementById('loaderFill');
  const offlinePill = document.getElementById('offlinePill');
  const brandHome = document.getElementById('brandHome');
  const strongsModal = document.getElementById('strongsModal');
  const strongsModalBody = document.getElementById('strongsModalBody');
  const strongsModalClose = document.getElementById('strongsModalClose');
  const updateToast = document.getElementById('updateToast');
  const updateRefreshBtn = document.getElementById('updateRefreshBtn');

  function linkStrongsIds(text) {
    return esc(text).replace(STRONGS_INLINE_RE, (m) => {
      return `<a class="sid-link" data-sid="${m}">${m}</a>`;
    });
  }

  function renderStrongsCardHtml(entry) {
    const id = entry[0];
    const langLabel = id.startsWith('H') ? 'Hebrew' : 'Greek';
    return `
      <div class="card">
        <div class="str-head">
          <span class="badge badge-gold">${esc(id)} · ${langLabel}</span>
          <span class="str-lemma">${esc(entry[1] || '')}</span>
          <span class="muted">${esc(entry[2] || '')} ${entry[3] ? '(' + esc(entry[3]) + ')' : ''}</span>
        </div>
        ${entry[4] ? `<div class="str-kv"><b>Derivation:</b> ${linkStrongsIds(entry[4])}</div>` : ''}
        ${entry[5] ? `<div class="str-kv"><b>Strong's Definition:</b> ${linkStrongsIds(entry[5])}</div>` : ''}
        ${entry[6] ? `<div class="str-kv"><b>KJV Renderings:</b> ${esc(entry[6])}</div>` : ''}
      </div>
    `;
  }

  function openStrongsModal(sid) {
    const entry = engine.getStrongs(sid);
    if (!entry) return;
    strongsModalBody.innerHTML = renderStrongsCardHtml(entry);
    strongsModal.classList.remove('hidden');
  }
  function closeStrongsModal() {
    strongsModal.classList.add('hidden');
  }

  function setTab(tabName) {
    state.tab = tabName;
    tabsEl.querySelectorAll('.tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.tab === tabName);
    });
    render();
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  function openInReader(bookNum, chapter, hlStart, hlEnd) {
    state.reader.bookNum = bookNum;
    state.reader.chapter = chapter;
    state.reader.hlStart = hlStart || null;
    state.reader.hlEnd = hlEnd || hlStart || null;
    setTab('reader');
    if (state.reader.hlStart) {
      setTimeout(() => {
        const el = document.getElementById('v-' + state.reader.hlStart);
        if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }, 60);
    }
  }

  function openNavesTopicByName(term) {
    if (!engine.data.naves) return;
    const norm = String(term || '').trim().toLowerCase();
    let idx = engine.data.naves.findIndex((t) => String(t[1]).toLowerCase() === norm);
    if (idx === -1) {
      idx = engine.data.naves.findIndex((t) => String(t[1]).toLowerCase().includes(norm));
    }
    if (idx !== -1) {
      state.naves.letter = String(engine.data.naves[idx][0] || 'A').toUpperCase();
      state.naves.selectedIdx = idx;
      setTab('naves');
    } else {
      searchInput.value = term;
      runSearch(term);
    }
  }

  function runSearch(raw) {
    const q = String(raw || '').trim();
    clearSearchBtn.classList.toggle('hidden', !q);
    if (!state.ready) {
      state.pendingSearch = q;
      return;
    }
    state.searchFilter = 'all';
    state.searchResult = q ? engine.runSmartSearch(q) : null;
    setTab('search');
  }

  // ---------------------------------------------------------------------------
  // Render Views
  // ---------------------------------------------------------------------------
  function render() {
    switch (state.tab) {
      case 'reader': renderReader(); break;
      case 'strongs': renderStrongs(); break;
      case 'naves': renderTopics('naves'); break;
      case 'torreys': renderTopics('torreys'); break;
      case 'josephus': renderJosephus(); break;
      default: renderSearch(); break;
    }
  }

  function renderHome() {
    const samples = ['John 3:16', 'Jer 29:11', 'H430', 'G25', 'the crucifixion of Christ', 'sexual immorality', 'forgiveness'];
    mainEl.innerHTML = `
      <div class="card hero">
        <h1>Offline Bible &amp; Reference Study</h1>
        <p>Three parallel public-domain Bibles paired with Strong's Concordance, Nave's Topical Bible, Torrey's New Topical Textbook, and Josephus. Runs 100% in your browser with zero backend.</p>
        <div class="quick-label">Try a quick lookup</div>
        <div class="chip-row">
          ${samples.map((s) => `<button type="button" class="chip" data-quick="${esc(s)}">${esc(s)}</button>`).join('')}
        </div>
      </div>

      <div class="quick-grid">
        <button type="button" class="tile" data-goto="reader">
          <span class="badge badge-gold">66 Books · Parallel</span>
          <div class="tile-title">BSB | WEB | ASV Reader</div>
          <p class="tile-desc">Read side by side or stacked on phone, toggling any translation individually.</p>
        </button>
        <button type="button" class="tile" data-goto="strongs">
          <span class="badge badge-gold">14,197 Entries</span>
          <div class="tile-title">Strong's Concordance</div>
          <p class="tile-desc">Hebrew (H) and Greek (G) lemmas, transliterations, derivations, and KJV renderings.</p>
        </button>
        <button type="button" class="tile" data-goto="naves">
          <span class="badge badge-gold">5,322 Topics</span>
          <div class="tile-title">Nave's Topical Bible</div>
          <p class="tile-desc">Exhaustive subject index with clickable verse references and cross-references.</p>
        </button>
        <button type="button" class="tile" data-goto="torreys">
          <span class="badge badge-gold">623 Topics</span>
          <div class="tile-title">Torrey's Topical Textbook</div>
          <p class="tile-desc">Concise doctrinal outlines linking directly into the parallel chapter reader.</p>
        </button>
        <button type="button" class="tile" data-goto="josephus">
          <span class="badge badge-gold">372 Sections</span>
          <div class="tile-title">Works of Flavius Josephus</div>
          <p class="tile-desc">Complete historical background: Antiquities, Wars of the Jews, Life, and Apion.</p>
        </button>
      </div>
    `;
  }

  function renderSearch() {
    const res = state.searchResult;
    if (!res || res.mode === 'empty') {
      renderHome();
      return;
    }

    if (res.mode === 'strongs') {
      mainEl.innerHTML = `
        <div class="search-meta-banner">Direct Strong's lexicon lookup for <strong>${esc(res.query)}</strong></div>
        ${renderStrongsCardHtml(res.entry)}
      `;
      return;
    }

    if (res.mode === 'reference') {
      const ref = res.ref;
      const vs = res.verses || [];
      const activeCols = ['bsb', 'web', 'asv'];
      mainEl.innerHTML = `
        <div class="card">
          <div class="controls-bar" style="justify-content:space-between;margin-bottom:8px;">
            <div>
              <span class="badge badge-gold">Parallel Passage</span>
              <strong style="margin-left:8px;font-size:18px;color:var(--gold-ink);">${esc(ref.label)}</strong>
            </div>
            <button type="button" class="btn btn-gold btn-sm" data-open-ch="${ref.bookNum}:${ref.chapter}:${ref.verse || ''}:${ref.verseEnd || ''}">
              Open Full Chapter
            </button>
          </div>
          <div class="parallel-header cols-3">
            <div>BSB</div><div>WEB</div><div>ASV (1901)</div>
          </div>
          ${vs.map((v) => `
            <div class="verse-row cols-3 hl">
              ${activeCols.map((c) => `
                <div class="v-cell">
                  <span class="v-tag">${c.toUpperCase()}</span>
                  <span class="v-num">${v.verse}</span>${esc(v[c])}
                </div>
              `).join('')}
            </div>
          `).join('')}
        </div>
      `;
      return;
    }

    // Concept / thought-aware cross-search results
    const c = res.counts;
    const totalAll = c.bsb + c.web + c.asv + c.naves + c.torreys + c.strongs + c.josephus;
    const synNote = res.plan.synDisplay.length
      ? ` · expanded with <em>${esc(res.plan.synDisplay.join(', '))}</em>`
      : '';
    const f = state.searchFilter;

    const filterChips = [
      { key: 'all', label: 'All', count: totalAll },
      { key: 'naves', label: "Nave's", count: c.naves },
      { key: 'torreys', label: "Torrey's", count: c.torreys },
      { key: 'bsb', label: 'BSB', count: c.bsb },
      { key: 'web', label: 'WEB', count: c.web },
      { key: 'asv', label: 'ASV', count: c.asv },
      { key: 'strongs', label: "Strong's", count: c.strongs },
      { key: 'josephus', label: 'Josephus', count: c.josephus },
    ];

    let html = `
      <div class="search-meta-banner">
        <strong>${totalAll.toLocaleString()}</strong> matches for <strong>${esc(res.query)}</strong>
        (core terms: ${esc(res.plan.coreWords.join(', '))}${synNote})
      </div>
      <div class="chip-row" style="margin-bottom:12px;">
        ${filterChips.map((ch) => `
          <button type="button" class="chip ${f === ch.key ? 'active' : ''}" data-sfilter="${ch.key}">
            ${ch.label} <span class="chip-count">${ch.count}</span>
          </button>
        `).join('')}
      </div>
    `;

    if (totalAll === 0) {
      html += `<div class="card muted">No matches found. Try broader terms or a direct reference like <code>John 3:16</code>.</div>`;
      mainEl.innerHTML = html;
      return;
    }

    const showSec = (k) => f === 'all' || f === k;
    const cap = (n) => (f === 'all' ? Math.min(n, 8) : n);

    if (showSec('naves') && res.results.naves.items.length) {
      const items = res.results.naves.items.slice(0, cap(25));
      html += `<div class="section-heading"><span>Nave's Topical Bible</span><span>${c.naves} total</span></div>`;
      html += items.map((it) => `
        <button type="button" class="result-item" data-open-naves="${it.index}">
          <div class="result-top">
            <span class="result-ref">${highlightText(it.title, res.plan)}</span>
            <span class="badge badge-muted">Nave's</span>
          </div>
          <div class="result-txt">${highlightText(makeSnippet(it.plain, res.plan, 210), res.plan)}</div>
        </button>
      `).join('');
    }

    if (showSec('torreys') && res.results.torreys.items.length) {
      const items = res.results.torreys.items.slice(0, cap(25));
      html += `<div class="section-heading"><span>Torrey's Topical Textbook</span><span>${c.torreys} total</span></div>`;
      html += items.map((it) => `
        <button type="button" class="result-item" data-open-torreys="${it.index}">
          <div class="result-top">
            <span class="result-ref">${highlightText(it.title, res.plan)}</span>
            <span class="badge badge-muted">Torrey's</span>
          </div>
          <div class="result-txt">${highlightText(makeSnippet(it.plain, res.plan, 210), res.plan)}</div>
        </button>
      `).join('');
    }

    ['bsb', 'web', 'asv'].forEach((vk) => {
      if (showSec(vk) && res.results[vk].items.length) {
        const items = res.results[vk].items.slice(0, cap(35));
        const label = vk === 'bsb' ? 'BSB Bible' : vk === 'web' ? 'WEB Bible' : 'ASV Bible (1901)';
        html += `<div class="section-heading"><span>${label}</span><span>${c[vk]} total</span></div>`;
        html += items.map((it) => `
          <button type="button" class="result-item" data-open-ch="${it.bookNum}:${it.chapter}:${it.verse}:${it.verse}">
            <div class="result-top">
              <span class="result-ref">${esc(it.bookName)} ${it.chapter}:${it.verse}</span>
              <span class="badge">${vk.toUpperCase()}</span>
            </div>
            <div class="result-txt">${highlightText(it.text, res.plan)}</div>
          </button>
        `).join('');
      }
    });

    if (showSec('strongs') && res.results.strongs.items.length) {
      const items = res.results.strongs.items.slice(0, cap(25));
      html += `<div class="section-heading"><span>Strong's Concordance</span><span>${c.strongs} total</span></div>`;
      html += items.map((it) => {
        const e = it.entry;
        return `
          <button type="button" class="result-item" data-sid="${esc(e[0])}">
            <div class="result-top">
              <span class="result-ref">${esc(e[0])} · ${esc(e[1] || '')} (${esc(e[2] || '')})</span>
              <span class="badge badge-muted">Strong's</span>
            </div>
            <div class="result-txt">${highlightText(makeSnippet((e[5] || '') + (e[6] ? ' — KJV: ' + e[6] : ''), res.plan, 210), res.plan)}</div>
          </button>
        `;
      }).join('');
    }

    if (showSec('josephus') && res.results.josephus.items.length) {
      const items = res.results.josephus.items.slice(0, cap(20));
      html += `<div class="section-heading"><span>Works of Flavius Josephus</span><span>${c.josephus} total</span></div>`;
      html += items.map((it) => `
        <button type="button" class="result-item" data-open-josephus="${it.index}">
          <div class="result-top">
            <span class="result-ref">${highlightText(it.title, res.plan)}</span>
            <span class="badge badge-muted">${esc(it.work)}</span>
          </div>
          <div class="result-txt">${highlightText(makeSnippet(it.plain, res.plan, 210), res.plan)}</div>
        </button>
      `).join('');
    }

    mainEl.innerHTML = html;
  }

  function renderReader() {
    if (!state.ready || !engine.books.length) {
      mainEl.innerHTML = `<div class="card muted">Loading Bible data…</div>`;
      return;
    }
    const r = state.reader;
    const book = engine.books[r.bookNum - 1] || engine.books[0];
    const ch = Math.max(1, Math.min(r.chapter, book.chapters));
    r.bookNum = book.bookNum;
    r.chapter = ch;

    const activeCols = ['bsb', 'web', 'asv'].filter((k) => r.cols[k]);
    if (!activeCols.length) {
      r.cols.bsb = true;
      activeCols.push('bsb');
    }
    const colCls = 'cols-' + activeCols.length;
    const verses = engine.getChapterParallel(book.bookNum, ch);

    const hasPrev = !(book.bookNum === 1 && ch === 1);
    const hasNext = !(book.bookNum === engine.books.length && ch === book.chapters);

    const bookOpts = engine.books.map((b) =>
      `<option value="${b.bookNum}" ${b.bookNum === book.bookNum ? 'selected' : ''}>${esc(b.name)}</option>`
    ).join('');
    const chOpts = Array.from({ length: book.chapters }, (_, i) => i + 1).map((n) =>
      `<option value="${n}" ${n === ch ? 'selected' : ''}>Chapter ${n}</option>`
    ).join('');

    mainEl.innerHTML = `
      <div class="card">
        <div class="controls-bar">
          <select id="bookSel" class="ctrl" aria-label="Book">${bookOpts}</select>
          <select id="chSel" class="ctrl" aria-label="Chapter">${chOpts}</select>
          <button type="button" class="btn btn-sm" id="prevChBtn" ${hasPrev ? '' : 'disabled'}>&larr; Prev</button>
          <button type="button" class="btn btn-sm" id="nextChBtn" ${hasNext ? '' : 'disabled'}>Next &rarr;</button>
          <div class="chip-row" style="margin-left:auto;">
            ${['bsb', 'web', 'asv'].map((k) => `
              <button type="button" class="chip ${r.cols[k] ? 'active' : ''}" data-toggle-col="${k}">
                ${k.toUpperCase()}
              </button>
            `).join('')}
          </div>
        </div>

        <div class="parallel-header ${colCls}">
          ${activeCols.map((k) => `<div>${k === 'asv' ? 'ASV (1901)' : k.toUpperCase()}</div>`).join('')}
        </div>

        <div>
          ${verses.map((v) => {
            const isHl = r.hlStart && v.verse >= r.hlStart && v.verse <= (r.hlEnd || r.hlStart);
            return `
              <div class="verse-row ${colCls} ${isHl ? 'hl' : ''}" id="v-${v.verse}">
                ${activeCols.map((k) => `
                  <div class="v-cell">
                    <span class="v-tag">${k.toUpperCase()}</span>
                    <span class="v-num">${v.verse}</span>${esc(v[k])}
                  </div>
                `).join('')}
              </div>
            `;
          }).join('')}
        </div>

        <div class="chapter-nav">
          <button type="button" class="btn" id="prevChBtn2" ${hasPrev ? '' : 'disabled'}>&larr; Previous Chapter</button>
          <span class="meta">${esc(book.name)} ${ch}</span>
          <button type="button" class="btn" id="nextChBtn2" ${hasNext ? '' : 'disabled'}>Next Chapter &rarr;</button>
        </div>
      </div>
    `;

    const bookSel = document.getElementById('bookSel');
    const chSel = document.getElementById('chSel');
    const goPrev = () => stepChapter(-1);
    const goNext = () => stepChapter(1);
    bookSel.addEventListener('change', () => {
      openInReader(parseInt(bookSel.value, 10), 1, null, null);
    });
    chSel.addEventListener('change', () => {
      openInReader(book.bookNum, parseInt(chSel.value, 10), null, null);
    });
    document.getElementById('prevChBtn').addEventListener('click', goPrev);
    document.getElementById('nextChBtn').addEventListener('click', goNext);
    document.getElementById('prevChBtn2').addEventListener('click', goPrev);
    document.getElementById('nextChBtn2').addEventListener('click', goNext);
  }

  function stepChapter(delta) {
    const idx = state.reader.bookNum - 1;
    const book = engine.books[idx];
    if (!book) return;
    let nextCh = state.reader.chapter + delta;
    if (nextCh >= 1 && nextCh <= book.chapters) {
      openInReader(book.bookNum, nextCh, null, null);
    } else if (delta < 0 && idx > 0) {
      const prev = engine.books[idx - 1];
      openInReader(prev.bookNum, prev.chapters, null, null);
    } else if (delta > 0 && idx + 1 < engine.books.length) {
      const next = engine.books[idx + 1];
      openInReader(next.bookNum, 1, null, null);
    }
  }

  function renderStrongs() {
    if (!engine.data.strongs) {
      mainEl.innerHTML = `<div class="card muted">Loading Strong's Concordance…</div>`;
      return;
    }
    const s = state.strongs;
    if (s.selectedId) {
      const entry = engine.getStrongs(s.selectedId);
      if (entry) {
        mainEl.innerHTML = `
          <div style="margin-bottom:10px;">
            <button type="button" class="btn btn-sm" id="strBackBtn">&larr; Back to list</button>
          </div>
          ${renderStrongsCardHtml(entry)}
        `;
        document.getElementById('strBackBtn').addEventListener('click', () => {
          s.selectedId = null;
          renderStrongs();
        });
        return;
      }
    }

    const q = s.filter.trim().toLowerCase();
    const list = engine.data.strongs.filter((e) => {
      if (s.lang === 'H' && !e[0].startsWith('H')) return false;
      if (s.lang === 'G' && !e[0].startsWith('G')) return false;
      if (!q) return true;
      return (
        e[0].toLowerCase().includes(q) ||
        (e[2] || '').toLowerCase().includes(q) ||
        (e[5] || '').toLowerCase().includes(q) ||
        (e[6] || '').toLowerCase().includes(q)
      );
    });
    const shown = list.slice(0, 60);

    mainEl.innerHTML = `
      <div class="card">
        <div class="controls-bar">
          <div class="chip-row">
            <button type="button" class="chip ${s.lang === 'all' ? 'active' : ''}" data-slang="all">All (14,197)</button>
            <button type="button" class="chip ${s.lang === 'H' ? 'active' : ''}" data-slang="H">Hebrew (H)</button>
            <button type="button" class="chip ${s.lang === 'G' ? 'active' : ''}" data-slang="G">Greek (G)</button>
          </div>
          <input id="strFilter" class="search-input" style="max-width:340px;min-height:38px;padding:7px 10px;" type="search" placeholder="Filter ID, word, or definition..." value="${esc(s.filter)}">
        </div>
        <div class="meta">Showing ${shown.length} of ${list.length.toLocaleString()} entries</div>
      </div>
      ${shown.map((e) => `
        <button type="button" class="result-item" data-str-select="${esc(e[0])}">
          <div class="result-top">
            <span class="result-ref">${esc(e[0])} · ${esc(e[1] || '')} (${esc(e[2] || '')})</span>
            <span class="badge badge-muted">${e[0].startsWith('H') ? 'Hebrew' : 'Greek'}</span>
          </div>
          <div class="result-txt">${esc((e[5] || '').slice(0, 180))}${(e[5] || '').length > 180 ? '…' : ''}</div>
        </button>
      `).join('')}
    `;

    const fi = document.getElementById('strFilter');
    fi.addEventListener('input', () => {
      s.filter = fi.value;
      clearTimeout(fi._t);
      fi._t = setTimeout(() => {
        const pos = fi.selectionStart;
        renderStrongs();
        const nf = document.getElementById('strFilter');
        if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (_) {} }
      }, 180);
    });
  }

  function renderTopics(sourceKey) {
    const arr = engine.data[sourceKey];
    if (!arr) {
      mainEl.innerHTML = `<div class="card muted">Loading ${sourceKey === 'naves' ? "Nave's" : "Torrey's"} data…</div>`;
      return;
    }
    const st = state[sourceKey];
    const titleLabel = sourceKey === 'naves' ? "Nave's Topical Bible" : "Torrey's New Topical Textbook";

    if (st.selectedIdx != null && arr[st.selectedIdx]) {
      const item = arr[st.selectedIdx];
      mainEl.innerHTML = `
        <div style="margin-bottom:10px;">
          <button type="button" class="btn btn-sm" id="topicBackBtn">&larr; Back to ${esc(titleLabel)}</button>
        </div>
        <div class="card">
          <div class="controls-bar" style="justify-content:space-between;">
            <h2 style="margin:0;color:var(--gold-ink);font-size:20px;">${esc(item[1])}</h2>
            <span class="badge badge-gold">${esc(titleLabel)}</span>
          </div>
          <div class="entry-body">${item[2]}</div>
        </div>
      `;
      document.getElementById('topicBackBtn').addEventListener('click', () => {
        st.selectedIdx = null;
        renderTopics(sourceKey);
      });
      return;
    }

    const letters = Array.from(new Set(arr.map((t) => String(t[0] || '').toUpperCase()).filter(Boolean))).sort();
    const q = st.filter.trim().toLowerCase();
    const matches = [];
    for (let i = 0; i < arr.length; i++) {
      const L = String(arr[i][0] || '').toUpperCase();
      const T = String(arr[i][1] || '');
      if (!q && st.letter && L !== st.letter) continue;
      if (q && !T.toLowerCase().includes(q)) continue;
      matches.push({ idx: i, letter: L, title: T });
    }
    const shown = matches.slice(0, 120);

    mainEl.innerHTML = `
      <div class="card">
        <div class="controls-bar" style="justify-content:space-between;">
          <strong style="color:var(--gold-ink);">${esc(titleLabel)}</strong>
          <input id="topicFilter" class="search-input" style="max-width:280px;min-height:38px;padding:7px 10px;" type="search" placeholder="Filter topic titles..." value="${esc(st.filter)}">
        </div>
        <div class="alpha-bar">
          ${letters.map((L) => `
            <button type="button" class="alpha-btn ${!q && st.letter === L ? 'active' : ''}" data-tletter="${L}" data-tsrc="${sourceKey}">${L}</button>
          `).join('')}
        </div>
        <div class="meta">Showing ${shown.length} of ${matches.length} topics</div>
      </div>
      ${shown.map((m) => `
        <button type="button" class="result-item" data-topic-open="${sourceKey}:${m.idx}">
          <div class="result-ref">${esc(m.title)}</div>
        </button>
      `).join('')}
    `;

    const fi = document.getElementById('topicFilter');
    fi.addEventListener('input', () => {
      st.filter = fi.value;
      clearTimeout(fi._t);
      fi._t = setTimeout(() => {
        const pos = fi.selectionStart;
        renderTopics(sourceKey);
        const nf = document.getElementById('topicFilter');
        if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (_) {} }
      }, 160);
    });
  }

  function renderJosephus() {
    const arr = engine.data.josephus;
    if (!arr) {
      mainEl.innerHTML = `<div class="card muted">Loading Works of Josephus…</div>`;
      return;
    }
    const st = state.josephus;
    if (st.selectedIdx != null && arr[st.selectedIdx]) {
      const item = arr[st.selectedIdx];
      const hasPrev = st.selectedIdx > 0;
      const hasNext = st.selectedIdx + 1 < arr.length;
      mainEl.innerHTML = `
        <div class="controls-bar" style="justify-content:space-between;">
          <button type="button" class="btn btn-sm" id="josBackBtn">&larr; Back to Index</button>
          <div style="display:flex;gap:6px;">
            <button type="button" class="btn btn-sm" id="josPrevBtn" ${hasPrev ? '' : 'disabled'}>&larr; Prev</button>
            <button type="button" class="btn btn-sm" id="josNextBtn" ${hasNext ? '' : 'disabled'}>Next &rarr;</button>
          </div>
        </div>
        <div class="card">
          <div class="meta" style="margin-bottom:4px;">${esc(item[0])}</div>
          <div class="entry-body">${item[2]}</div>
        </div>
      `;
      document.getElementById('josBackBtn').addEventListener('click', () => {
        st.selectedIdx = null;
        renderJosephus();
      });
      document.getElementById('josPrevBtn').addEventListener('click', () => {
        if (hasPrev) { st.selectedIdx--; renderJosephus(); window.scrollTo(0, 0); }
      });
      document.getElementById('josNextBtn').addEventListener('click', () => {
        if (hasNext) { st.selectedIdx++; renderJosephus(); window.scrollTo(0, 0); }
      });
      return;
    }

    const works = Array.from(new Set(arr.map((j) => j[0])));
    if (!st.work) st.work = works[0] || '';
    const q = st.filter.trim().toLowerCase();
    const list = [];
    for (let i = 0; i < arr.length; i++) {
      if (!q && st.work && arr[i][0] !== st.work) continue;
      if (q && !(arr[i][1] + ' ' + arr[i][0]).toLowerCase().includes(q)) continue;
      list.push({ idx: i, work: arr[i][0], title: arr[i][1] });
    }

    mainEl.innerHTML = `
      <div class="card">
        <div class="controls-bar">
          <select id="josWorkSel" class="ctrl" aria-label="Work">
            ${works.map((w) => `<option value="${esc(w)}" ${w === st.work ? 'selected' : ''}>${esc(w)}</option>`).join('')}
          </select>
          <input id="josFilter" class="search-input" style="max-width:260px;min-height:38px;padding:7px 10px;" type="search" placeholder="Filter chapters..." value="${esc(st.filter)}">
        </div>
        <div class="meta">${list.length} sections</div>
      </div>
      ${list.slice(0, 120).map((it) => `
        <button type="button" class="result-item" data-jos-open="${it.idx}">
          <div class="result-ref">${esc(it.title)}</div>
          <div class="meta">${esc(it.work)}</div>
        </button>
      `).join('')}
    `;

    document.getElementById('josWorkSel').addEventListener('change', (e) => {
      st.work = e.target.value;
      st.filter = '';
      renderJosephus();
    });
    const fi = document.getElementById('josFilter');
    fi.addEventListener('input', () => {
      st.filter = fi.value;
      clearTimeout(fi._t);
      fi._t = setTimeout(() => {
        const pos = fi.selectionStart;
        renderJosephus();
        const nf = document.getElementById('josFilter');
        if (nf) { nf.focus(); try { nf.setSelectionRange(pos, pos); } catch (_) {} }
      }, 160);
    });
  }

  // ---------------------------------------------------------------------------
  // Event Delegation & Modals
  // ---------------------------------------------------------------------------
  brandHome.addEventListener('click', () => {
    state.searchResult = null;
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    setTab('search');
  });

  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    runSearch(searchInput.value);
  });
  searchInput.addEventListener('input', () => {
    clearSearchBtn.classList.toggle('hidden', !searchInput.value);
  });
  clearSearchBtn.addEventListener('click', () => {
    searchInput.value = '';
    clearSearchBtn.classList.add('hidden');
    state.searchResult = null;
    setTab('search');
    searchInput.focus();
  });

  tabsEl.addEventListener('click', (e) => {
    const btn = e.target.closest('.tab');
    if (btn && btn.dataset.tab) setTab(btn.dataset.tab);
  });

  strongsModalClose.addEventListener('click', closeStrongsModal);
  strongsModal.addEventListener('click', (e) => {
    if (e.target === strongsModal) closeStrongsModal();
  });
  strongsModalBody.addEventListener('click', (e) => {
    const sidEl = e.target.closest('[data-sid]');
    if (sidEl) {
      e.preventDefault();
      openStrongsModal(sidEl.dataset.sid);
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !strongsModal.classList.contains('hidden')) {
      closeStrongsModal();
    }
  });

  mainEl.addEventListener('click', (e) => {
    // Intercept Nave's / Torrey's embedded scripture reference links
    const link = e.target.closest('a');
    if (link) {
      const sid = link.dataset.sid;
      if (sid) {
        e.preventDefault();
        openStrongsModal(sid);
        return;
      }
      const href = link.getAttribute('href') || '';
      if (href.includes('ASV_Bible_Searchable.html') || link.classList.contains('sref')) {
        e.preventDefault();
        let refStr = link.dataset.ref || '';
        if (!refStr && href.includes('?q=')) {
          refStr = decodeURIComponent(href.split('?q=')[1].replace(/\+/g, ' '));
        }
        if (!refStr) refStr = link.textContent.trim();
        const parsed = engine.parseVerseRef(refStr);
        if (parsed) {
          openInReader(parsed.bookNum, parsed.chapter, parsed.verse, parsed.verseEnd);
        } else {
          searchInput.value = refStr;
          runSearch(refStr);
        }
        return;
      }
      if (href.includes('bible.') && href.includes('term=')) {
        e.preventDefault();
        const term = decodeURIComponent(href.split('term=')[1].replace(/\+/g, ' '));
        openNavesTopicByName(term);
        return;
      }
    }

    const qBtn = e.target.closest('[data-quick]');
    if (qBtn) {
      searchInput.value = qBtn.dataset.quick;
      runSearch(qBtn.dataset.quick);
      return;
    }
    const gotoBtn = e.target.closest('[data-goto]');
    if (gotoBtn) {
      setTab(gotoBtn.dataset.goto);
      return;
    }
    const sFilter = e.target.closest('[data-sfilter]');
    if (sFilter) {
      state.searchFilter = sFilter.dataset.sfilter;
      renderSearch();
      return;
    }
    const openCh = e.target.closest('[data-open-ch]');
    if (openCh) {
      const parts = openCh.dataset.openCh.split(':');
      openInReader(
        parseInt(parts[0], 10),
        parseInt(parts[1], 10),
        parts[2] ? parseInt(parts[2], 10) : null,
        parts[3] ? parseInt(parts[3], 10) : null
      );
      return;
    }
    const tCol = e.target.closest('[data-toggle-col]');
    if (tCol) {
      const k = tCol.dataset.toggleCol;
      const enabledCount = ['bsb', 'web', 'asv'].filter((x) => state.reader.cols[x]).length;
      if (state.reader.cols[k] && enabledCount <= 1) return; // keep at least 1 column visible
      state.reader.cols[k] = !state.reader.cols[k];
      saveColsPref();
      renderReader();
      return;
    }
    const sidBtn = e.target.closest('[data-sid]');
    if (sidBtn) {
      openStrongsModal(sidBtn.dataset.sid);
      return;
    }
    const sLang = e.target.closest('[data-slang]');
    if (sLang) {
      state.strongs.lang = sLang.dataset.slang;
      renderStrongs();
      return;
    }
    const sSel = e.target.closest('[data-str-select]');
    if (sSel) {
      state.strongs.selectedId = sSel.dataset.strSelect;
      renderStrongs();
      window.scrollTo(0, 0);
      return;
    }
    const tLet = e.target.closest('[data-tletter]');
    if (tLet) {
      const src = tLet.dataset.tsrc;
      state[src].letter = tLet.dataset.tletter;
      state[src].filter = '';
      renderTopics(src);
      return;
    }
    const tOpen = e.target.closest('[data-topic-open]');
    if (tOpen) {
      const [src, idx] = tOpen.dataset.topicOpen.split(':');
      state[src].selectedIdx = parseInt(idx, 10);
      renderTopics(src);
      window.scrollTo(0, 0);
      return;
    }
    const oNaves = e.target.closest('[data-open-naves]');
    if (oNaves) {
      state.naves.selectedIdx = parseInt(oNaves.dataset.openNaves, 10);
      setTab('naves');
      return;
    }
    const oTor = e.target.closest('[data-open-torreys]');
    if (oTor) {
      state.torreys.selectedIdx = parseInt(oTor.dataset.openTorreys, 10);
      setTab('torreys');
      return;
    }
    const oJos = e.target.closest('[data-open-josephus], [data-jos-open]');
    if (oJos) {
      const idx = parseInt(oJos.dataset.openJosephus || oJos.dataset.josOpen, 10);
      state.josephus.selectedIdx = idx;
      setTab('josephus');
      return;
    }
  });

  // ---------------------------------------------------------------------------
  // Lazy Data Loader (non-blocking shell render + progress bar)
  // ---------------------------------------------------------------------------
  function loadScript(src) {
    return new Promise((resolve, reject) => {
      const el = document.createElement('script');
      el.src = src;
      el.async = true;
      el.onload = () => resolve();
      el.onerror = () => reject(new Error('Failed to load ' + src));
      document.head.appendChild(el);
    });
  }

  async function loadAllData() {
    let done = 0;
    const total = DATA_FILES.length;
    const updateProgress = (label) => {
      const pct = Math.round((done / total) * 100);
      loaderFill.style.width = pct + '%';
      loaderCount.textContent = `${done} / ${total}`;
      loaderStatus.textContent = label;
    };

    updateProgress('Loading offline library…');
    for (const item of DATA_FILES) {
      updateProgress(`Loading ${item.label}…`);
      try {
        await loadScript(item.src);
        engine.data[item.key] = window[item.global] || null;
      } catch (err) {
        console.warn('[Loader]', err);
      }
      done++;
      updateProgress(done < total ? `Loaded ${item.label}` : 'Indexing library…');
    }

    engine.buildBooks();
    engine.buildStrongsIndex();
    state.ready = true;
    loaderBar.classList.add('hidden');

    // Build plain-text search caches shortly after shell becomes interactive
    setTimeout(() => engine.buildRefCaches(), 80);

    if (state.pendingSearch) {
      const pq = state.pendingSearch;
      state.pendingSearch = null;
      runSearch(pq);
    } else if (state.tab !== 'search') {
      render();
    }
  }

  // ---------------------------------------------------------------------------
  // Install UX Banner (Android/Desktop prompt + iOS Safari tip)
  // ---------------------------------------------------------------------------
  function setupInstallBanner() {
    const banner = document.getElementById('installBanner');
    const textEl = document.getElementById('installText');
    const installBtn = document.getElementById('installBtn');
    const dismissBtn = document.getElementById('installDismissBtn');

    const isStandalone =
      (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
      window.navigator.standalone === true;
    if (isStandalone) return;
    try {
      if (localStorage.getItem('study_install_dismissed') === '1') return;
    } catch (_) {}

    let deferredPrompt = null;
    dismissBtn.addEventListener('click', () => {
      banner.classList.add('hidden');
      try { localStorage.setItem('study_install_dismissed', '1'); } catch (_) {}
    });

    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredPrompt = e;
      textEl.textContent = 'Install Bible & Reference Study for instant offline access.';
      installBtn.classList.remove('hidden');
      banner.classList.remove('hidden');
    });

    installBtn.addEventListener('click', async () => {
      if (!deferredPrompt) return;
      deferredPrompt.prompt();
      try { await deferredPrompt.userChoice; } catch (_) {}
      deferredPrompt = null;
      banner.classList.add('hidden');
    });

    window.addEventListener('appinstalled', () => {
      banner.classList.add('hidden');
    });

    // iOS Safari tip (detect iPhone/iPad & non-Safari in-app browsers)
    const ua = navigator.userAgent || '';
    const isIOS = /iPad|iPhone|iPod/.test(ua) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    const isSafari = /Safari/.test(ua) && !/CriOS|FxiOS|OPiOS|EdgiOS|FBAN|FBAV|Instagram/.test(ua);
    if (isIOS && !isStandalone) {
      if (isSafari) {
        textEl.textContent = 'Save offline on iPhone: tap Share → Add to Home Screen.';
      } else {
        textEl.textContent = 'Open in Safari, then tap Share → Add to Home Screen to save offline.';
      }
      installBtn.classList.add('hidden');
      banner.classList.remove('hidden');
    }
  }

  // ---------------------------------------------------------------------------
  // Service Worker Registration & In-Place Update Flow
  // ---------------------------------------------------------------------------
  function setupServiceWorker() {
    if (!('serviceWorker' in navigator)) return;

    // Request persistent storage gracefully when supported
    if (navigator.storage && typeof navigator.storage.persist === 'function') {
      navigator.storage.persist().catch(() => {});
    }

    let waitingWorker = null;
    let refreshing = false;

    const showUpdateToast = (worker) => {
      waitingWorker = worker;
      updateToast.classList.remove('hidden');
    };

    updateRefreshBtn.addEventListener('click', () => {
      updateToast.classList.add('hidden');
      if (waitingWorker) {
        waitingWorker.postMessage({ type: 'SKIP_WAITING' });
      } else {
        window.location.reload();
      }
    });

    navigator.serviceWorker.addEventListener('controllerchange', () => {
      if (refreshing) return;
      refreshing = true;
      window.location.reload();
    });

    navigator.serviceWorker.addEventListener('message', (event) => {
      const msg = event.data || {};
      if (msg.type === 'OFFLINE_READY') {
        offlinePill.classList.remove('hidden');
      }
    });

    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js', { scope: './' })
        .then((reg) => {
          if (reg.waiting && navigator.serviceWorker.controller) {
            showUpdateToast(reg.waiting);
          }
          reg.addEventListener('updatefound', () => {
            const newWorker = reg.installing;
            if (!newWorker) return;
            newWorker.addEventListener('statechange', () => {
              if (newWorker.state === 'installed' && navigator.serviceWorker.controller) {
                showUpdateToast(newWorker);
              }
            });
          });
          if (navigator.serviceWorker.controller) {
            navigator.serviceWorker.controller.postMessage({ type: 'CHECK_CACHE_STATUS' });
          }
        })
        .catch((err) => console.warn('[SW] Registration failed:', err));
    });
  }

  // Boot
  renderHome();
  setupInstallBanner();
  setupServiceWorker();
  loadAllData();
})(typeof globalThis !== 'undefined' ? globalThis : window);
