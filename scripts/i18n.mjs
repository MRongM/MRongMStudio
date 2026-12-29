export const DEFAULT_LANGUAGE = 'en';
export const SUPPORTED_LANGUAGES = Object.freeze(['en', 'zh-CN']);
export const STORAGE_KEY = 'mrongm.studio.language';

export const zhCN = Object.freeze({
  'meta.description': 'MRongM Studio 专注打造轻量、清晰的独立应用和工具，服务日常生活与工作。',
  'meta.ogTitle': 'MRongM Studio — 独立应用与开发者工具',
  'meta.ogDescription': '用心打磨的独立应用与开发者工具。',
  'meta.title': 'MRongM Studio — 独立应用与开发者工具',
  'a11y.skip': '跳到主要内容',
  'a11y.brandHome': 'MRongM Studio 首页',
  'a11y.primaryNavigation': '主导航',
  'a11y.languageSelection': '语言选择',
  'nav.products': '产品',
  'nav.principles': '原则',
  'nav.studio': '工作室',
  'hero.eyebrow': '独立软件工作室',
  'hero.titleLead': '小巧的应用，',
  'hero.titleAccent': '用心打磨。',
  'hero.intro': '我们做开发工具、日常应用，也做能让你在闲暇时放松一下的小游戏。',
  'hero.explore': '浏览产品',
  'filters.label': '按类别筛选产品',
  'filters.all': '全部',
  'filters.tools': '实用工具',
  'filters.dev': '开发工具',
  'filters.games': '游戏',
  'products.title': '我们的产品',
  'products.listLabel': '产品列表',
  'hobgoblin.status': '最新版本 · v2.2.0',
  'hobgoblin.tagline': '让 Git 上下文始终完整的 AI 工作空间。',
  'hobgoblin.description': '把项目、工作树、分支、终端和 AI CLI 会话收纳在一个清晰的工作空间中，覆盖桌面、Web 与 Android。',
  'hobgoblin.platformsLabel': 'Hobgoblin 支持的平台',
  'hobgoblin.releaseAction': '查看 v2.2.0 发布说明',
  'hobgoblin.sourceAction': '源代码',
  'hobgoblin.explore': '了解 Hobgoblin',
  'hobgoblin.map.mobile': '移动端',
  'hobgoblin.map.sessions': '会话',
  'hobgoblin.map.sharedTmux': '共享 tmux',
  'hobgoblin.map.notices': '通知',
  'hobgoblin.map.workspaces': '工作区',
  'audioloop.status': '已在 Google Play 上架',
  'audioloop.tagline': '录制、转换并有序管理音频。',
  'audioloop.description': '在一个专注的 Android 工作流中录制高保真音频、管理项目、转换 PCM 与 WAV 文件、导出结果并播放录音。',
  'audioloop.platformsLabel': 'AudioLoop 支持的平台',
  'audioloop.playAction': '前往 Google Play',
  'audioloop.screenAlt': 'Android 上的 AudioLoop 项目页面',
  'audioloop.caption': '项目集中管理录音、转换结果与导出文件。',
  'audioloop.explore': '了解 AudioLoop',
  'flowlane.status': '原生 macOS 工具',
  'flowlane.tagline': '为每个应用选择连接方式。',
  'flowlane.action': '了解 FlowLane',
  'product.play': '前往 Google Play',
  'bedtimestory.name': '睡前故事机',
  'bedtimestory.status': '亲子故事',
  'bedtimestory.tagline': '先写好睡前故事，再听它读出来。',
  'bedtimestory.description': '家长可以生成中文或英文故事，修改内容，再选择喜欢的声音朗读。',
  'bedtimestory.feature1': '选择 2 到 12 分钟的故事时长',
  'bedtimestory.feature2': '生成音频前先试听音色',
  'bedtimestory.feature3': '在手机上重听保存的故事',
  'bedtimestory.note': '生成故事和朗读需要联网。保存的音频留在本机。',
  'bedtimestory.title': '睡前故事机 — MRongM Studio',
  'bedtimestory.explore': '了解睡前故事机',
  'offlinevoicenotes.name': '离线语音笔记',
  'offlinevoicenotes.status': '离线转写',
  'offlinevoicenotes.tagline': '把录音变成可搜索的笔记。',
  'offlinevoicenotes.description': '随手录下想法，或导入已有的音频文件。转写在手机上完成，无需上传音频。',
  'offlinevoicenotes.feature1': '录音或导入音频',
  'offlinevoicenotes.feature2': '搜索转写内容',
  'offlinevoicenotes.feature3': '导出笔记',
  'offlinevoicenotes.note': '需要兼容的 ARM64 Android 设备和本地语音模型。',
  'offlinevoicenotes.title': '离线语音笔记 — MRongM Studio',
  'offlinevoicenotes.explore': '了解离线语音笔记',
  'parentguide.name': '先稳一步',
  'parentguide.status': '家庭沟通指南',
  'parentguide.tagline': '遇到家庭沟通难题，看看可以怎么说。',
  'parentguide.description': '给成年照护者的离线指南。选择孩子的年龄和日常场景，看看接下来可以怎么说、怎么做。',
  'parentguide.feature1': '按年龄浏览示例',
  'parentguide.feature2': '按关键词查找日常场景',
  'parentguide.feature3': '离线阅读沟通示例',
  'parentguide.note': '仅供日常引导参考。如遇紧急危险，请立即拨打当地紧急电话。',
  'parentguide.title': '先稳一步 — MRongM Studio',
  'parentguide.explore': '了解先稳一步',
  'taskchime.name': '念事',
  'taskchime.status': '语音提醒',
  'taskchime.tagline': '到点读出你写下的提醒。',
  'taskchime.description': '写下要提醒的事，设好时间。念事会用手机的语音引擎按时朗读，离线也能用。',
  'taskchime.feature1': '设置单次提醒',
  'taskchime.feature2': '为日常事项设置重复提醒',
  'taskchime.feature3': '选择播报语言',
  'taskchime.note': '离线播报需要先安装所选语言的语音包。',
  'taskchime.title': '念事 — MRongM Studio',
  'taskchime.explore': '了解念事',
  'product.back': '全部产品',
  'product.privacy': '隐私政策',
  'shutdown.status': 'Android 电源工具',
  'shutdown.tagline': '更便捷地使用电源控制。',
  'shutdown.explore': '了解一键关机',
  'shutdown.description': '通过设备支持的系统服务打开电源控制，并选择需要的操作。',
  'shutdown.feature1': '便捷访问电源控制',
  'shutdown.feature2': '使用 Android 系统权限',
  'shutdown.feature3': '兼容性取决于设备',
  'shutdown.note': '可用操作与所需权限因应用版本和设备而异。关机前请确认设备可以再次开机。',
  'shutdown.open': '前往 Google Play',
  'toybox.status': '玩具主题动作游戏',
  'toybox.tagline': '走进发条玩具的奇妙世界。',
  'toybox.explore': '了解玩具箱大作战',
  'toybox.description': '走进玩具箱世界，遇见木制玩具、积木和发条角色。',
  'toybox.feature1': '玩具箱主题世界',
  'toybox.feature2': '木制与发条角色',
  'toybox.feature3': '动作与趣味探索',
  'toybox.note': '项目已有测试版本；后续可用性可能随开发进度变化。',
  'cycle.status': '个人记账',
  'cycle.tagline': '按自己的账期，记录生活。',
  'cycle.explore': '了解账有期',
  'cycle.description': '记录收入与支出，用适合自己的账期管理日常收支。',
  'cycle.feature1': '自定义账期',
  'cycle.feature2': '查看月度、季度和年度汇总',
  'cycle.feature3': '浏览分类与记账明细',
  'cycle.note': 'Android 应用的账本保存在本机，不与 Web 账号同步。',
  'cycle.open': '打开 Web 应用',
  'timekeeper.status': 'Android 报时工具',
  'timekeeper.tagline': '用适合你的方式听见整点。',
  'timekeeper.explore': '了解整点报时',
  'timekeeper.description': '轻量 Android 报时工具，使用设备的文字转语音服务在整点播报时间。',
  'timekeeper.feature1': '选择 12 小时制或 24 小时制',
  'timekeeper.feature2': '设置静默时段',
  'timekeeper.feature3': '选择报时时区',
  'timekeeper.note': 'Google Play 中的名称为 Hourly Time。准时报时需要 Android 闹钟权限，也受设备设置影响。',
  'timekeeper.open': '前往 Google Play',
  'critter.status': '萌兽合成游戏',
  'critter.name': '萌兽合合乐',
  'critter.tagline': '小小萌兽，合出大惊喜。',
  'critter.explore': '了解萌兽合合乐',
  'critter.description': '放下圆滚滚的森林伙伴，让相同的萌兽碰撞合成，发现新的动物。',
  'critter.feature1': '将相同等级的萌兽合成',
  'critter.feature2': '发现更多森林伙伴',
  'critter.feature3': '在设备上保存游戏进度',
  'critter.note': '游戏可能提供可选的激励广告和应用内购买；相关服务需要网络连接。',
  'critter.open': '前往 Google Play',
  'critter.artAlt': '萌兽合合乐的龙与蜜蜂角色在森林游乐场中',
  'critter.artCaption': '和森林伙伴一起，享受轻松的合成时光。',
  'principles.eyebrow': '我们的构建方式',
  'principles.title': '我们看重什么',
  'principles.lightweight.label': '轻量',
  'principles.lightweight.title': '主动保持精简。',
  'principles.lightweight.body': '任何功能都不会仅凭“听起来很厉害”就获得一席之地。每个产品只专注于它真正要完成的工作。',
  'principles.clear.label': '清晰',
  'principles.clear.title': '一用便懂。',
  'principles.clear.body': '界面通过结构、语言与熟悉的操作自我说明，而不是依赖说明书。',
  'principles.respectful.label': '尊重',
  'principles.respectful.title': '注意力属于你。',
  'principles.respectful.body': '不使用诱导式设计、不制造紧迫感，也不提供嘈杂的默认设置。好软件知道何时退到一旁。',
  'studio.eyebrow': '关于工作室',
  'studio.titleLead': '选择独立，',
  'studio.titleAccent': '出于本意。',
  'studio.body': 'MRongM Studio 是一家小型软件工作室，从最初的问题到最终的交互，对每一个细节负责。',
  'studio.quote': '“用心构建”意味着少一些假设、更短的路径，以及懂得何时退到一旁的软件。',
  'footer.tagline': '独立应用，用心打磨。',
  'footer.copyright': '© 2026 MRongM Studio',
  'footer.backToTop': '返回顶部',
});

