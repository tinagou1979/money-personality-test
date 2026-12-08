(() => {
  'use strict';

  const DIMENSIONS = {
    A: '现金流掌控',
    B: '即时满足',
    C: '储蓄保守',
    D: '关系面子',
    E: '风险增长',
    F: '财务焦虑'
  };

  const SCALE_LABELS = ['非常不符合', '不太符合', '一般', '比较符合', '非常符合'];

  const QUESTIONS = [
    { id: 'A1', dim: 'A', type: 'scale', text: '工资到账当天，我会先算清这个月固定支出，再决定剩下多少能花。' },
    { id: 'A2', dim: 'A', type: 'scale', text: '我能在手机里清楚看到这个月还剩多少可自由支配的钱。' },
    { id: 'A3', dim: 'A', type: 'scale', text: '我有一笔至少能覆盖 3 个月生活费的钱，放在随时能取的地方。' },
    { id: 'A4', dim: 'A', type: 'scale', text: '即使临时被朋友约吃饭、随礼或家里急需用钱，我也能在不借钱的情况下应付。' },
    { id: 'A5', dim: 'A', type: 'scale', reverse: true, text: '我从来不记账，也说不清钱主要花在哪了。' },

    { id: 'B1', dim: 'B', type: 'scale', text: '看到直播间“最后 3 分钟”“只剩 2 件”，我常常先下单再想需不需要。' },
    { id: 'B2', dim: 'B', type: 'scale', text: '心情不好时，点一杯奶茶或一顿外卖能明显安慰我。' },
    { id: 'B3', dim: 'B', type: 'scale', text: '我经常在发工资后的三天内花掉一半以上。' },
    { id: 'B4', dim: 'B', type: 'scale', text: '遇到“满 300 减 50”，我会为了凑单买原本不打算买的东西。' },
    { id: 'B5', dim: 'B', type: 'scale', text: '如果想要的东西今天能送到，我愿意多付一点运费或溢价。' },

    { id: 'C1', dim: 'C', type: 'scale', text: '比起买新手机，我更愿意把钱放在余额宝、定期或存款里，看着数字变大。' },
    { id: 'C2', dim: 'C', type: 'scale', text: '我买东西前会反复比价，能不买就不买。' },
    { id: 'C3', dim: 'C', type: 'scale', text: '我觉得“手里有存款”比买任何东西都让我安心。' },
    { id: 'C4', dim: 'C', type: 'scale', text: '父母常说“钱要省着花”，这一点我基本照做。' },
    { id: 'C5', dim: 'C', type: 'scale', reverse: true, text: '花呗、白条、信用卡分期我用得很顺手，哪怕有免息期也常分期。' },

    { id: 'D1', dim: 'D', type: 'scale', text: '同事或朋友结婚、生孩子，我随礼的金额会参考别人，不想显得寒酸。' },
    { id: 'D2', dim: 'D', type: 'scale', text: '发朋友圈或小红书时，我会下意识考虑别人怎么看我晒的东西。' },
    { id: 'D3', dim: 'D', type: 'scale', text: '逢年过节给父母或长辈买礼物，我愿意超预算。' },
    { id: 'D4', dim: 'D', type: 'scale', text: '朋友约我去人均 200+ 的餐厅，即使心疼我也会去。' },
    { id: 'D5', dim: 'D', type: 'scale', text: '别人有的东西（包、鞋、旅游），我会有压力想跟上。' },

    { id: 'E1', dim: 'E', type: 'scale', text: '我会拿出一部分闲钱买基金、股票或理财，而不是全部放活期。' },
    { id: 'E2', dim: 'E', type: 'scale', text: '我愿意为提升技能、考证、上课花钱，哪怕短期看不到回报。' },
    { id: 'E3', dim: 'E', type: 'scale', text: '我考虑过或正在做副业、兼职来增加收入。' },
    { id: 'E4', dim: 'E', type: 'scale', text: '我能接受投资短期亏损 10% 而不马上割肉。' },
    { id: 'E5', dim: 'E', type: 'scale', text: '我会主动关注利率、通胀、房价这些信息。' },

    { id: 'F1', dim: 'F', type: 'scale', text: '月底前如果余额不足 1000 元，我会明显睡不好。' },
    { id: 'F2', dim: 'F', type: 'scale', text: '我经常会担心万一失业或生病，钱不够用。' },
    { id: 'F3', dim: 'F', type: 'scale', text: '看到同龄人晒收入、晒理财收益，我会焦虑自己落后。' },
    { id: 'F4', dim: 'F', type: 'scale', text: '花呗或信用卡账单出来那几天，我会有点心慌。' },
    { id: 'F5', dim: 'F', type: 'scale', text: '我常常觉得钱不够花，即使客观上月收入还可以。' },

    { id: 'S1', dim: 'S', type: 'scenario', text: '年终奖到账 3 万元，你的第一反应是？', options: [
      { k: 'A', t: '先存起来' }, { k: 'B', t: '先还债 / 还花呗' }, { k: 'C', t: '犒劳自己旅行或买东西' },
      { k: 'D', t: '拿去投资理财' }, { k: 'E', t: '给父母或家人买礼物' }
    ] },
    { id: 'S2', dim: 'S', type: 'scenario', text: '突然被裁，手里存款够活 3 个月，你会？', options: [
      { k: 'A', t: '立刻降薪找稳定工作' }, { k: 'B', t: '休息两个月再投简历' },
      { k: 'C', t: '做自由职业或副业' }, { k: 'D', t: '恐慌性投简历，甚至问家里借钱' }
    ] },
    { id: 'S3', dim: 'S', type: 'scenario', text: '双十一购物车 3000 元，实际需要 800 元，你会？', options: [
      { k: 'A', t: '只买需要的' }, { k: 'B', t: '凑满减买满 3000' },
      { k: 'C', t: '等预售、比价后再决定' }, { k: 'D', t: '全部删掉' }
    ] },
    { id: 'S4', dim: 'S', type: 'scenario', text: '朋友借钱 5000 元，你会？', options: [
      { k: 'A', t: '直接借' }, { k: 'B', t: '问用途再决定' },
      { k: 'C', t: '委婉拒绝' }, { k: 'D', t: '借但记账并提醒还' }
    ] }
  ];

  const RESULT_META = {
    captain: {
      title: '理性船长', subtitle: '稳健规划型',
      persona: '把人生当成一艘船，工资是燃料，规划是舵。',
      scene: '工资分三份——活着、梦想、养老；朋友亏钱来问你，你已经定投第 3 年。',
      advantage: '抗风险能力强，有复利意识，目标感清晰。',
      pitfall: '过度规划会压缩当下的小确幸，对伴侣或朋友的消费容忍度偏低。',
      learn: '计划行为理论告诉我们，“态度 + 主观规范 + 知觉行为控制”才会变成稳定行为；心理账户理论建议把安全垫和快乐基金分开。每季度做一次再平衡，别让规划变成控制欲。',
      share: '我有三个账户，分别叫活着、梦想和养老。别问，问就是船长。'
    },
    hidden: {
      title: '隐形富裕型', subtitle: '低调蓄水型',
      persona: '表面吃土，背后有存款；不晒，但稳。',
      scene: '穿 39 元 T 恤，余额悄悄六位数；同事以为你没钱，其实你在偷偷攒首付。',
      advantage: '延迟满足能力强，现金流稳，不容易被消费主义裹挟。',
      pitfall: '过度低调会压缩生活品质，也容易被误读成“抠门”。',
      learn: '大五人格中的尽责性与财务健康高度相关；棉花糖实验说明延迟满足是可训练的。建议设一个“无罪恶感快乐预算”，每月拿收入的 5%～10% 做纯粹喜欢的事。',
      share: '别问我怎么省的，问就是不买。'
    },
    miser: {
      title: '铁公鸡本鸡', subtitle: '极致守财型',
      persona: '不是舍不得花，是花了会难受。',
      scene: '优惠券用到极致，凑单还能退；每一笔钱都要“有编制”。',
      advantage: '储蓄率高，抗风险能力强，极端情况下很有底气。',
      pitfall: '前景理论里的损失厌恶，会让“花钱”本身变成痛苦；金钱变成安全感的唯一来源。',
      learn: '钱是工具，不是安全感本身。试着把“花钱”重新定义为“换时间、换健康、换体验”，从小额开始练习。',
      share: '我的钱不是我的钱，是我的安全感。'
    },
    moonlight: {
      title: '月光骑士', subtitle: '及时行乐型',
      persona: '工资是过路财神，月底靠花呗续命。',
      scene: '心情不好，一杯奶茶就好了；发工资三天内花掉一半，然后开始倒计时。',
      advantage: '情绪调节能力强，生活体验丰富，敢为自己喜欢的东西买单。',
      pitfall: '双曲贴现（当下偏好）让“未来的自己”永远排最后；应急金为 0，一次失业就会击穿生活。',
      learn: '设“自动转账 + 24 小时冷静期”，把未来的自己当成一个值得被善待的朋友。先存 10%，再花 90%，压力其实很小。',
      share: '我不是月光，我是在让钱完成它的使命。'
    },
    face: {
      title: '精致穷美人', subtitle: '面子消费型',
      persona: '可以穷，但不能不好看；生日必须出片。',
      scene: '信用卡可以下个月再说，但拍照的角标不能糊；别人有的，我也要有。',
      advantage: '审美在线，社交敏锐，懂得经营个人形象。',
      pitfall: '社会比较理论和符号消费让人为“别人眼中的自己”买单，买完快乐很短，账单很长。',
      learn: '买之前问一句：“如果没有朋友圈，我还会买吗？”区分“展示性消费”和“真实偏好”，把钱留给真正取悦自己的东西。',
      share: '穷可以，丑不行。钱包哭了，但照片赢了。'
    },
    atm: {
      title: '人情 ATM', subtitle: '关系买单型',
      persona: '随礼悼念我的钱包，但下次我还是第一个到。',
      scene: '给爸妈买东西从不眨眼，自己穿百元以下；同事结婚，随礼金额偷偷查了别人。',
      advantage: '重情义，关系维护能力强，是朋友圈里“靠谱”的那个人。',
      pitfall: '互惠规范 + 孝道义务叠加，边界模糊，容易在人情上财务透支。',
      learn: '设一个“人情预算”，比如年收入的 5%～8%，超出的部分学会体面拒绝。关系不该靠烧钱维持。',
      share: '我不是 ATM，我是行走的人情数据库。'
    },
    anxious: {
      title: '焦虑囤积者', subtitle: '财务焦虑型',
      persona: '余额宝低于五位数就心慌，钱够也不快乐。',
      scene: '钱明明够花，还是觉得不安全；看到同龄人晒收益，立刻觉得自己落后。',
      advantage: '风险意识强，不容易乱花钱，对不确定性敏感。',
      pitfall: '依恋理论与大五神经质提示，金钱焦虑往往不是钱的问题，而是“安全感”的投射。',
      learn: '建立“足够感”指标，例如 6 个月支出 + 医保 + 一项可变现技能，而不是追一个永远不够的数字。',
      share: '我不是抠，我只是怕。'
    },
    gambler: {
      title: '赌徒玩家', subtitle: '风险追逐型',
      persona: '基金绿了，我绿了，但我还在加仓。',
      scene: '朋友说某个标的能翻倍，当晚就研究到凌晨；亏了 10% 反而觉得是机会。',
      advantage: '行动力强，对机会敏感，抗跌心态（有时候）比常人好。',
      pitfall: '过度自信偏差 + 赌资效应，会把“投资”悄悄变成“赌博”。',
      learn: '买入前先写下卖出理由，单笔亏损上限设 10%，分清“闲钱投资”和“借来的筹码”。',
      share: '别人恐惧我贪婪，别人贪婪我……还在加仓。'
    },
    minimal: {
      title: '佛系极简派', subtitle: '低欲望型',
      persona: '不是没钱，是没什么非买不可。',
      scene: '工资到账，生活维持原样；朋友晒包晒车，你只觉得“好累”。',
      advantage: '消费欲低，情绪稳定，不被比较裹挟。',
      pitfall: '可能错过必要的自我投资和机会，低欲望有时会滑向低行动力。',
      learn: '低物质主义与自我决定理论提示，把省下的钱有意识投向“成长”或“体验”，比单纯躺着更能带来满足感。',
      share: '不是没钱，是没兴趣。'
    }
  };

  const TAG_MAP = [
    { A: '先存派', B: '清债派', C: '犒劳派', D: '钱生钱派', E: '反哺派' },
    { A: '稳字当头', B: 'Gap 战士', C: '斜杠青年', D: '恐慌选手' },
    { A: '人间清醒', B: '满减战士', C: '等等党', D: '断舍离大师' },
    { A: '大方侠', B: '谨慎哥', C: '边界感王者', D: '记账式借' }
  ];

  const MIX_MAP = {
    AC: '隐形富裕潜质', AB: '精致穷潜质', BD: '人情消费潜质',
    AE: '理性进取潜质', CF: '焦虑囤积潜质', BE: '冲动进取潜质',
    AF: '焦虑规划潜质', CD: '储蓄人情混合型'
  };

  const state = {
    code: '',
    remaining: 0,
    answers: new Array(QUESTIONS.length).fill(null),
    current: 0,
    locked: false,
    result: null,
    shared: false
  };

  const $ = (id) => document.getElementById(id);
  const els = {
    screens: Array.from(document.querySelectorAll('.screen')),
    codeInput: $('codeInput'), verifyBtn: $('verifyBtn'), gateMsg: $('gateMsg'),
    remainIntro: $('remainIntro'), startBtn: $('startBtn'), backToGate: $('backToGate'),
    quizDim: $('quizDim'), quizCount: $('quizCount'), progressBar: $('progressBar'),
    questionText: $('questionText'), options: $('options'), prevBtn: $('prevBtn'), nextBtn: $('nextBtn'),
    sharedBanner: $('sharedBanner'), resultTitle: $('resultTitle'), resultSubtitle: $('resultSubtitle'),
    resultPersona: $('resultPersona'), scoreBars: $('scoreBars'), tagRow: $('tagRow'), mixRow: $('mixRow'),
    anaScene: $('anaScene'), anaAdvantage: $('anaAdvantage'), anaPitfall: $('anaPitfall'), anaLearn: $('anaLearn'),
    shareQuote: $('shareQuote'), saveBtn: $('saveBtn'), copyBtn: $('copyBtn'), retestBtn: $('retestBtn'),
    reviewBtn: $('reviewBtn'), meTooBtn: $('meTooBtn'), toast: $('toast'), modal: $('modal'), modalBody: $('modalBody')
  };

  window.supabaseClient = null;
  if (window.supabase && window.SUPABASE_URL && window.SUPABASE_ANON_KEY &&
      !String(window.SUPABASE_URL).includes('YOUR_PROJECT')) {
    try {
      window.supabaseClient = window.supabase.createClient(window.SUPABASE_URL, window.SUPABASE_ANON_KEY);
    } catch (e) {
      window.supabaseClient = null;
    }
  }

  function show(screenId) {
    els.screens.forEach((s) => s.classList.toggle('active', s.id === screenId));
    window.scrollTo({ top: 0, behavior: 'auto' });
  }

  let toastTimer = null;
  function toast(msg) {
    els.toast.textContent = msg;
    els.toast.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => els.toast.classList.remove('show'), 2200);
  }

  function openModal(html) {
    els.modalBody.innerHTML = html;
    els.modal.classList.remove('hidden');
  }

  function closeModal() {
    els.modal.classList.add('hidden');
    els.modalBody.innerHTML = '';
  }

  async function callRpc(fn, args) {
    try {
      const { data, error } = await window.supabaseClient.rpc(fn, args);
      if (error) return { ok: false, reason: 'network' };
      const value = Number(data);
      if (value === -1) return { ok: false, reason: 'invalid' };
      if (value === -2) return { ok: false, reason: 'exhausted' };
      return { ok: true, remaining: value };
    } catch (e) {
      return { ok: false, reason: 'network' };
    }
  }

  async function callBackend(endpoint, body) {
    if (window.supabaseClient) {
      const fn = endpoint === '/api/validate' ? 'validate_code' : 'consume_code';
      return callRpc(fn, { p_code: body.code });
    }
    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body || {})
      });
      return await res.json();
    } catch (e) {
      return { ok: false, reason: 'network' };
    }
  }

  function errorText(reason) {
    const map = {
      empty: '请输入密码。',
      invalid: '密码不存在，请检查后重试。',
      exhausted: '该密码 3 次机会已用完，请更换密码。',
      network: '网络连接失败，请稍后重试。',
      forbidden: '无权限操作。',
      config: '网站尚未配置数据库，请联系管理员。'
    };
    return map[reason] || '操作失败，请稍后重试。';
  }

  async function verifyCode() {
    const code = els.codeInput.value.trim().toUpperCase();
    if (!code) {
      els.gateMsg.textContent = errorText('empty');
      return;
    }
    els.verifyBtn.disabled = true;
    els.gateMsg.textContent = '正在验证...';
    const res = await callBackend('/api/validate', { code });
    els.verifyBtn.disabled = false;
    if (!res.ok) {
      els.gateMsg.textContent = errorText(res.reason);
      return;
    }
    state.code = code;
    state.remaining = res.remaining;
    els.gateMsg.textContent = '';
    els.remainIntro.textContent = String(res.remaining);
    show('intro');
  }

  async function startTest() {
    els.startBtn.disabled = true;
    const res = await callBackend('/api/consume', { code: state.code });
    els.startBtn.disabled = false;
    if (!res.ok) {
      toast(errorText(res.reason));
      if (res.reason === 'exhausted') show('gate');
      return;
    }
    state.remaining = res.remaining;
    resetQuiz();
    show('quiz');
    renderQuestion();
  }

  function resetQuiz() {
    state.answers = new Array(QUESTIONS.length).fill(null);
    state.current = 0;
    state.locked = false;
  }

  function renderQuestion() {
    const q = QUESTIONS[state.current];
    els.quizDim.textContent = q.type === 'scale' ? DIMENSIONS[q.dim] : '情景选择';
    els.quizCount.textContent = (state.current + 1) + ' / ' + QUESTIONS.length;
    els.progressBar.style.width = (((state.current + 1) / QUESTIONS.length) * 100).toFixed(1) + '%';
    els.questionText.textContent = q.text;
    renderOptions();
    els.prevBtn.disabled = state.current === 0;
    els.nextBtn.disabled = state.answers[state.current] === null;
    els.nextBtn.textContent = state.current === QUESTIONS.length - 1 ? '查看测评结果' : '下一题';
  }

  function renderOptions() {
    const q = QUESTIONS[state.current];
    const current = state.answers[state.current];
    els.options.innerHTML = '';
    if (q.type === 'scale') {
      SCALE_LABELS.forEach((label, i) => {
        const value = i + 1;
        const btn = document.createElement('button');
        btn.className = 'option' + (current === value ? ' selected' : '');
        btn.innerHTML = '<span class="key">' + value + '</span><span>' + label + '</span>';
        btn.addEventListener('click', () => selectOption(value));
        els.options.appendChild(btn);
      });
    } else {
      q.options.forEach((opt) => {
        const btn = document.createElement('button');
        btn.className = 'option' + (current === opt.k ? ' selected' : '');
        btn.innerHTML = '<span class="key">' + opt.k + '</span><span>' + opt.t + '</span>';
        btn.addEventListener('click', () => selectOption(opt.k));
        els.options.appendChild(btn);
      });
    }
  }

  function selectOption(value) {
    state.answers[state.current] = value;
    renderOptions();
    els.nextBtn.disabled = false;
  }

  function nextQuestion() {
    if (state.answers[state.current] === null) return;
    if (state.current < QUESTIONS.length - 1) {
      state.current += 1;
      renderQuestion();
    } else {
      finishTest();
    }
  }

  function prevQuestion() {
    if (state.current > 0) {
      state.current -= 1;
      renderQuestion();
    }
  }

  function computeResult(answers) {
    const adjusted = answers.map((v, i) => {
      if (v === null) return v;
      if (QUESTIONS[i].type === 'scale') {
        const n = Number(v);
        return QUESTIONS[i].reverse ? 6 - n : n;
      }
      return v;
    });

    const scores = {};
    Object.keys(DIMENSIONS).forEach((d) => {
      const idx = QUESTIONS.map((q, i) => (q.dim === d && i < 30 ? i : -1)).filter((i) => i >= 0);
      const sum = idx.reduce((acc, i) => acc + Number(adjusted[i]), 0);
      scores[d] = Math.round((sum / idx.length) * 10) / 10;
    });

    const level = {};
    Object.keys(scores).forEach((d) => {
      level[d] = scores[d] >= 3.5 ? 'H' : (scores[d] <= 2.5 ? 'L' : 'M');
    });

    let type = 'minimal';
    if (level.A === 'H' && level.E === 'H' && level.F !== 'H') type = 'captain';
    else if (level.A === 'H' && level.C === 'H' && level.D === 'L') type = 'hidden';
    else if (level.C === 'H' && level.B === 'L' && level.E === 'L') type = 'miser';
    else if (level.E === 'H' && (level.B === 'H' || level.A === 'L') && level.F !== 'H') type = 'gambler';
    else if (level.D === 'H' && level.B === 'H' && level.A === 'L') type = 'face';
    else if (level.D === 'H' && level.F === 'H') type = 'atm';
    else if (level.F === 'H') type = 'anxious';
    else if (level.B === 'H' && level.A === 'L' && level.C !== 'H') type = 'moonlight';

    const tags = [];
    for (let i = 0; i < 4; i += 1) {
      const key = answers[30 + i];
      if (key && TAG_MAP[i][key]) tags.push(TAG_MAP[i][key]);
    }

    let mix = '';
    const highs = Object.entries(scores)
      .filter((entry) => entry[1] >= 3.5)
      .sort((a, b) => b[1] - a[1]);
    if (highs.length >= 2 && highs[0][1] - highs[1][1] <= 0.3) {
      const pair = highs[0][0] + highs[1][0];
      mix = MIX_MAP[pair] || (DIMENSIONS[highs[0][0]] + ' × ' + DIMENSIONS[highs[1][0]]);
    }

    return { type, scores, levels: level, tags, mix };
  }

  function finishTest() {
    const result = computeResult(state.answers);
    state.result = result;
    state.shared = false;
    show('result');
    renderResult(result, false);
  }

  function renderResult(data, shared) {
    const meta = RESULT_META[data.type] || RESULT_META.minimal;
    const scores = data.scores || {};
    state.result = { ...data, scores };

    els.sharedBanner.classList.toggle('hidden', !shared);
    els.resultTitle.textContent = meta.title;
    els.resultSubtitle.textContent = meta.subtitle;
    els.resultPersona.textContent = meta.persona;

    els.scoreBars.innerHTML = Object.keys(DIMENSIONS).map((d) => {
      const val = Number(scores[d] || 0);
      const pct = Math.max(4, Math.min(100, Math.round((val / 5) * 100)));
      return '<div class="score-row">' +
        '<span class="score-name">' + DIMENSIONS[d] + '</span>' +
        '<span class="score-track"><span class="score-fill" style="width:' + pct + '%"></span></span>' +
        '<span class="score-val">' + val.toFixed(1) + '</span>' +
        '</div>';
    }).join('');

    const tags = data.tags || [];
    els.tagRow.innerHTML = tags.map((t) => '<span class="tag">' + t + '</span>').join('');
    if (data.mix) {
      els.mixRow.textContent = '混合倾向：' + data.mix;
      els.mixRow.classList.remove('hidden');
    } else {
      els.mixRow.classList.add('hidden');
    }

    els.anaScene.textContent = meta.scene;
    els.anaAdvantage.textContent = meta.advantage;
    els.anaPitfall.textContent = meta.pitfall;
    els.anaLearn.textContent = meta.learn;
    els.shareQuote.textContent = '“' + meta.share + '”';

    els.retestBtn.classList.toggle('hidden', shared);
    els.reviewBtn.classList.toggle('hidden', shared);
    els.meTooBtn.classList.toggle('hidden', !shared);
  }

  function utf8ToB64(str) {
    const bytes = new TextEncoder().encode(str);
    let binary = '';
    bytes.forEach((b) => { binary += String.fromCharCode(b); });
    return btoa(binary);
  }

  function b64ToUtf8(b64) {
    const binary = atob(b64);
    const bytes = Uint8Array.from(binary, (c) => c.charCodeAt(0));
    return new TextDecoder().decode(bytes);
  }

  function buildShareUrl() {
    const r = state.result;
    const payload = {
      t: r.type,
      s: r.scores,
      g: r.tags || [],
      m: r.mix || '',
      d: new Date().toISOString().slice(0, 10)
    };
    const raw = utf8ToB64(JSON.stringify(payload))
      .replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/g, '');
    return location.origin + location.pathname + '?r=' + raw;
  }

  function parseShared() {
    const raw = new URLSearchParams(location.search).get('r');
    if (!raw) return null;
    try {
      let b64 = raw.replace(/-/g, '+').replace(/_/g, '/');
      while (b64.length % 4) b64 += '=';
      const payload = JSON.parse(b64ToUtf8(b64));
      if (!RESULT_META[payload.t]) return null;
      const scores = {};
      Object.keys(DIMENSIONS).forEach((d) => {
        scores[d] = Math.max(1, Math.min(5, Number(payload.s && payload.s[d]) || 3));
      });
      return {
        type: payload.t,
        scores,
        tags: Array.isArray(payload.g) ? payload.g.slice(0, 4) : [],
        mix: payload.m || '',
        date: payload.d || ''
      };
    } catch (e) {
      return null;
    }
  }

  async function copyText(text) {
    try {
      await navigator.clipboard.writeText(text);
      return true;
    } catch (e) {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      let ok = false;
      try { ok = document.execCommand('copy'); } catch (err) { ok = false; }
      ta.remove();
      return ok;
    }
  }

  async function copyResultLink() {
    const url = state.shared ? location.href : buildShareUrl();
    const ok = await copyText(url);
    toast(ok ? '结果链接已复制，发给好友吧' : '复制失败，请手动复制地址栏链接');
  }

  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, Math.max(0, w) / 2, Math.max(0, h) / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.lineTo(x + w - rr, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + rr);
    ctx.lineTo(x + w, y + h - rr);
    ctx.quadraticCurveTo(x + w, y + h, x + w - rr, y + h);
    ctx.lineTo(x + rr, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - rr);
    ctx.lineTo(x, y + rr);
    ctx.quadraticCurveTo(x, y, x + rr, y);
    ctx.closePath();
  }

  function wrapText(ctx, text, x, y, maxWidth, lineHeight, maxLines) {
    const chars = Array.from(String(text || ''));
    const lines = [];
    let line = '';
    chars.forEach((ch) => {
      if (ch === '\n') {
        lines.push(line);
        line = '';
        return;
      }
      const test = line + ch;
      if (ctx.measureText(test).width > maxWidth && line) {
        lines.push(line);
        line = ch;
      } else {
        line = test;
      }
    });
    if (line) lines.push(line);
    let out = lines;
    if (maxLines && out.length > maxLines) {
      out = out.slice(0, maxLines);
      let last = out[maxLines - 1];
      while (last.length > 0 && ctx.measureText(last + '…').width > maxWidth) {
        last = last.slice(0, -1);
      }
      out[maxLines - 1] = last + '…';
    }
    out.forEach((l, i) => ctx.fillText(l, x, y + i * lineHeight));
    return y + out.length * lineHeight;
  }

  function makeResultCanvas(result) {
    const meta = RESULT_META[result.type] || RESULT_META.minimal;
    const W = 750;
    const H = 1680;
    const canvas = document.createElement('canvas');
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = W * dpr;
    canvas.height = H * dpr;
    const ctx = canvas.getContext('2d');
    ctx.scale(dpr, dpr);

    const bg = ctx.createLinearGradient(0, 0, 0, H);
    bg.addColorStop(0, '#f8f4ee');
    bg.addColorStop(1, '#efe9ff');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, W, H);

    ctx.fillStyle = 'rgba(108,92,231,0.10)';
    ctx.beginPath(); ctx.arc(690, 70, 160, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = 'rgba(225,112,85,0.10)';
    ctx.beginPath(); ctx.arc(60, H - 90, 150, 0, Math.PI * 2); ctx.fill();

    roundRect(ctx, 42, 42, W - 84, H - 84, 38);
    ctx.fillStyle = '#ffffff';
    ctx.fill();

    ctx.fillStyle = '#6c5ce7';
    ctx.font = '700 20px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('MONEY PERSONALITY', 82, 108);

    ctx.fillStyle = '#2b2724';
    ctx.font = '700 60px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(meta.title, 82, 190);

    ctx.fillStyle = '#6c5ce7';
    ctx.font = '700 26px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText(meta.subtitle, 82, 236);

    ctx.fillStyle = '#7b736c';
    ctx.font = '400 24px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    let y = wrapText(ctx, meta.persona, 82, 288, W - 164, 36, 3);

    y += 18;
    ctx.strokeStyle = '#e9e2d9';
    ctx.lineWidth = 1;
    ctx.beginPath(); ctx.moveTo(82, y); ctx.lineTo(W - 82, y); ctx.stroke();
    y += 44;

    ctx.fillStyle = '#7b736c';
    ctx.font = '700 22px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('六维金钱画像', 82, y);
    y += 34;

    Object.keys(DIMENSIONS).forEach((d) => {
      const val = Number(result.scores[d] || 0);
      const pct = Math.max(5, Math.min(100, Math.round((val / 5) * 100)));
      ctx.fillStyle = '#2b2724';
      ctx.font = '600 22px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(DIMENSIONS[d], 82, y);
      roundRect(ctx, 250, y - 17, 360, 14, 7);
      ctx.fillStyle = '#f0ebe4';
      ctx.fill();
      const grad = ctx.createLinearGradient(250, 0, 610, 0);
      grad.addColorStop(0, '#6c5ce7');
      grad.addColorStop(1, '#b3a7ff');
      roundRect(ctx, 250, y - 17, Math.max(8, 360 * pct / 100), 14, 7);
      ctx.fillStyle = grad;
      ctx.fill();
      ctx.fillStyle = '#7b736c';
      ctx.font = '500 20px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(val.toFixed(1), 630, y);
      y += 48;
    });

    y += 12;
    ctx.fillStyle = '#6c5ce7';
    ctx.font = '700 22px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('我的情景标签', 82, y);
    y += 32;
    ctx.fillStyle = '#2b2724';
    ctx.font = '600 24px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    y = wrapText(ctx, (result.tags || []).join('  /  ') || '无', 82, y, W - 164, 34, 2);

    y += 22;
    roundRect(ctx, 82, y, W - 164, 126, 22);
    ctx.fillStyle = '#faf7f2';
    ctx.fill();
    ctx.fillStyle = '#2b2724';
    ctx.font = '700 30px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    y = wrapText(ctx, '“' + meta.share + '”', 112, y + 46, W - 224, 40, 2);
    y += 96;

    const sections = [
      ['优势', meta.advantage],
      ['容易踩的坑', meta.pitfall],
      ['能学到什么', meta.learn]
    ];
    sections.forEach(([heading, text]) => {
      ctx.fillStyle = '#6c5ce7';
      ctx.font = '700 22px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      ctx.fillText(heading, 82, y);
      y += 30;
      ctx.fillStyle = '#7b736c';
      ctx.font = '400 21px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
      y = wrapText(ctx, text, 82, y, W - 164, 30, 3);
      y += 16;
    });

    ctx.fillStyle = '#a89f96';
    ctx.font = '400 18px -apple-system, "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillText('趣味自测 · 自我探索参考 · 非专业诊断', 82, H - 86);

    return canvas;
  }

  function isMobile() {
    return /Android|iPhone|iPad|iPod|MicroMessenger|Mobile/i.test(navigator.userAgent);
  }

  function triggerDownload(url, filename) {
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
  }

  async function saveResultImage() {
    if (!state.result) return;
    const meta = RESULT_META[state.result.type] || RESULT_META.minimal;
    const canvas = makeResultCanvas(state.result);
    canvas.toBlob(async (blob) => {
      if (!blob) {
        toast('图片生成失败，请重试');
        return;
      }
      const filename = '金钱人格-' + meta.title + '.png';
      const file = new File([blob], filename, { type: 'image/png' });
      if (navigator.share && navigator.canShare && navigator.canShare({ files: [file] })) {
        try {
          await navigator.share({ files: [file], title: '我的金钱人格结果' });
          toast('已打开系统分享，可保存到相册');
          return;
        } catch (e) {
          if (e && e.name === 'AbortError') return;
        }
      }
      const url = URL.createObjectURL(blob);
      if (isMobile()) {
        openModal(
          '<h3>保存结果图片</h3>' +
          '<img class="preview-img" src="' + url + '" alt="测评结果图片">' +
          '<p>长按上方图片，选择“保存到相册”即可。</p>' +
          '<button class="btn secondary" id="dlFromModal">下载图片</button>'
        );
        $('dlFromModal').addEventListener('click', () => triggerDownload(url, filename));
      } else {
        triggerDownload(url, filename);
        toast('结果图片已下载到电脑');
        setTimeout(() => URL.revokeObjectURL(url), 60000);
      }
    }, 'image/png');
  }

  async function retest() {
    if (!state.code) {
      show('gate');
      return;
    }
    if (state.remaining <= 0) {
      openModal('<h3>次数已用完</h3><p>这个密码的 3 次机会已经用完啦。请获取新的测试密码后再来。</p><button class="btn primary" data-close="1">知道了</button>');
      return;
    }
    const res = await callBackend('/api/consume', { code: state.code });
    if (!res.ok) {
      toast(errorText(res.reason));
      if (res.reason === 'exhausted') {
        state.remaining = 0;
        openModal('<h3>次数已用完</h3><p>这个密码的 3 次机会已经用完啦。请获取新的测试密码后再来。</p><button class="btn primary" data-close="1">知道了</button>');
      }
      return;
    }
    state.remaining = res.remaining;
    resetQuiz();
    show('quiz');
    renderQuestion();
  }

  function openReviewModal() {
    openModal(
      '<h3>好评有礼</h3>' +
      '<p>如果这次测评让你有点“被看见”，给个五星好评吧。</p>' +
      '<div class="stars" id="stars">' +
      [1, 2, 3, 4, 5].map((n) => '<button class="star" data-star="' + n + '" aria-label="' + n + '星">★</button>').join('') +
      '</div>' +
      '<p id="reviewHint">点亮第 5 颗星，领取好友提醒福利。</p>' +
      '<div id="friendBox" class="friend-box hidden">' +
      '<p class="friend-tip">感谢好评！别忘了叫上闺蜜 / 搭子一起测：</p>' +
      '<p>看看你们的金钱人格差多少，评论区肯定吵得起来。</p>' +
      '<button class="btn secondary" id="copyInviteBtn">复制邀请链接</button>' +
      '<button class="btn primary" id="shareInviteBtn">分享给好友</button>' +
      '</div>'
    );
    const starBtns = Array.from(document.querySelectorAll('#stars .star'));
    starBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const star = Number(btn.dataset.star);
        starBtns.forEach((b) => b.classList.toggle('on', Number(b.dataset.star) <= star));
        if (star === 5) {
          $('reviewHint').textContent = '五星好评已收到，好友提醒已展开。';
          $('friendBox').classList.remove('hidden');
        } else {
          $('reviewHint').textContent = '还差一点，点亮第 5 颗星领取福利。';
        }
      });
    });
    $('copyInviteBtn').addEventListener('click', async () => {
      const base = location.origin + location.pathname;
      const ok = await copyText(base);
      toast(ok ? '邀请链接已复制' : '复制失败，请手动复制地址栏链接');
    });
    $('shareInviteBtn').addEventListener('click', async () => {
      const base = location.origin + location.pathname;
      if (navigator.share) {
        try {
          await navigator.share({ title: '金钱人格测试', text: '来测测你是月光型、守财型，还是隐形富裕型？', url: base });
        } catch (e) { /* 用户取消 */ }
      } else {
        const ok = await copyText(base);
        toast(ok ? '邀请链接已复制，发给好友吧' : '复制失败，请手动复制地址栏链接');
      }
    });
  }

  function bindEvents() {
    els.verifyBtn.addEventListener('click', verifyCode);
    els.codeInput.addEventListener('keydown', (e) => { if (e.key === 'Enter') verifyCode(); });
    els.startBtn.addEventListener('click', startTest);
    els.backToGate.addEventListener('click', () => show('gate'));
    els.prevBtn.addEventListener('click', prevQuestion);
    els.nextBtn.addEventListener('click', nextQuestion);
    els.saveBtn.addEventListener('click', saveResultImage);
    els.copyBtn.addEventListener('click', copyResultLink);
    els.retestBtn.addEventListener('click', retest);
    els.reviewBtn.addEventListener('click', openReviewModal);
    els.meTooBtn.addEventListener('click', () => {
      history.replaceState({}, '', location.pathname);
      state.shared = false;
      show('gate');
    });
    document.addEventListener('click', (e) => {
      if (e.target && e.target.dataset && e.target.dataset.close) closeModal();
    });
  }

  function init() {
    bindEvents();
    const shared = parseShared();
    if (shared) {
      state.shared = true;
      show('result');
      renderResult(shared, true);
    } else {
      show('gate');
    }
  }

  init();
})();
