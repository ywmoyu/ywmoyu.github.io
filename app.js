/* 学习地图 · 站内阅读 / 笔记 / 进度 / 时长统计
   纯静态实现：数据保存在 localStorage，无后端、无构建步骤。 */
(function () {
  'use strict';

  /* ---------------------------------------------------------------
   * 1. 课程数据：四个阶段按 张量 → 注意力 → 大模型 → 智能体 递进
   * ------------------------------------------------------------- */
  const CURRICULUM = [
    {
      id: 'pytorch',
      stage: 1,
      name: 'pyTroch',
      kicker: 'TENSORS & TRAINING',
      icon: 'i-pytorch',
      tone: 'pytorch',
      tagline: '张量与训练循环',
      goal: '让模型先跑起来：张量、自动求导、训练循环，一个都不跳过。',
      why: '后面所有架构都建立在这套张量运算与梯度机制上；没有这一步，注意力机制只是一组公式。',
      done: '能在本地装好环境，跑通一次线性回归，并看懂 loss 为什么下降。',
      lessons: [
        {
          id: 'd2l',
          title: '动手学深度学习',
          subtitle: '安装与环境 · 预备知识 · 线性网络 · MLP · CNN · RNN · 注意力',
          level: '基础',
          minutes: 240,
          url: 'https://zh-v2.d2l.ai/chapter_installation/index.html',
          embeddable: true,
          chapters: [
            { id: 'install', title: '安装与环境', url: 'https://zh-v2.d2l.ai/chapter_installation/index.html' },
            { id: 'preliminaries', title: '预备知识：张量与自动求导', url: 'https://zh-v2.d2l.ai/chapter_preliminaries/index.html' },
            { id: 'linear', title: '线性神经网络', url: 'https://zh-v2.d2l.ai/chapter_linear-networks/index.html' },
            { id: 'mlp', title: '多层感知机', url: 'https://zh-v2.d2l.ai/chapter_multilayer-perceptrons/index.html' },
            { id: 'compute', title: '深度学习计算', url: 'https://zh-v2.d2l.ai/chapter_deep-learning-computation/index.html' },
            { id: 'cnn', title: '卷积神经网络', url: 'https://zh-v2.d2l.ai/chapter_convolutional-neural-networks/index.html' },
            { id: 'rnn', title: '循环神经网络', url: 'https://zh-v2.d2l.ai/chapter_recurrent-modern/index.html' },
            { id: 'attention', title: '注意力机制', url: 'https://zh-v2.d2l.ai/chapter_attention-mechanisms/index.html' }
          ]
        }
      ]
    },
    {
      id: 'transformer',
      stage: 2,
      name: 'Transformer',
      kicker: 'ATTENTION ARCHITECTURE',
      icon: 'i-transformer',
      tone: 'transformer',
      tagline: '注意力与模型架构',
      goal: '看清注意力机制如何取代循环结构，以及并行化到底从哪里来。',
      why: 'LLM 的每一层都是 Transformer；读不懂注意力，就只能在提示词层面打转。',
      done: '能说清 Q/K/V、多头注意力与位置编码各自解决什么问题。',
      lessons: [
        {
          id: 'transformer-metax',
          title: 'Transformer on Metax',
          subtitle: '架构与实现 · 在国产算力上跑通注意力',
          level: '进阶',
          minutes: 90,
          url: 'https://gitlink.org.cn/ccf-ai-infra/Transformer-on-Metax',
          embeddable: false,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://gitlink.org.cn/ccf-ai-infra/Transformer-on-Metax' }
          ]
        }
      ],
      crossRef: { lessonId: 'd2l', chapterId: 'attention', label: '注意力机制还没读懂？先看《动手学深度学习》第 10 章' }
    },
    {
      id: 'llm',
      stage: 3,
      name: 'LLM',
      kicker: 'LARGE LANGUAGE MODEL',
      icon: 'i-llm',
      tone: 'llm',
      tagline: '大模型基础与实践',
      goal: '从调用现成模型，到亲手训练一个小模型，看清整条链路。',
      why: 'Agent 的能力上限由模型决定；理解训练与推理，才知道它会在哪里出错。',
      done: '能跑通一次微调或小模型训练，并解释 token、上下文与采样参数。',
      lessons: [
        {
          id: 'ms-cookbook',
          title: 'ModelScope Cookbook',
          subtitle: '模型上手实践 · 推理与微调示例',
          level: '初级',
          minutes: 60,
          url: 'https://modelscope.cn/active/ms-cookbook',
          embeddable: false,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://modelscope.cn/active/ms-cookbook' }
          ]
        },
        {
          id: 'minimind',
          title: 'MiniMind',
          subtitle: '从零训练一个 26M 参数的小模型',
          level: '中级',
          minutes: 180,
          url: 'https://github.com/jingyaogong/minimind',
          embeddable: false,
          chapters: [
            { id: 'home', title: '项目首页', url: 'https://github.com/jingyaogong/minimind' }
          ]
        }
      ]
    },
    {
      id: 'agent',
      stage: 4,
      name: 'Agent',
      kicker: 'AGENTS & TOOLING',
      icon: 'i-agent',
      tone: 'agent',
      tagline: '智能体与工具调用',
      goal: '把模型变成能规划、能调用工具、能交付结果的智能体。',
      why: '前面三步给了你原料，这一步把它们组装成真正能干活的系统。',
      done: '能独立搭起一个带工具调用与记忆的 Agent，并知道工程上会踩哪些坑。',
      lessons: [
        {
          id: 'hello-agents',
          title: 'Hello Agents',
          subtitle: 'Datawhale 入门教程 · 从零理解智能体',
          level: '初始',
          minutes: 90,
          url: 'https://hello-agents.datawhale.cc/#/',
          embeddable: true,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://hello-agents.datawhale.cc/#/' }
          ]
        },
        {
          id: 'how-agentic',
          title: 'How Agentic',
          subtitle: '智能体实践 · 从 Demo 到项目',
          level: '中级',
          minutes: 120,
          url: 'https://datawhalechina.github.io/how-agentic/zh/#project',
          embeddable: true,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://datawhalechina.github.io/how-agentic/zh/#project' }
          ]
        },
        {
          id: 'shareai',
          title: 'ShareAI 学习站',
          subtitle: '课程与实战 · 动手搭 Agent',
          level: '中级',
          minutes: 120,
          url: 'https://learn.shareai.run/zh/',
          embeddable: true,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://learn.shareai.run/zh/' }
          ]
        },
        {
          id: 'ai-agent-book',
          title: 'AI Agent Book',
          subtitle: '深入原理 · 规划、记忆与工具',
          level: '进阶',
          minutes: 180,
          url: 'https://bojieli.github.io/ai-agent-book/astro/',
          embeddable: true,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://bojieli.github.io/ai-agent-book/astro/' }
          ]
        },
        {
          id: 'ai-agent-handbook',
          title: 'AI Agent Handbook',
          subtitle: '工程与设计 · 生产环境中的智能体',
          level: '架构',
          minutes: 150,
          url: 'https://aliyun.github.io/ai-agent-handbook/',
          embeddable: true,
          chapters: [
            { id: 'home', title: '教程首页', url: 'https://aliyun.github.io/ai-agent-handbook/' }
          ]
        },
        {
          id: 'pi-agent',
          title: 'pi agent 实战',
          subtitle: '视频 + 文字教程 · 完整项目拆解',
          level: '视频',
          minutes: 90,
          url: 'https://coderperseus.github.io/pi-agent-course/',
          embeddable: true,
          chapters: [
            { id: 'home', title: '课程首页', url: 'https://coderperseus.github.io/pi-agent-course/' }
          ]
        },
        {
          id: 'deepseek-harness',
          title: 'DeepSeek Harness',
          subtitle: '把 Agent 用进文档、表格与代码 · 可组合插件',
          level: '工程',
          minutes: 60,
          url: 'https://www.deepseek.com/harness/',
          embeddable: true,
          chapters: [
            { id: 'home', title: 'Harness 首页', url: 'https://www.deepseek.com/harness/' }
          ]
        }
      ]
    }
  ];

  const stageById = {};
  const lessonById = {};
  CURRICULUM.forEach(function (stage) {
    stageById[stage.id] = stage;
    stage.lessons.forEach(function (lesson) {
      lesson.stageId = stage.id;
      lessonById[lesson.id] = lesson;
    });
  });
  const TOTAL_LESSONS = Object.keys(lessonById).length;

  /* ---------------------------------------------------------------
   * 2. 工具函数
   * ------------------------------------------------------------- */
  const $ = function (sel, root) { return (root || document).querySelector(sel); };
  const $$ = function (sel, root) { return Array.prototype.slice.call((root || document).querySelectorAll(sel)); };
  const pad2 = function (n) { return String(n).padStart(2, '0'); };

  function esc(value) {
    return String(value).replace(/[&<>"']/g, function (ch) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch];
    });
  }

  function dayKey(date) {
    const d = date ? new Date(date) : new Date();
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function fmtSpan(ms) {
    const sec = Math.round((ms || 0) / 1000);
    if (sec < 60) return sec > 0 ? sec + ' 秒' : '0 分钟';
    const min = Math.floor(sec / 60);
    if (min < 60) return min + ' 分钟';
    const hour = Math.floor(min / 60);
    const rest = min % 60;
    return hour + ' 小时' + (rest ? ' ' + rest + ' 分' : '');
  }

  function fmtClock(ms) {
    const total = Math.floor((ms || 0) / 1000);
    const h = Math.floor(total / 3600);
    const m = Math.floor((total % 3600) / 60);
    const s = total % 60;
    return (h ? h + ':' + pad2(m) : pad2(m)) + ':' + pad2(s);
  }

  function fmtDate(ts) {
    if (!ts) return '—';
    const d = new Date(ts);
    const now = new Date();
    const hm = pad2(d.getHours()) + ':' + pad2(d.getMinutes());
    if (dayKey(d) === dayKey(now)) return '今天 ' + hm;
    const yesterday = new Date(now);
    yesterday.setDate(yesterday.getDate() - 1);
    if (dayKey(d) === dayKey(yesterday)) return '昨天 ' + hm;
    if (d.getFullYear() === now.getFullYear()) return pad2(d.getMonth() + 1) + '-' + pad2(d.getDate()) + ' ' + hm;
    return d.getFullYear() + '-' + pad2(d.getMonth() + 1) + '-' + pad2(d.getDate());
  }

  function lastNDays(n) {
    const keys = [];
    for (let i = n - 1; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      keys.push(dayKey(d));
    }
    return keys;
  }

  function hostOf(url) {
    try { return new URL(url).hostname.replace(/^www\./, ''); } catch (err) { return url; }
  }

  /* ---------------------------------------------------------------
   * 3. 本地存储
   * ------------------------------------------------------------- */
  const STORE_KEY = 'ywmoyu-atlas-v1';

  function blankState() {
    return { version: 1, lessons: {}, notes: [], history: [], days: {}, created: Date.now() };
  }

  function loadState() {
    const base = blankState();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (!raw) return base;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return base;
      return {
        version: 1,
        created: parsed.created || Date.now(),
        lessons: parsed.lessons && typeof parsed.lessons === 'object' ? parsed.lessons : {},
        notes: Array.isArray(parsed.notes) ? parsed.notes : [],
        history: Array.isArray(parsed.history) ? parsed.history : [],
        days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {}
      };
    } catch (err) {
      return base;
    }
  }

  let state = loadState();
  let saveTimer = null;

  function save(immediate) {
    if (saveTimer) clearTimeout(saveTimer);
    const write = function () {
      try {
        localStorage.setItem(STORE_KEY, JSON.stringify(state));
      } catch (err) {
        toast('保存失败：浏览器存储空间可能已满');
      }
    };
    if (immediate) write();
    else saveTimer = setTimeout(write, 400);
  }

  function newLessonState() {
    return { visited: [], ms: 0, opens: 0, lastReadAt: 0, lastChapterId: null, done: false };
  }

  function rawLessonState(id) {
    return state.lessons[id] || newLessonState();
  }

  function lessonState(id) {
    if (!state.lessons[id]) state.lessons[id] = newLessonState();
    const st = state.lessons[id];
    if (!Array.isArray(st.visited)) st.visited = [];
    if (typeof st.ms !== 'number') st.ms = 0;
    return st;
  }

  /* ---------------------------------------------------------------
   * 4. 进度计算
   * ------------------------------------------------------------- */
  function progress(id) {
    const lesson = lessonById[id];
    if (!lesson) return { percent: 0, visitedCount: 0, total: 0, done: false, started: false, ms: 0, lastChapterId: null };
    const st = rawLessonState(id);
    const total = lesson.chapters.length;
    const visited = (st.visited || []).filter(function (cid) {
      return lesson.chapters.some(function (c) { return c.id === cid; });
    });
    let percent = total ? Math.round(visited.length / total * 100) : 0;
    if (percent >= 100 && !st.done) percent = 99;
    if (st.done) percent = 100;
    return {
      percent: percent,
      visitedCount: visited.length,
      total: total,
      done: !!st.done,
      started: !!st.lastReadAt,
      ms: st.ms || 0,
      lastChapterId: st.lastChapterId || null
    };
  }

  function stageStats(stage) {
    const items = stage.lessons.map(function (lesson) { return progress(lesson.id); });
    const percent = items.length
      ? Math.round(items.reduce(function (a, b) { return a + b.percent; }, 0) / items.length)
      : 0;
    const done = items.filter(function (item) { return item.done; }).length;
    return { percent: percent, done: done, total: items.length };
  }

  function totals() {
    let ms = 0;
    let done = 0;
    let started = 0;
    Object.keys(state.lessons).forEach(function (id) {
      if (!lessonById[id]) return;
      const st = state.lessons[id];
      ms += st.ms || 0;
      if (progress(id).done) done++;
      if (st.lastReadAt) started++;
    });
    return {
      ms: ms,
      done: done,
      started: started,
      today: state.days[dayKey()] || 0,
      week: lastNDays(7).reduce(function (a, k) { return a + (state.days[k] || 0); }, 0),
      streak: computeStreak(),
      notes: state.notes.length
    };
  }

  function computeStreak() {
    let streak = 0;
    const d = new Date();
    if (!(state.days[dayKey(d)] > 0)) d.setDate(d.getDate() - 1);
    let guard = 0;
    while (state.days[dayKey(d)] > 0 && guard < 400) {
      streak++;
      d.setDate(d.getDate() - 1);
      guard++;
    }
    return streak;
  }

  function lastRead() {
    let best = null;
    Object.keys(state.lessons).forEach(function (id) {
      const lesson = lessonById[id];
      if (!lesson) return;
      const st = state.lessons[id];
      if (!st.lastReadAt) return;
      if (!best || st.lastReadAt > best.at) {
        best = { id: id, chapterId: st.lastChapterId, at: st.lastReadAt };
      }
    });
    return best;
  }

  function resumeList(limit) {
    const rows = [];
    Object.keys(state.lessons).forEach(function (id) {
      const lesson = lessonById[id];
      const st = state.lessons[id];
      if (!lesson || !st.lastReadAt) return;
      rows.push({ lesson: lesson, at: st.lastReadAt, done: progress(id).done });
    });
    rows.sort(function (a, b) {
      if (a.done !== b.done) return a.done ? 1 : -1;
      return b.at - a.at;
    });
    return rows.slice(0, limit).map(function (row) { return row.lesson; });
  }

  function firstLesson() {
    return CURRICULUM[0].lessons[0];
  }

  /* ---------------------------------------------------------------
   * 5. 渲染：学习路径
   * ------------------------------------------------------------- */
  function barTemplate(percent, className) {
    return '<span class="' + (className || 'bar') + '"><i style="width:' + percent + '%"></i></span>';
  }

  function stepTemplate(lesson, index) {
    const p = progress(lesson.id);
    const stateLabel = p.done ? '已完成' : (p.started ? p.percent + '%' : '未开始');
    const chapterAttr = p.lastChapterId ? ' data-chapter="' + p.lastChapterId + '"' : '';
    return '' +
      '<li class="step">' +
        '<span class="step-num">' + pad2(index + 1) + '</span>' +
        '<a class="step-main" href="' + lesson.url + '" data-read="' + lesson.id + '"' + chapterAttr + '>' +
          '<span class="step-title">' + esc(lesson.title) + '</span>' +
          '<span class="step-sub">' + esc(lesson.subtitle) + '</span>' +
          barTemplate(p.percent, 'step-bar') +
        '</a>' +
        '<span class="step-meta">' +
          '<span class="step-level">' + esc(lesson.level) + '</span>' +
          '<span class="step-time">约 ' + lesson.minutes + ' 分钟</span>' +
          '<span class="step-state' + (p.done ? ' is-done' : '') + '">' + stateLabel + '</span>' +
        '</span>' +
        '<a class="step-ext" href="' + lesson.url + '" target="_blank" rel="noopener noreferrer" aria-label="' + esc(lesson.title) + ' 原站（新标签页）">' +
          '<svg class="icon icon-sm" aria-hidden="true"><use href="#i-external"/></svg>' +
        '</a>' +
      '</li>';
  }

  function stageTemplate(stage, index) {
    const stat = stageStats(stage);
    const steps = stage.lessons.map(stepTemplate).join('');
    const nextStage = CURRICULUM[index + 1];
    const target = stage.lessons.filter(function (lesson) { return !progress(lesson.id).done; })[0] || stage.lessons[0];
    const p = progress(target.id);
    const label = p.done ? '重读这一阶段' : (p.started ? '继续这一阶段' : '开始这一阶段');
    const chapterAttr = p.lastChapterId ? ' data-chapter="' + p.lastChapterId + '"' : '';
    const cross = stage.crossRef && lessonById[stage.crossRef.lessonId]
      ? '<p class="stage-cross"><a href="' + lessonById[stage.crossRef.lessonId].url + '" data-read="' + stage.crossRef.lessonId + '" data-chapter="' + stage.crossRef.chapterId + '">' +
          esc(stage.crossRef.label) + ' <svg class="icon icon-sm" aria-hidden="true"><use href="#i-arrow-right"/></svg></a></p>'
      : '';
    return '' +
      '<li class="path-stage domain-' + stage.tone + '" id="stage-' + stage.id + '">' +
        '<div class="stage-marker" aria-hidden="true"><span class="stage-num">' + pad2(stage.stage) + '</span></div>' +
        '<div class="stage-card">' +
          '<div class="stage-head">' +
            '<span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#' + stage.icon + '"/></svg></span>' +
            '<div class="stage-id">' +
              '<p class="stage-kicker">STAGE ' + pad2(stage.stage) + ' · ' + stage.kicker + '</p>' +
              '<h3>' + esc(stage.name) + '</h3>' +
              '<p class="stage-sub">' + esc(stage.tagline) + '</p>' +
            '</div>' +
            '<div class="stage-progress">' +
              '<b>' + stat.percent + '%</b>' +
              '<span>' + stat.done + '/' + stat.total + ' 已完成</span>' +
              barTemplate(stat.percent, 'bar bar-tone') +
            '</div>' +
          '</div>' +
          '<dl class="stage-brief">' +
            '<div><dt>这一阶段做什么</dt><dd>' + esc(stage.goal) + '</dd></div>' +
            '<div><dt>为什么现在读</dt><dd>' + esc(stage.why) + '</dd></div>' +
            '<div><dt>完成标准</dt><dd>' + esc(stage.done) + '</dd></div>' +
          '</dl>' +
          '<ol class="stage-steps">' + steps + '</ol>' +
          cross +
          '<div class="stage-foot">' +
            '<p class="stage-next">' + (nextStage ? '下一阶段 · ' + esc(nextStage.name) : '路径终点 · 之后可以回到任意阶段重读') + '</p>' +
            '<a class="button button-primary button-sm" href="' + target.url + '" data-read="' + target.id + '"' + chapterAttr + '>' +
              label + ' <svg class="icon icon-sm" aria-hidden="true"><use href="#i-arrow-right"/></svg>' +
            '</a>' +
          '</div>' +
        '</div>' +
      '</li>';
  }

  function renderPath() {
    const rail = $('#path-rail');
    if (!rail) return;
    rail.innerHTML = CURRICULUM.map(stageTemplate).join('');
  }

  /* ---------------------------------------------------------------
   * 6. 渲染：教程索引
   * ------------------------------------------------------------- */
  function lessonRowTemplate(lesson) {
    const p = progress(lesson.id);
    const chapterAttr = p.lastChapterId ? ' data-chapter="' + p.lastChapterId + '"' : '';
    const stateLabel = p.done ? '已完成' : (p.started ? p.percent + '%' : '未开始');
    return '' +
      '<a class="lesson" href="' + lesson.url + '" data-read="' + lesson.id + '"' + chapterAttr + '>' +
        '<span class="lesson-level">' + esc(lesson.level) + '</span>' +
        '<span class="lesson-main"><b>' + esc(lesson.title) + '</b><small>' + esc(lesson.subtitle) + '</small></span>' +
        '<span class="lesson-progress">' + barTemplate(p.percent) + '<small>' + stateLabel + '</small></span>' +
        '<svg class="icon icon-sm lesson-arrow" aria-hidden="true"><use href="#i-arrow-right"/></svg>' +
      '</a>';
  }

  function renderIndex() {
    const root = $('#index');
    if (!root) return;
    root.innerHTML = CURRICULUM.map(function (stage) {
      const stat = stageStats(stage);
      return '' +
        '<section class="index-group domain-' + stage.tone + '" id="index-' + stage.id + '">' +
          '<div class="group-aside">' +
            '<span class="icon-tile"><svg class="icon" aria-hidden="true"><use href="#' + stage.icon + '"/></svg></span>' +
            '<p class="group-kicker">' + stage.kicker + '</p>' +
            '<h3>' + esc(stage.name) + '</h3>' +
            '<p class="group-desc">' + esc(stage.tagline) + '</p>' +
            '<span class="group-count">' + stage.lessons.length + ' 份教程 · ' + stat.percent + '%</span>' +
          '</div>' +
          '<div class="lesson-list">' + stage.lessons.map(lessonRowTemplate).join('') + '</div>' +
        '</section>';
    }).join('');
  }

  /* ---------------------------------------------------------------
   * 7. 渲染：我的阅读
   * ------------------------------------------------------------- */
  function statTile(value, label, hint) {
    return '<div class="stat"><b>' + esc(value) + '</b><span>' + esc(label) + '</span>' +
      (hint ? '<small>' + esc(hint) + '</small>' : '') + '</div>';
  }

  function emptyState(title, text, actionLabel, lessonId, chapterId) {
    return '<div class="empty-state">' +
      '<span class="empty-icon"><svg class="icon" aria-hidden="true"><use href="#i-book"/></svg></span>' +
      '<h4>' + esc(title) + '</h4>' +
      '<p>' + esc(text) + '</p>' +
      (actionLabel
        ? '<button class="button button-ghost button-sm" type="button" data-read="' + lessonId + '"' + (chapterId ? ' data-chapter="' + chapterId + '"' : '') + '>' + esc(actionLabel) + '</button>'
        : '') +
      '</div>';
  }

  function resumeCard(lesson) {
    const p = progress(lesson.id);
    const chapter = lesson.chapters.filter(function (c) { return c.id === p.lastChapterId; })[0] || lesson.chapters[0];
    return '<a class="resume-card domain-' + lesson.stageId + '" href="' + chapter.url + '" data-read="' + lesson.id + '" data-chapter="' + chapter.id + '">' +
      '<span class="resume-kicker">' + esc(stageById[lesson.stageId].name) + ' · ' + esc(lesson.level) + '</span>' +
      '<b>' + esc(lesson.title) + '</b>' +
      '<span class="resume-chapter">' + esc(chapter.title) + '</span>' +
      barTemplate(p.percent) +
      '<span class="resume-meta">' + (p.done ? '已完成' : p.percent + '%') + ' · 累计 ' + fmtSpan(p.ms) + '</span>' +
    '</a>';
  }

  function chartTemplate() {
    const keys = lastNDays(7);
    const values = keys.map(function (k) { return state.days[k] || 0; });
    const max = Math.max.apply(null, values.concat([60 * 1000]));
    const hasData = values.some(function (v) { return v > 0; });
    const cols = keys.map(function (key, i) {
      const d = new Date(key + 'T00:00:00');
      const label = ['日', '一', '二', '三', '四', '五', '六'][d.getDay()];
      const ms = values[i];
      const pct = ms ? Math.max(Math.round(ms / max * 100), 4) : 0;
      return '<div class="chart-col" title="' + key + ' · ' + fmtSpan(ms) + '">' +
        '<span class="chart-value">' + (ms ? Math.round(ms / 60000) : '') + '</span>' +
        '<span class="chart-track"><i class="chart-bar' + (ms ? ' is-on' : '') + '" style="height:' + pct + '%"></i></span>' +
        '<span class="chart-label">' + label + '</span>' +
      '</div>';
    }).join('');
    return '<div class="chart-wrap">' +
      '<div class="chart">' + cols + '</div>' +
      '<p class="chart-caption">' + (hasData ? '单位：分钟 · 仅统计阅读器打开且页面可见的时间' : '今天还没有阅读记录，打开任意教程即开始计时') + '</p>' +
    '</div>';
  }

  function distributionTemplate() {
    const rows = CURRICULUM.map(function (stage) {
      const ms = stage.lessons.reduce(function (a, lesson) { return a + progress(lesson.id).ms; }, 0);
      return { stage: stage, ms: ms };
    });
    const max = Math.max.apply(null, rows.map(function (r) { return r.ms; }).concat([1]));
    return '<ul class="dist">' + rows.map(function (row) {
      return '<li class="dist-row domain-' + row.stage.tone + '">' +
        '<span class="dist-name">' + esc(row.stage.name) + '</span>' +
        '<span class="dist-track"><i style="width:' + (row.ms ? Math.max(Math.round(row.ms / max * 100), 3) : 0) + '%"></i></span>' +
        '<span class="dist-value">' + (row.ms ? fmtSpan(row.ms) : '—') + '</span>' +
      '</li>';
    }).join('') + '</ul>';
  }

  function noteItem(note, opts) {
    opts = opts || {};
    const lesson = lessonById[note.lessonId];
    if (!lesson) return '';
    const chapter = lesson.chapters.filter(function (c) { return c.id === note.chapterId; })[0];
    const label = chapter ? chapter.title : '教程首页';
    const created = note.createdAt || Date.now();
    return '<li class="note">' +
      '<div class="note-head">' +
        '<span class="note-chip">' + (opts.showLesson ? esc(lesson.title) + ' · ' : '') + esc(label) + '</span>' +
        '<time datetime="' + new Date(created).toISOString() + '">' + fmtDate(created) + '</time>' +
      '</div>' +
      '<p class="note-body">' + esc(note.text) + '</p>' +
      '<div class="note-foot">' +
        '<button class="link-btn" type="button" data-action="jump-note" data-lesson="' + note.lessonId + '" data-chapter="' + (note.chapterId || '') + '">回到这一章</button>' +
        '<button class="link-btn link-danger" type="button" data-action="delete-note" data-note="' + note.id + '">删除</button>' +
      '</div>' +
    '</li>';
  }

  function overviewTemplate() {
    const t = totals();
    const resume = resumeList(3);
    return '' +
      '<div class="stat-grid">' +
        statTile(fmtSpan(t.ms), '累计阅读', '全部阶段') +
        statTile(fmtSpan(t.today), '今日阅读', '零点重置') +
        statTile(t.streak ? t.streak + ' 天' : '—', '连续阅读', t.streak ? '保持住' : '今天开始') +
        statTile(t.done + ' / ' + TOTAL_LESSONS, '已完成教程', t.started + ' 份有记录') +
      '</div>' +
      '<div class="library-block">' +
        '<div class="block-head"><h3>继续阅读</h3><span>' + t.notes + ' 条笔记</span></div>' +
        (resume.length
          ? '<div class="resume-grid">' + resume.map(resumeCard).join('') + '</div>'
          : emptyState('还没有阅读记录', '从学习路径的第一阶段开始，进度与时长会自动记录。', '开始第一阶段', firstLesson().id)) +
      '</div>' +
      '<div class="library-block">' +
        '<div class="block-head"><h3>最近 7 天</h3><span>本周 ' + fmtSpan(t.week) + '</span></div>' +
        chartTemplate() +
      '</div>' +
      '<div class="library-block">' +
        '<div class="block-head"><h3>阶段时长分布</h3><span>按累计阅读时间</span></div>' +
        distributionTemplate() +
      '</div>';
  }

  function notesPanelTemplate() {
    if (!state.notes.length) {
      return emptyState('还没有笔记', '在阅读器里点「笔记」，随手记下想法、疑问或摘录。', '去阅读', firstLesson().id);
    }
    const sorted = state.notes.slice().sort(function (a, b) { return b.createdAt - a.createdAt; });
    return '<ul class="note-list note-list-page">' + sorted.map(function (note) {
      return noteItem(note, { showLesson: true });
    }).join('') + '</ul>';
  }

  function historyPanelTemplate() {
    if (!state.history.length) {
      return emptyState('还没有访问记录', '每次在站内打开教程章节，都会记录在这里。', '打开第一个教程', firstLesson().id);
    }
    const rows = state.history.slice().reverse().slice(0, 60).map(function (entry) {
      const lesson = lessonById[entry.lessonId];
      if (!lesson) return '';
      const chapter = lesson.chapters.filter(function (c) { return c.id === entry.chapterId; })[0];
      const p = progress(entry.lessonId);
      return '<li class="log-row">' +
        '<span class="log-main"><b>' + esc(lesson.title) + '</b><small>' + esc(chapter ? chapter.title : '教程首页') + '</small></span>' +
        '<span class="log-meta">' + fmtDate(entry.at) + '</span>' +
        '<span class="log-time">累计 ' + fmtSpan(p.ms) + '</span>' +
        '<button class="link-btn" type="button" data-action="jump-note" data-lesson="' + entry.lessonId + '" data-chapter="' + (entry.chapterId || '') + '">再读</button>' +
      '</li>';
    }).join('');
    return '<div class="block-head"><h3>最近访问</h3><span>' + state.history.length + ' 条</span></div>' +
      '<ul class="log">' + rows + '</ul>';
  }

  function dataPanelTemplate() {
    const bytes = new Blob([JSON.stringify(state)]).size;
    return '' +
      '<div class="data-grid">' +
        '<div class="data-card">' +
          '<h3>导出备份</h3>' +
          '<p>把进度、笔记与阅读时长导出为 JSON，换设备时导入即可接着读。</p>' +
          '<button class="button button-ghost button-sm" type="button" data-action="export">' +
            '<svg class="icon icon-sm" aria-hidden="true"><use href="#i-download"/></svg>导出 JSON</button>' +
        '</div>' +
        '<div class="data-card">' +
          '<h3>导入备份</h3>' +
          '<p>导入会覆盖这台设备上的全部阅读数据，请先确认已备份。</p>' +
          '<button class="button button-ghost button-sm" type="button" data-action="import">' +
            '<svg class="icon icon-sm" aria-hidden="true"><use href="#i-upload"/></svg>选择文件</button>' +
          '<input type="file" id="import-file" accept="application/json,.json" hidden>' +
        '</div>' +
        '<div class="data-card">' +
          '<h3>存储占用</h3>' +
          '<p>' + state.notes.length + ' 条笔记 · ' + Object.keys(state.lessons).length + ' 份教程有记录 · 约 ' + (bytes / 1024).toFixed(1) + ' KB</p>' +
          '<button class="button button-ghost button-sm" type="button" data-action="clear-history">' +
            '<svg class="icon icon-sm" aria-hidden="true"><use href="#i-trash"/></svg>清空访问记录</button>' +
        '</div>' +
        '<div class="data-card data-danger">' +
          '<h3>清空全部数据</h3>' +
          '<p>删除本设备上的所有进度、笔记与阅读时长，不可恢复。</p>' +
          '<button class="button button-danger button-sm" type="button" data-action="reset">清空全部数据</button>' +
        '</div>' +
      '</div>';
  }

  function renderLibrary() {
    const panels = {
      overview: overviewTemplate,
      notes: notesPanelTemplate,
      history: historyPanelTemplate,
      data: dataPanelTemplate
    };
    Object.keys(panels).forEach(function (name) {
      const el = $('#panel-' + name);
      if (el) el.innerHTML = panels[name]();
    });
    const count = $('#notes-count');
    if (count) count.textContent = state.notes.length;
  }

  function renderHeroMeta() {
    const t = totals();
    const timeEl = $('#hero-time');
    if (timeEl) timeEl.textContent = '累计阅读 ' + fmtSpan(t.ms);
    const label = $('#hero-resume-label');
    const last = lastRead();
    if (label) {
      if (last && lessonById[last.id]) {
        const title = lessonById[last.id].title;
        label.textContent = '继续 · ' + (title.length > 12 ? title.slice(0, 12) + '…' : title);
      } else {
        label.textContent = '继续上次阅读';
      }
    }
  }

  function refreshViews() {
    renderPath();
    renderIndex();
    renderLibrary();
    renderHeroMeta();
  }

  function renderAll() {
    refreshViews();
    if (readerOpen) {
      renderToc();
      renderNoteList();
      updateReaderProgress();
    }
  }

  /* ---------------------------------------------------------------
   * 8. 阅读器
   * ------------------------------------------------------------- */
  let readerOpen = false;
  let readerEntryPushed = false;
  let current = { lessonId: null, chapterId: null };
  let lastFocus = null;
  let frameTimer = null;

  function parseReadHash() {
    const match = location.hash.match(/^#\/read\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/i);
    if (!match) return null;
    const lesson = lessonById[match[1]];
    if (!lesson) return null;
    const chapterId = match[2] && lesson.chapters.some(function (c) { return c.id === match[2]; }) ? match[2] : null;
    return { lessonId: match[1], chapterId: chapterId };
  }

  function openReader(lessonId, chapterId, opts) {
    opts = opts || {};
    const lesson = lessonById[lessonId];
    if (!lesson) return;
    const stage = stageById[lesson.stageId];
    const st = lessonState(lessonId);
    const preferred = chapterId && lesson.chapters.some(function (c) { return c.id === chapterId; })
      ? chapterId
      : (st.lastChapterId && lesson.chapters.some(function (c) { return c.id === st.lastChapterId; }) ? st.lastChapterId : lesson.chapters[0].id);
    const chapter = lesson.chapters.filter(function (c) { return c.id === preferred; })[0];
    const wasOpen = readerOpen;

    if (!readerOpen) {
      lastFocus = document.activeElement;
      readerOpen = true;
      const reader = $('#reader');
      reader.hidden = false;
      reader.setAttribute('aria-hidden', 'false');
      document.body.classList.add('reader-open');
      ['#main', '.site-header', '.site-footer'].forEach(function (sel) {
        const el = $(sel);
        if (el) el.inert = true;
      });
      reader.classList.toggle('is-notes-open', window.innerWidth >= 1181);
      reader.classList.remove('is-toc-open');
      updateSheetBackdrop();
      startTracking(lessonId);
      const firstFocus = $('.reader-back');
      if (firstFocus) firstFocus.focus({ preventScroll: true });
    } else if (track.lessonId !== lessonId) {
      startTracking(lessonId);
    }

    current = { lessonId: lessonId, chapterId: chapter.id };
    st.opens = (st.opens || 0) + 1;
    st.lastReadAt = Date.now();

    $('#reader-title').textContent = lesson.title;
    $('#reader-crumb').textContent = 'STAGE ' + pad2(stage.stage) + ' · ' + stage.name + ' · ' + lesson.level;
    document.title = lesson.title + ' · 学习地图';

    if (!wasOpen) {
      history.pushState({ reader: true }, '', '#/read/' + lessonId + '/' + chapter.id);
      readerEntryPushed = true;
    }

    setChapter(chapter, { skipHistory: false });
    updateReaderProgress();
    updateNoteTarget();
    syncPanelButtons();
  }

  function closeReader(opts) {
    opts = opts || {};
    if (!readerOpen) return;
    flushTracking();
    readerOpen = false;
    current = { lessonId: null, chapterId: null };
    const reader = $('#reader');
    reader.hidden = true;
    reader.setAttribute('aria-hidden', 'true');
    reader.classList.remove('is-toc-open', 'is-notes-open');
    document.body.classList.remove('reader-open');
    ['#main', '.site-header', '.site-footer'].forEach(function (sel) {
      const el = $(sel);
      if (el) el.inert = false;
    });
    const frame = $('#reader-frame');
    frame.src = 'about:blank';
    frame.hidden = false;
    $('#frame-loading').hidden = true;
    $('#frame-blocked').hidden = true;
    $('#reader-notice').hidden = true;
    if (frameTimer) { clearTimeout(frameTimer); frameTimer = null; }
    updateSheetBackdrop();
    document.title = 'ywmoyu · 学习地图';
    renderAll();
    if (lastFocus && typeof lastFocus.focus === 'function') {
      try { lastFocus.focus({ preventScroll: true }); } catch (err) { /* noop */ }
    }
    if (opts.nav !== false) {
      if (readerEntryPushed) {
        readerEntryPushed = false;
        history.back();
        setTimeout(function () {
          if (!readerOpen && location.hash.indexOf('#/read/') === 0) {
            history.replaceState(null, '', '#path');
          }
        }, 220);
      } else {
        history.replaceState(null, '', '#path');
      }
    }
  }

  function setChapter(chapter, opts) {
    opts = opts || {};
    const lesson = lessonById[current.lessonId];
    if (!lesson || !chapter) return;
    const st = lessonState(lesson.id);
    current.chapterId = chapter.id;
    st.lastChapterId = chapter.id;
    st.lastReadAt = Date.now();
    if (st.visited.indexOf(chapter.id) === -1) st.visited.push(chapter.id);
    if (!opts.skipHistory) pushHistory();

    const frame = $('#reader-frame');
    const blocked = $('#frame-blocked');
    const loading = $('#frame-loading');
    const notice = $('#reader-notice');
    $('#reader-ext').href = chapter.url;
    $('#reader-ext').setAttribute('aria-label', '在新标签页打开原站：' + chapter.url);

    if (lesson.embeddable) {
      blocked.hidden = true;
      frame.hidden = false;
      loading.hidden = false;
      notice.hidden = false;
      notice.classList.remove('is-warn');
      notice.innerHTML = noticeTemplate(chapter);
      if (frame.src !== chapter.url) frame.src = chapter.url;
      armFrameTimer();
    } else {
      frame.hidden = true;
      frame.src = 'about:blank';
      loading.hidden = true;
      notice.hidden = true;
      blocked.hidden = false;
      blocked.innerHTML = blockedTemplate(lesson, chapter);
    }

    if (readerOpen) {
      history.replaceState({ reader: true }, '', '#/read/' + lesson.id + '/' + chapter.id);
    }
    updateNoteTarget();
    renderNoteList();
    renderToc();
    updateReaderProgress();
    save();
    refreshViews();
  }

  function blockedTemplate(lesson, chapter) {
    const neighbors = chapterNeighbors();
    const p = progress(lesson.id);
    let secondAction;
    if (neighbors.next) {
      secondAction = '<button class="button button-ghost" type="button" data-action="next-chapter">下一章 · ' + esc(neighbors.next.title) + '</button>';
    } else if (p.done) {
      secondAction = '<button class="button button-ghost" type="button" data-action="toggle-done">已完成，点击取消</button>';
    } else {
      secondAction = '<button class="button button-ghost" type="button" data-action="toggle-done">标记这份教程完成</button>';
    }
    return '<div class="blocked-inner">' +
      '<span class="blocked-badge"><svg class="icon" aria-hidden="true"><use href="#i-external"/></svg></span>' +
      '<h3>这个站点不允许被内嵌</h3>' +
      '<p><b>' + esc(hostOf(chapter.url)) + '</b> 通过 <code>X-Frame-Options</code> / CSP 拒绝了第三方页面嵌入。' +
      '请在新标签页阅读——笔记、进度与阅读时长仍然记在这里。</p>' +
      '<div class="blocked-actions">' +
        '<a class="button button-primary" href="' + chapter.url + '" target="_blank" rel="noopener noreferrer">在新标签页打开</a>' +
        secondAction +
      '</div>' +
      '<p class="blocked-hint">读完回来点「笔记」记要点，或「标记完成」推进学习路径。</p>' +
    '</div>';
  }

  function noticeTemplate(chapter) {
    return '<span class="notice-dot" aria-hidden="true"></span>' +
      '<span>站内阅读 · 若页面空白或提示拒绝访问，说明该站点禁止内嵌</span>' +
      '<a class="notice-link" href="' + chapter.url + '" target="_blank" rel="noopener noreferrer">原站打开</a>';
  }

  function armFrameTimer() {
    if (frameTimer) clearTimeout(frameTimer);
    $('#frame-loading').hidden = false;
    frameTimer = setTimeout(function () {
      if (!readerOpen) return;
      $('#frame-loading').hidden = true;
      const notice = $('#reader-notice');
      notice.hidden = false;
      notice.classList.add('is-warn');
      notice.innerHTML = '<span class="notice-dot" aria-hidden="true"></span>' +
        '<span>加载超过 15 秒，可能被站点拒绝内嵌</span>' +
        '<a class="notice-link" href="' + $('#reader-ext').href + '" target="_blank" rel="noopener noreferrer">原站打开</a>';
    }, 15000);
  }

  function renderToc() {
    const lesson = lessonById[current.lessonId];
    if (!lesson) return;
    const st = rawLessonState(lesson.id);
    const p = progress(lesson.id);
    const list = $('#toc-list');
    list.innerHTML = lesson.chapters.map(function (chapter, index) {
      const active = chapter.id === current.chapterId;
      const read = (st.visited || []).indexOf(chapter.id) !== -1;
      return '<li>' +
        '<button class="toc-item' + (active ? ' is-active' : '') + (read ? ' is-read' : '') + '" type="button" data-chapter="' + chapter.id + '"' +
          (active ? ' aria-current="true"' : '') + '>' +
          '<span class="toc-index">' + pad2(index + 1) + '</span>' +
          '<span class="toc-text">' + esc(chapter.title) + '</span>' +
          '<span class="toc-mark" aria-hidden="true"></span>' +
        '</button>' +
      '</li>';
    }).join('');
    $('#toc-bar').style.width = p.percent + '%';
    $('#toc-progress-text').textContent = p.visitedCount + ' / ' + p.total + ' 章已读 · ' + p.percent + '%';
    $('#toc-foot').innerHTML =
      '<p class="toc-meta" id="toc-meta">预计 ' + lesson.minutes + ' 分钟 · 累计 ' + fmtSpan(p.ms) + '</p>' +
      '<button class="ctl ctl-block" type="button" data-action="mark-all">' + (p.done ? '已全部完成' : '把全部章节标记完成') + '</button>' +
      '<p class="toc-tip">跨站内嵌无法读取站内滚动位置，进度按章节记录；再次打开会回到上次的章节。</p>';
  }

  function updateReaderProgress() {
    const lesson = lessonById[current.lessonId];
    if (!lesson) return;
    const p = progress(lesson.id);
    const btn = $('#reader-done-btn');
    btn.setAttribute('aria-pressed', String(p.done));
    btn.classList.toggle('is-done', p.done);
    $('#reader-done-label').textContent = p.done ? '已完成' : '标记完成';
  }

  function updateNoteTarget() {
    const lesson = lessonById[current.lessonId];
    if (!lesson) return;
    const chapter = lesson.chapters.filter(function (c) { return c.id === current.chapterId; })[0];
    $('#note-target').textContent = chapter ? '当前：' + chapter.title : '当前章节';
  }

  function renderNoteList() {
    const list = $('#note-list');
    if (!list) return;
    const lesson = lessonById[current.lessonId];
    if (!lesson) { list.innerHTML = ''; return; }
    const notes = state.notes.filter(function (note) { return note.lessonId === lesson.id; })
      .sort(function (a, b) { return b.createdAt - a.createdAt; });
    if (!notes.length) {
      list.innerHTML = '<li class="note-empty">这份教程还没有笔记。读到有感觉的地方，随手记一句。</li>';
      return;
    }
    list.innerHTML = notes.map(function (note) { return noteItem(note); }).join('');
  }

  function chapterNeighbors() {
    const lesson = lessonById[current.lessonId];
    if (!lesson) return { prev: null, next: null };
    const index = lesson.chapters.findIndex(function (c) { return c.id === current.chapterId; });
    return {
      prev: index > 0 ? lesson.chapters[index - 1] : null,
      next: index >= 0 && index < lesson.chapters.length - 1 ? lesson.chapters[index + 1] : null
    };
  }

  function stepChapter(delta) {
    const neighbors = chapterNeighbors();
    const target = delta > 0 ? neighbors.next : neighbors.prev;
    if (!target) {
      toast(delta > 0 ? '已经是最后一章了' : '已经是第一章了');
      return;
    }
    setChapter(target);
    const active = $('.toc-item.is-active');
    if (active) active.scrollIntoView({ block: 'nearest' });
  }

  function refreshBlockedCard() {
    const lesson = lessonById[current.lessonId];
    if (!lesson || lesson.embeddable) return;
    const chapter = lesson.chapters.filter(function (c) { return c.id === current.chapterId; })[0];
    if (chapter) $('#frame-blocked').innerHTML = blockedTemplate(lesson, chapter);
  }

  function toggleDone() {
    const lesson = lessonById[current.lessonId];
    if (!lesson) return;
    const st = lessonState(lesson.id);
    st.done = !st.done;
    if (st.done) {
      lesson.chapters.forEach(function (chapter) {
        if (st.visited.indexOf(chapter.id) === -1) st.visited.push(chapter.id);
      });
    }
    save(true);
    updateReaderProgress();
    renderToc();
    refreshBlockedCard();
    refreshViews();
    toast(st.done ? '已标记为完成' : '已取消完成标记');
  }

  function markAllDone() {
    const lesson = lessonById[current.lessonId];
    if (!lesson) return;
    const st = lessonState(lesson.id);
    st.done = true;
    lesson.chapters.forEach(function (chapter) {
      if (st.visited.indexOf(chapter.id) === -1) st.visited.push(chapter.id);
    });
    save(true);
    updateReaderProgress();
    renderToc();
    refreshBlockedCard();
    refreshViews();
    toast('这份教程已标记完成');
  }

  function pushHistory() {
    if (!current.lessonId) return;
    const now = Date.now();
    const last = state.history[state.history.length - 1];
    if (last && last.lessonId === current.lessonId && last.chapterId === current.chapterId && now - last.at < 120000) {
      last.at = now;
    } else {
      state.history.push({ lessonId: current.lessonId, chapterId: current.chapterId, at: now });
    }
    if (state.history.length > 300) state.history.splice(0, state.history.length - 300);
  }

  /* ---------------------------------------------------------------
   * 9. 阅读计时
   * ------------------------------------------------------------- */
  const track = { lessonId: null, last: 0, timer: null, sessionMs: 0 };

  function startTracking(lessonId) {
    if (track.timer) clearInterval(track.timer);
    track.lessonId = lessonId;
    track.last = Date.now();
    track.sessionMs = 0;
    track.timer = setInterval(tick, 5000);
    updateClock();
  }

  function tick() {
    if (!track.lessonId) return;
    const now = Date.now();
    if (document.visibilityState === 'visible' && readerOpen) {
      const delta = Math.min(Math.max(now - track.last, 0), 15000);
      if (delta > 0) {
        credit(track.lessonId, delta);
        track.sessionMs += delta;
      }
    }
    track.last = now;
    updateClock();
  }

  function credit(lessonId, ms) {
    const st = lessonState(lessonId);
    st.ms = (st.ms || 0) + ms;
    const key = dayKey();
    state.days[key] = (state.days[key] || 0) + ms;
    save();
  }

  function flushTracking() {
    if (!track.lessonId) return;
    tick();
    if (track.timer) { clearInterval(track.timer); track.timer = null; }
    track.lessonId = null;
    track.sessionMs = 0;
    save(true);
  }

  function updateClock() {
    const el = $('#reader-clock-text');
    if (!el) return;
    el.textContent = fmtClock(track.sessionMs);
    const lesson = lessonById[current.lessonId];
    const total = lesson ? progress(lesson.id).ms : 0;
    $('#reader-clock').title = '本次 ' + fmtClock(track.sessionMs) + ' · 本教程累计 ' + fmtSpan(total);
    const meta = $('#toc-meta');
    if (meta && lesson) {
      meta.textContent = '预计 ' + lesson.minutes + ' 分钟 · 累计 ' + fmtSpan(total);
    }
  }

  /* ---------------------------------------------------------------
   * 10. 面板 / 抽屉 / 视图切换
   * ------------------------------------------------------------- */
  function isSheetMode() {
    return window.innerWidth <= 1180;
  }

  function updateSheetBackdrop() {
    const backdrop = $('#sheet-backdrop');
    const reader = $('#reader');
    if (!backdrop) return;
    const open = readerOpen && isSheetMode() && (reader.classList.contains('is-toc-open') || reader.classList.contains('is-notes-open'));
    backdrop.hidden = !open;
  }

  function togglePanel(which) {
    const reader = $('#reader');
    const cls = which === 'toc' ? 'is-toc-open' : 'is-notes-open';
    const willOpen = !reader.classList.contains(cls);
    if (willOpen && isSheetMode()) reader.classList.remove(which === 'toc' ? 'is-notes-open' : 'is-toc-open');
    reader.classList.toggle(cls, willOpen);
    syncPanelButtons();
    updateSheetBackdrop();
  }

  function closePanels() {
    const reader = $('#reader');
    reader.classList.remove('is-toc-open', 'is-notes-open');
    if (window.innerWidth >= 1181) reader.classList.remove('is-notes-open');
    syncPanelButtons();
    updateSheetBackdrop();
  }

  function syncPanelButtons() {
    const reader = $('#reader');
    $('#reader-toc-btn').setAttribute('aria-expanded', String(reader.classList.contains('is-toc-open')));
    $('#reader-notes-btn').setAttribute('aria-expanded', String(reader.classList.contains('is-notes-open')));
  }

  function setTab(name) {
    $$('.tab').forEach(function (tab) {
      const active = tab.dataset.tab === name;
      tab.classList.toggle('is-active', active);
      tab.setAttribute('aria-selected', String(active));
      tab.tabIndex = active ? 0 : -1;
    });
    $$('.tab-panel').forEach(function (panel) {
      const active = panel.id === 'panel-' + name;
      panel.classList.toggle('is-active', active);
      panel.hidden = !active;
    });
  }

  /* ---------------------------------------------------------------
   * 11. 笔记 / 数据管理
   * ------------------------------------------------------------- */
  function addNote(text) {
    if (!current.lessonId || !text) return;
    state.notes.push({
      id: 'n' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6),
      lessonId: current.lessonId,
      chapterId: current.chapterId,
      text: text,
      createdAt: Date.now()
    });
    save(true);
    renderNoteList();
    renderLibrary();
    toast('笔记已保存');
  }

  function deleteNote(id) {
    state.notes = state.notes.filter(function (note) { return note.id !== id; });
    save(true);
    renderNoteList();
    renderLibrary();
    toast('笔记已删除');
  }

  function exportData() {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'learning-atlas-' + dayKey() + '.json';
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    toast('已导出备份文件');
  }

  function importData(file) {
    const reader = new FileReader();
    reader.onload = function () {
      try {
        const parsed = JSON.parse(String(reader.result));
        if (!parsed || typeof parsed !== 'object' || (!parsed.lessons && !parsed.notes)) throw new Error('bad shape');
        state = {
          version: 1,
          created: parsed.created || Date.now(),
          lessons: parsed.lessons && typeof parsed.lessons === 'object' ? parsed.lessons : {},
          notes: Array.isArray(parsed.notes) ? parsed.notes : [],
          history: Array.isArray(parsed.history) ? parsed.history : [],
          days: parsed.days && typeof parsed.days === 'object' ? parsed.days : {}
        };
        save(true);
        renderAll();
        toast('备份已导入');
      } catch (err) {
        toast('导入失败：文件格式不正确');
      }
    };
    reader.readAsText(file);
  }

  function clearAll() {
    state = blankState();
    try { localStorage.removeItem(STORE_KEY); } catch (err) { /* noop */ }
    renderAll();
    toast('已清空全部阅读数据');
  }

  function clearHistory() {
    state.history = [];
    save(true);
    renderLibrary();
    toast('访问记录已清空');
  }

  const arm = { key: null, timer: null };

  function disarm() {
    if (arm.timer) clearTimeout(arm.timer);
    const btn = $('.is-armed');
    if (btn && btn.dataset.originalHtml) {
      btn.innerHTML = btn.dataset.originalHtml;
      btn.classList.remove('is-armed');
      delete btn.dataset.originalHtml;
    }
    arm.key = null;
  }

  function armAction(key, btn, run) {
    if (arm.key === key) {
      disarm();
      run();
      return;
    }
    disarm();
    arm.key = key;
    btn.dataset.originalHtml = btn.innerHTML;
    btn.textContent = '再点一次确认';
    btn.classList.add('is-armed');
    arm.timer = setTimeout(disarm, 4000);
  }

  /* ---------------------------------------------------------------
   * 12. 事件
   * ------------------------------------------------------------- */
  function handleAction(action, el) {
    switch (action) {
      case 'close-reader':
        closeReader();
        break;
      case 'close-panels':
        closePanels();
        break;
      case 'toggle-done':
        toggleDone();
        break;
      case 'mark-all':
        markAllDone();
        break;
      case 'next-chapter':
        stepChapter(1);
        break;
      case 'delete-note':
        deleteNote(el.dataset.note);
        break;
      case 'jump-note':
        openReader(el.dataset.lesson, el.dataset.chapter || null);
        break;
      case 'export':
        exportData();
        break;
      case 'import':
        $('#import-file').click();
        break;
      case 'clear-history':
        armAction('clear-history', el, clearHistory);
        break;
      case 'reset':
        armAction('reset', el, clearAll);
        break;
      default:
        break;
    }
  }

  function bindEvents() {
    document.addEventListener('click', function (event) {
      const tab = event.target.closest('[data-tab]');
      if (tab) { setTab(tab.dataset.tab); return; }

      const readTarget = event.target.closest('[data-read]');
      if (readTarget) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
        event.preventDefault();
        openReader(readTarget.dataset.read, readTarget.dataset.chapter || null);
        return;
      }

      const chapterBtn = event.target.closest('[data-chapter]');
      if (chapterBtn && chapterBtn.dataset.chapter && readerOpen) {
        const lesson = lessonById[current.lessonId];
        const chapter = lesson && lesson.chapters.filter(function (c) { return c.id === chapterBtn.dataset.chapter; })[0];
        if (chapter) { setChapter(chapter); closePanels(); }
        return;
      }

      const actionEl = event.target.closest('[data-action]');
      if (actionEl) handleAction(actionEl.dataset.action, actionEl);
    });

    $('#reader-toc-btn').addEventListener('click', function () { togglePanel('toc'); });
    $('#reader-notes-btn').addEventListener('click', function () { togglePanel('notes'); });
    $('#reader-done-btn').addEventListener('click', toggleDone);
    $('#sheet-backdrop').addEventListener('click', closePanels);
    $('#hero-resume').addEventListener('click', function () {
      const last = lastRead();
      if (last) {
        openReader(last.id, last.chapterId);
      } else {
        openReader(firstLesson().id, null);
        toast('还没有阅读记录，已从第一阶段开始');
      }
    });

    $('#reader-frame').addEventListener('load', function () {
      if (!readerOpen) return;
      if (frameTimer) { clearTimeout(frameTimer); frameTimer = null; }
      $('#frame-loading').hidden = true;
      const notice = $('#reader-notice');
      if (notice.classList.contains('is-warn')) {
        const lesson = lessonById[current.lessonId];
        const chapter = lesson && lesson.chapters.filter(function (c) { return c.id === current.chapterId; })[0];
        if (chapter) {
          notice.classList.remove('is-warn');
          notice.innerHTML = noticeTemplate(chapter);
        }
      }
    });

    $('#note-form').addEventListener('submit', function (event) {
      event.preventDefault();
      const input = $('#note-input');
      const text = input.value.trim();
      if (!text) { input.focus(); return; }
      addNote(text);
      input.value = '';
      input.focus();
    });

    document.addEventListener('change', function (event) {
      if (event.target && event.target.id === 'import-file') {
        const file = event.target.files && event.target.files[0];
        if (file) importData(file);
        event.target.value = '';
      }
    });

    document.addEventListener('keydown', function (event) {
      if (!readerOpen) return;
      if (event.key === 'Escape') {
        event.preventDefault();
        if ($('#reader').classList.contains('is-toc-open') || $('#reader').classList.contains('is-notes-open')) closePanels();
        else closeReader();
        return;
      }
      const tag = (event.target.tagName || '').toLowerCase();
      const typing = tag === 'textarea' || tag === 'input';
      if (typing) {
        if (event.key === 'Enter' && (event.metaKey || event.ctrlKey)) {
          event.preventDefault();
          $('#note-form').requestSubmit();
        }
        return;
      }
      if (event.key === 'ArrowLeft') { event.preventDefault(); stepChapter(-1); }
      if (event.key === 'ArrowRight') { event.preventDefault(); stepChapter(1); }
    });

    document.addEventListener('visibilitychange', function () {
      if (document.visibilityState === 'visible') {
        track.last = Date.now();
      } else {
        tick();
      }
    });

    window.addEventListener('pagehide', function () {
      if (readerOpen) {
        tick();
        save(true);
      }
    });

    window.addEventListener('popstate', function () {
      readerEntryPushed = false;
      const parsed = parseReadHash();
      if (parsed) openReader(parsed.lessonId, parsed.chapterId, { nav: false });
      else closeReader({ nav: false });
    });

    window.addEventListener('hashchange', function () {
      const parsed = parseReadHash();
      if (parsed) {
        if (!readerOpen || parsed.lessonId !== current.lessonId || parsed.chapterId !== current.chapterId) {
          openReader(parsed.lessonId, parsed.chapterId, { nav: false });
        }
      } else if (readerOpen) {
        closeReader({ nav: false });
      }
    });

    window.addEventListener('resize', function () {
      updateSheetBackdrop();
      if (!readerOpen) return;
      const reader = $('#reader');
      if (window.innerWidth >= 1181) {
        reader.classList.remove('is-toc-open');
        reader.classList.add('is-notes-open');
      } else {
        reader.classList.remove('is-notes-open');
      }
      syncPanelButtons();
    });

    document.addEventListener('keydown', function (event) {
      if (event.target.closest && event.target.closest('.tabs') && (event.key === 'ArrowRight' || event.key === 'ArrowLeft')) {
        const tabs = $$('.tab');
        const index = tabs.indexOf(document.activeElement);
        if (index === -1) return;
        event.preventDefault();
        const next = tabs[(index + (event.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
        next.focus();
        setTab(next.dataset.tab);
      }
    });
  }

  /* ---------------------------------------------------------------
   * 13. 站点外壳（主题 / 移动导航）
   * ------------------------------------------------------------- */
  function initChrome() {
    const root = document.documentElement;
    const header = $('#site-header');
    const themeBtn = $('#theme-toggle');
    const menuBtn = $('#menu-toggle');
    const navLinks = $('#nav-links');

    function syncTheme() {
      const dark = root.classList.contains('dark');
      themeBtn.setAttribute('aria-pressed', String(dark));
      themeBtn.setAttribute('aria-label', dark ? '切换到浅色主题' : '切换到深色主题');
    }

    function closeMenu() {
      header.classList.remove('nav-open');
      menuBtn.setAttribute('aria-expanded', 'false');
      menuBtn.setAttribute('aria-label', '打开导航菜单');
    }

    syncTheme();
    themeBtn.addEventListener('click', function () {
      const dark = root.classList.toggle('dark');
      localStorage.setItem('ywmoyu-theme', dark ? 'dark' : 'light');
      syncTheme();
    });
    menuBtn.addEventListener('click', function () {
      const open = header.classList.toggle('nav-open');
      menuBtn.setAttribute('aria-expanded', String(open));
      menuBtn.setAttribute('aria-label', open ? '关闭导航菜单' : '打开导航菜单');
    });
    navLinks.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') closeMenu();
    });
    window.matchMedia('(min-width: 761px)').addEventListener('change', function (event) {
      if (event.matches) closeMenu();
    });
  }

  let toastTimer = null;
  function toast(message) {
    const el = $('#toast');
    if (!el) return;
    el.textContent = message;
    el.hidden = false;
    el.classList.add('is-on');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove('is-on');
      el.hidden = true;
    }, 2400);
  }

  /* ---------------------------------------------------------------
   * 14. 启动
   * ------------------------------------------------------------- */
  function init() {
    initChrome();
    renderAll();
    bindEvents();
    setTab('overview');
    const parsed = parseReadHash();
    if (parsed) openReader(parsed.lessonId, parsed.chapterId, { nav: false });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