const bindingDefinitions = Object.freeze([
  {
    selector: '[data-i18n]',
    keyAttribute: 'data-i18n',
    property: 'textContent',
  },
  {
    selector: '[data-i18n-content]',
    keyAttribute: 'data-i18n-content',
    property: 'content',
  },
  {
    selector: '[data-i18n-aria-label]',
    keyAttribute: 'data-i18n-aria-label',
    property: 'ariaLabel',
  },
  {
    selector: '[data-i18n-alt]',
    keyAttribute: 'data-i18n-alt',
    property: 'alt',
  },
]);

export const resolveLanguage = (value) => (
  SUPPORTED_LANGUAGES.includes(value) ? value : DEFAULT_LANGUAGE
);

export const readStoredLanguage = (storage) => {
  try {
    return resolveLanguage(storage?.getItem(STORAGE_KEY));
  } catch {
    return DEFAULT_LANGUAGE;
  }
};

export const writeStoredLanguage = (storage, value) => {
  const language = resolveLanguage(value);

  try {
    storage?.setItem(STORAGE_KEY, language);
  } catch {
    // The current session still switches when persistent storage is blocked.
  }

  return language;
};

const captureBindings = (root) => bindingDefinitions.flatMap((definition) => (
  [...root.querySelectorAll(definition.selector)].map((element) => ({
    element,
    englishValue: element[definition.property],
    key: element.getAttribute(definition.keyAttribute),
    property: definition.property,
  }))
));

const applyLanguage = (root, bindings, language) => {
  const localizedValues = language === 'zh-CN' ? zhCN : null;

  for (const binding of bindings) {
    binding.element[binding.property] = (
      localizedValues?.[binding.key] ?? binding.englishValue
    );
  }

  root.documentElement.lang = language;

  for (const button of root.querySelectorAll('[data-language]')) {
    button.setAttribute(
      'aria-pressed',
      String(button.dataset.language === language),
    );
  }
};

export const initLanguageSwitcher = (root, storage) => {
  const switcher = root.querySelector('[data-language-switcher]');

  if (!switcher) {
    return null;
  }

  const bindings = captureBindings(root);
  const selectLanguage = (value, persist = true) => {
    const language = resolveLanguage(value);
    applyLanguage(root, bindings, language);

    if (persist) {
      writeStoredLanguage(storage, language);
    }

    return language;
  };

  for (const button of root.querySelectorAll('[data-language]')) {
    button.addEventListener('click', () => {
      selectLanguage(button.dataset.language);
    });
  }

  selectLanguage(readStoredLanguage(storage), false);
  switcher.hidden = false;

  return Object.freeze({ selectLanguage });
};

if (typeof document !== 'undefined') {
  let storage = null;

  try {
    storage = window.localStorage;
  } catch {
    storage = null;
  }

  initLanguageSwitcher(document, storage);
}
