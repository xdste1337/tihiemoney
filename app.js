const STORE_KEY = 'quiet-budget-v1';
const categories = [
  { id: 'home', name: 'Жильё и счета', icon: '⌂', color: '#e8ede7', ink: '#456650' },
  { id: 'food', name: 'Еда', icon: '◉', color: '#f5eadc', ink: '#b67c4b' },
  { id: 'restaurants', name: 'Кафе и доставка', icon: '🍽️', color: '#f5eadc', ink: '#b67c4b' },
  { id: 'transport', name: 'Транспорт', icon: '↗', color: '#e8eaf2', ink: '#667094' },
  { id: 'health', name: 'Аптеки и медицина', icon: '✳', color: '#f4e5e4', ink: '#ae6c66' },
  { id: 'communication', name: 'Связь', icon: '▰', color: '#e7eef0', ink: '#5e8188' },
  { id: 'subscriptions', name: 'Подписки', icon: '◷', color: '#ede8f3', ink: '#827095' },
  { id: 'education', name: 'Учёба', icon: '📚', color: '#e8eaf2', ink: '#667094' },
  { id: 'pets', name: 'Питомцы', icon: '🐾', color: '#e7eef0', ink: '#5e8188' },
  { id: 'shopping', name: 'Покупки', icon: '🛍️', color: '#f5eadc', ink: '#b67c4b' },
  { id: 'debt', name: 'Долги и платежи', icon: '▤', color: '#ede8f3', ink: '#827095' },
  { id: 'gambling', name: 'Азартные сайты', icon: 'Ⅱ', color: '#f4e5e4', ink: '#ae6c66' },
  { id: 'personal', name: 'Личное', icon: '✧', color: '#e7eef0', ink: '#5e8188' },
  { id: 'other', name: 'Другое', icon: '· · ·', color: '#ecece7', ink: '#797d73' }
];
const envelopeIcons = ['🏠', '🧾', '🍽️', '🛒', '🚗', '🚇', '💊', '❤️', '💳', '📚', '🎓', '🎮', '🎁', '✈️', '🐾', '🔧', '🛍️', '💰', '📦', '🎯', '◦'];
const defaultIncomeCategories = [
  { id: 'salary', name: 'Зарплата', icon: '↙', color: '#e8ede7', ink: '#456650' },
  { id: 'scholarship', name: 'Стипендия', icon: '🎓', color: '#e8eaf2', ink: '#667094' },
  { id: 'side-job', name: 'Подработка', icon: '💼', color: '#f5eadc', ink: '#b67c4b' },
  { id: 'gift', name: 'Подарок', icon: '🎁', color: '#f4e5e4', ink: '#ae6c66' },
  { id: 'other-income', name: 'Другое', icon: '＋', color: '#e7eef0', ink: '#5e8188' }
];
const merchantRules = [
  { category: 'gambling', keywords: ['winline', 'win line', 'винлайн', 'caseer', 'кейсер', 'кейсера', 'upgrader', 'апгрейдер', 'skinbro', 'скинбро', 'dinodrop', 'dino drop', 'динодроп', 'case battle', 'casebattle', 'кейс батл', 'кейс баттл', 'fonbet', 'фонбет', 'betboom', 'бетбум', 'pari', 'пари', 'liga stavok', 'лига ставок', 'melbet', 'мелбет', '1xbet', '1хбет', 'csgoroll', 'csgofast', 'hellcase'] },
  { category: 'food', keywords: ['пятерочка', 'pyaterochka', 'магнит', 'magnit', 'дикси', 'dixy', 'перекресток', 'perekrestok', 'лента', 'lenta', 'ашан', 'auchan', 'вкусвилл', 'vkusvill', 'окей', 'окей маркет', 'spar', 'спар', 'metro cash', 'чижик', 'ярче', 'глобус', 'globus', 'монетка', 'победа', 'жизньмарт', 'семишагофф', 'красное белое', 'fix price', 'фикс прайс'] },
  { category: 'restaurants', keywords: ['яндекс еда', 'yandex eats', 'самокат', 'купер', 'купер доставка', 'sbermarket', 'delivery club', 'деливери', 'вкусно и точка', 'ростикс', 'kfc', 'бургер кинг', 'burger king', 'dodo', 'додо пицца', 'теремок', 'кофемания', 'вкусно точка', 'ресторан', 'кафе', 'пиццерия', 'столовая'] },
  { category: 'health', keywords: ['аптека ру', 'аптека.ру', 'здравсити', 'ригла', 'горздрав', '36 6', '36,6', 'аптечный пункт', 'аптека', 'фармация', 'инвитро', 'invitro', 'гемотест', 'gemotest', 'helix', 'хеликс', 'cmd лаборатория', 'клиника', 'медцентр', 'медицинский центр', 'стоматология', 'медицинские услуги'] },
  { category: 'transport', keywords: ['яндекс такси', 'яндекс go', 'yandex go', 'uber', 'ситимобил', 'максим такси', 'такси максим', 'такси', 'мосметро', 'метро москва', 'мосгортранс', 'тройка', 'аэроэкспресс', 'ржд', 'rzd', 'парковка', 'оплата проезда', 'автобус', 'каршеринг', 'делимобиль', 'ситидрайв', 'лукойл', 'lukoil', 'газпромнефть', 'gazpromneft', 'роснефть', 'rosneft', 'татнефть', 'заправка', 'топливо'] },
  { category: 'communication', keywords: ['ростелеком', 'мтс', 'mts', 'билайн', 'beeline', 'мегафон', 'megafon', 'tele2', 't2 mobile', 'yota', 'йота', 'мобильная связь', 'интернет провайдер'] },
  { category: 'subscriptions', keywords: ['яндекс плюс', 'кинопоиск', 'okko', 'окко', 'ivi', 'иви', 'vk музыка', 'vk music', 'spotify', 'apple.com/bill', 'icloud', 'google play', 'youtube premium', 'netflix', 'boosty', 'discord nitro', 'подписка'] },
  { category: 'education', keywords: ['skillbox', 'синергия', 'skyeng', 'скайэнг', 'онлайн школа', 'образовательные услуги', 'обучение', 'учебник', 'курсы'] },
  { category: 'pets', keywords: ['четыре лапы', '4 лапы', 'petshop', 'зоозавр', 'зоомагазин', 'ветклиника', 'ветеринар', 'ветаптека'] },
  { category: 'shopping', keywords: ['wildberries', 'вайлдберриз', 'вб', 'ozon', 'озон', 'яндекс маркет', 'yandex market', 'market.yandex', 'aliexpress', 'алиэкспресс', 'lamoda', 'ламода', 'dns', 'днс', 'м видео', 'мвидео', 'леруа мерлен', 'leroy merlin', 'петрович', 'детский мир', 'кари', 'kari'] },
  { category: 'debt', keywords: ['погашение кредита', 'платеж по кредиту', 'платеж по кредитной карте', 'погашение задолженности', 'оплата займа', 'кредитный платеж'] },
  { category: 'home', keywords: ['жкх', 'коммунальные услуги', 'водоканал', 'электросбыт', 'электроэнергия', 'газоснабжение', 'капремонт', 'управляющая компания', 'домофон'] }
];
const merchantDisplayNames = [
  ['WinLine', ['winline', 'win line', 'винлайн']], ['Caseer', ['caseer', 'кейсер', 'кейсера']], ['Upgrader', ['upgrader', 'апгрейдер']], ['Skinbro', ['skinbro', 'скинбро']], ['DinoDrop', ['dinodrop', 'dino drop', 'динодроп']], ['Кейс Батл', ['case battle', 'casebattle', 'кейс батл', 'кейс баттл']],
  ['Фонбет', ['fonbet', 'фонбет']], ['BetBoom', ['betboom', 'бетбум']], ['Пари', ['pari', 'пари']], ['Лига Ставок', ['liga stavok', 'лига ставок']], ['Melbet', ['melbet', 'мелбет']], ['1xBet', ['1xbet', '1хбет']], ['CSGORoll', ['csgoroll']], ['CSGOFAST', ['csgofast']], ['Hellcase', ['hellcase']],
  ['Пятёрочка', ['пятерочка', 'pyaterochka']], ['Магнит', ['магнит', 'magnit']], ['Дикси', ['дикси', 'dixy']], ['Перекрёсток', ['перекресток', 'perekrestok']], ['Лента', ['лента', 'lenta']], ['Ашан', ['ашан', 'auchan']], ['ВкусВилл', ['вкусвилл', 'vkusvill']], ['Окей', ['окей', 'okay']], ['Spar', ['spar', 'спар']], ['Чижик', ['чижик']], ['Ярче', ['ярче']], ['Глобус', ['глобус', 'globus']], ['Монетка', ['монетка']], ['Победа', ['победа']],
  ['Яндекс Еда', ['яндекс еда', 'yandex eats']], ['Самокат', ['самокат']], ['Купер', ['купер']], ['Вкусно — и точка', ['вкусно и точка', 'вкусно точка']], ['Ростикс', ['ростикс']], ['KFC', ['kfc']], ['Бургер Кинг', ['бургер кинг', 'burger king']], ['Додо Пицца', ['dodo', 'додо пицца']], ['Теремок', ['теремок']],
  ['Аптека.ру', ['аптека ру', 'аптека.ру']], ['Ригла', ['ригла']], ['Горздрав', ['горздрав']], ['Здравсити', ['здравсити']], ['Инвитро', ['инвитро', 'invitro']], ['Гемотест', ['гемотест', 'gemotest']], ['Хеликс', ['хеликс', 'helix']], ['Яндекс Такси', ['яндекс такси', 'яндекс go', 'yandex go']], ['РЖД', ['ржд', 'rzd']], ['Лукойл', ['лукойл', 'lukoil']], ['Газпромнефть', ['газпромнефть', 'gazpromneft']], ['Роснефть', ['роснефть', 'rosneft']],
  ['Wildberries', ['wildberries', 'вайлдберриз']], ['Ozon', ['ozon', 'озон']], ['Яндекс Маркет', ['яндекс маркет', 'yandex market']], ['DNS', ['dns', 'днс']], ['М.Видео', ['м видео', 'мвидео']], ['Яндекс Плюс', ['яндекс плюс']], ['Кинопоиск', ['кинопоиск']], ['Ростелеком', ['ростелеком']], ['МТС', ['мтс', 'mts']], ['Билайн', ['билайн', 'beeline']], ['МегаФон', ['мегафон', 'megafon']], ['Четыре лапы', ['четыре лапы', '4 лапы']]
];
const defaults = { entries: [], envelopes: categories.map((category) => ({ ...category })), budgets: Object.fromEntries(categories.map((c) => [c.id, 0])), incomeCategories: defaultIncomeCategories.map((category) => ({ ...category })), categoryRules: [], tolerancePercent: 5, plan: '', protectedReason: '', debts: [], incomeSchedules: [], expenseSchedules: [], savingsGoals: [], reminderDays: 3, reminderSent: {}, incomeReminderSent: {}, expenseReminderSent: {}, importedKeys: [] };
let state = loadState();
let entryKind = 'expense';
let showAllEntries = false;
let timerInterval = null;
let timerSeconds = 15 * 60;
let toastTimeout = null;
let editingDebtId = null;
let editingExpenseScheduleId = null;
let cloudUser = null;
let cloudSnapshotAt = null;
let cloudDirty = false;
let cloudTimer = null;
if (migrateImportedStatementEntries()) persist();

const $ = (selector) => document.querySelector(selector);
const dialog = (id) => document.getElementById(id);
const rubles = (amount) => new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 }).format(amount || 0).replace(/\u00a0/g, ' ');
const monthKey = (date = new Date()) => `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
function applyTheme() { const dark = state.theme === 'dark'; document.documentElement.dataset.theme = dark ? 'dark' : 'light'; $('#theme-color-meta').content = dark ? '#151215' : '#fffdfd'; }

function mergeDefaultEnvelopes(savedEnvelopes) {
  const result = Array.isArray(savedEnvelopes) && savedEnvelopes.length ? savedEnvelopes.map((item) => ({ ...item })) : categories.map((item) => ({ ...item }));
  const ids = new Set(result.map((item) => item.id)); const missing = categories.filter((item) => !ids.has(item.id)).map((item) => ({ ...item }));
  if (missing.length) { const insertAt = Math.max(0, result.findIndex((item) => item.id === 'personal' || item.id === 'other')); result.splice(insertAt, 0, ...missing); }
  return result;
}
function loadState() {
  try {
    const saved = window.BudgetStorage.load(STORE_KEY);
    if (!saved || typeof saved !== 'object') return structuredClone(defaults);
    return { ...structuredClone(defaults), ...saved, envelopes: mergeDefaultEnvelopes(saved.envelopes), incomeCategories: Array.isArray(saved.incomeCategories) && saved.incomeCategories.length ? saved.incomeCategories : defaultIncomeCategories.map((category) => ({ ...category })), budgets: { ...defaults.budgets, ...(saved.budgets || {}) }, categoryRules: Array.isArray(saved.categoryRules) ? saved.categoryRules : [], entries: Array.isArray(saved.entries) ? saved.entries : [], debts: Array.isArray(saved.debts) ? saved.debts : [], incomeSchedules: Array.isArray(saved.incomeSchedules) ? saved.incomeSchedules : [], expenseSchedules: Array.isArray(saved.expenseSchedules) ? saved.expenseSchedules : [], savingsGoals: Array.isArray(saved.savingsGoals) ? saved.savingsGoals : [], importedKeys: Array.isArray(saved.importedKeys) ? saved.importedKeys : [], reminderSent: saved.reminderSent || {}, incomeReminderSent: saved.incomeReminderSent || {}, expenseReminderSent: saved.expenseReminderSent || {} };
  } catch { return structuredClone(defaults); }
}
function persist() {
  window.BudgetStorage.save(STORE_KEY, state);
  if (cloudUser) { cloudDirty = true; clearTimeout(cloudTimer); cloudTimer = setTimeout(() => syncCloudNow(false), 900); }
}
const APPWRITE_CONFIG_KEY = 'quiet-budget-appwrite-config';
function readAppwriteConfig() {
  try { return { ...(window.APPWRITE_CONFIG || {}), ...(JSON.parse(localStorage.getItem(APPWRITE_CONFIG_KEY) || '{}')) }; }
  catch { return { ...(window.APPWRITE_CONFIG || {}) }; }
}
function cloudReady() { return window.CloudSync.isConfigured(); }
function cloudStatus(message) { $('#account-status').textContent = message; }
function hasLocalData() {
  const customizedCategories = JSON.stringify(state.envelopes) !== JSON.stringify(defaults.envelopes) || JSON.stringify(state.incomeCategories) !== JSON.stringify(defaults.incomeCategories);
  return state.entries.length > 0 || state.debts.length > 0 || state.incomeSchedules.length > 0 || state.expenseSchedules.length > 0 || state.savingsGoals.length > 0 || state.categoryRules.length > 0 || state.plan || state.protectedReason || customizedCategories || Object.values(state.budgets).some(Boolean);
}
function showCloudAccount() {
  const config = readAppwriteConfig(); window.CloudSync.configure(config);
  $('#appwrite-endpoint').value = config.endpoint || ''; $('#appwrite-project').value = config.projectId || '';
  $('#appwrite-database').value = config.databaseId || ''; $('#appwrite-table').value = config.tableId || '';
  $('#account-setup').classList.toggle('hidden', cloudReady());
  $('#account-auth').classList.toggle('hidden', Boolean(cloudUser) || !cloudReady());
  $('#account-connected').classList.toggle('hidden', !cloudUser);
  cloudStatus(cloudUser ? `Вошли как ${cloudUser.email}. ${cloudDirty ? 'Есть несинхронизированные изменения.' : 'Синхронизация включена.'}` : cloudReady() ? 'Параметры сервера настроены. Войди или создай аккаунт.' : 'Сначала нужны публичные ID проекта Appwrite.');
  if (!dialog('account-dialog').open) dialog('account-dialog').showModal();
}
function applyCloudState(snapshot) {
  if (!snapshot || typeof snapshot !== 'object' || !Array.isArray(snapshot.entries)) throw new Error('В облаке сохранены данные неизвестного формата.');
  state = { ...structuredClone(defaults), ...snapshot, envelopes: mergeDefaultEnvelopes(snapshot.envelopes), incomeCategories: Array.isArray(snapshot.incomeCategories) && snapshot.incomeCategories.length ? snapshot.incomeCategories : structuredClone(defaults.incomeCategories), budgets: { ...defaults.budgets, ...(snapshot.budgets || {}) } };
  const migrated = migrateImportedStatementEntries();
  window.BudgetStorage.save(STORE_KEY, state); render();
  return migrated;
}
async function pullCloudState(row = null) {
  if (!cloudUser) return;
  const latest = row || await window.CloudSync.getRow(cloudUser.$id);
  if (!latest) { cloudStatus('В облаке пока нет снимка бюджета.'); return false; }
  const migrated = applyCloudState(await window.CloudSync.parseSnapshot(latest)); cloudSnapshotAt = latest.$updatedAt; cloudDirty = migrated;
  cloudStatus(`Загружено из облака${migrated ? ' · категории выписки обновлены' : ''} · ${new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(latest.$updatedAt))}`);
  if (migrated) { clearTimeout(cloudTimer); cloudTimer = setTimeout(() => syncCloudNow(false), 900); }
  return true;
}
async function uploadCloudState(force = false) {
  if (!cloudUser) return;
  const row = await window.CloudSync.getRow(cloudUser.$id);
  if (!row) {
    const created = await window.CloudSync.createRow(cloudUser.$id, state); cloudSnapshotAt = created.$updatedAt; cloudDirty = false; cloudStatus('Данные этого устройства сохранены в облаке.'); return;
  }
  if (!force && cloudSnapshotAt && row.$updatedAt !== cloudSnapshotAt) {
    cloudStatus('На другом устройстве данные менялись. Выбери версию перед синхронизацией.'); return;
  }
  const updated = await window.CloudSync.updateRow(cloudUser.$id, state); cloudSnapshotAt = updated.$updatedAt; cloudDirty = false;
  cloudStatus(`Синхронизировано · ${new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short' }).format(new Date(updated.$updatedAt))}`);
}
async function syncCloudNow(askOnConflict = true) {
  if (!cloudUser || !navigator.onLine) { if (cloudUser) cloudStatus('Нет сети. Изменения сохранены на устройстве и ждут синхронизации.'); return; }
  try {
    const row = await window.CloudSync.getRow(cloudUser.$id);
    if (!row) { await uploadCloudState(true); return; }
    if (!cloudSnapshotAt) {
      if (!hasLocalData()) { await pullCloudState(row); return; }
      if (askOnConflict && confirm('Нашёл данные в облаке и на этом устройстве. ОК — загрузить облачную копию. Отмена — оставить данные устройства и пока ничего не перезаписывать.')) await pullCloudState(row);
      else cloudStatus('Выбери «Записать данные этого устройства», если хочешь заменить ими облачную копию.');
      return;
    }
    if (row.$updatedAt !== cloudSnapshotAt) {
      if (!cloudDirty) { await pullCloudState(row); return; }
      cloudStatus('Есть изменения на нескольких устройствах.');
      if (askOnConflict && confirm('На сервере появились более новые данные. ОК — загрузить их на это устройство. Отмена — пока оставить обе версии и выбрать вручную.')) await pullCloudState(row);
      return;
    }
    if (cloudDirty || !cloudSnapshotAt) await uploadCloudState(true);
    else cloudStatus('Все данные синхронизированы.');
  } catch (error) { cloudStatus(`Не удалось синхронизировать: ${error.message || 'ошибка сети'}`); }
}
async function finishCloudLogin() {
  cloudUser = await window.CloudSync.currentUser(); if (!cloudUser) throw new Error('Не удалось создать сессию Appwrite.');
  $('#account-button').textContent = 'Аккаунт ·'; $('#account-setup').classList.add('hidden'); $('#account-auth').classList.add('hidden'); $('#account-connected').classList.remove('hidden');
  const row = await window.CloudSync.getRow(cloudUser.$id);
  if (row) {
    if (!hasLocalData()) await pullCloudState(row);
    else if (confirm('Нашёл данные в облаке и на этом устройстве. ОК — заменить данные устройства облачной копией. Отмена — сохранить данные устройства в аккаунте.')) await pullCloudState(row);
    else { cloudSnapshotAt = row.$updatedAt; await uploadCloudState(true); }
  } else { cloudSnapshotAt = null; await uploadCloudState(true); }
  showCloudAccount();
}
async function initialiseCloudSession() {
  window.CloudSync.configure(readAppwriteConfig()); if (!cloudReady()) return;
  try { cloudUser = await window.CloudSync.currentUser(); if (cloudUser) { $('#account-button').textContent = 'Аккаунт ·'; cloudStatus(`Вошли как ${cloudUser.email}. Нажми «Синхронизировать», чтобы сверить устройства.`); } }
  catch { /* An account can be opened later from the account button. */ }
}
function monthEntries() { return state.entries.filter((entry) => monthKey(new Date(entry.date)) === monthKey()); }
function currentTotals() {
  return monthEntries().reduce((totals, entry) => { if (!entry.ignored && Object.hasOwn(totals, entry.kind)) totals[entry.kind] += Number(entry.amount) || 0; return totals; }, { income: 0, expense: 0, saving: 0, withdrawal: 0 });
}
function currentWeek() {
  const entries = [...state.entries].filter((entry) => !entry.ignored).sort((a, b) => new Date(a.date) - new Date(b.date));
  const starts = entries.filter((entry) => entry.kind === 'income' && entry.weekStart);
  if (!starts.length) return null;
  let carry = 0;
  let current = null;
  starts.forEach((start, index) => {
    const next = starts[index + 1];
    const cycleEntries = entries.filter((entry) => (entry.date > start.date || entry.id === start.id) && (!next || entry.date < next.date));
    const income = Number(start.amount) || 0;
    const expenses = cycleEntries.filter((entry) => entry.kind === 'expense' || entry.kind === 'saving').reduce((sum, entry) => sum + Number(entry.amount || 0), 0);
    const base = income + carry;
    current = { start, income, expenses, base, remaining: base - expenses };
    carry = current.remaining;
  });
  return current;
}
function expenseCategories() { return state.envelopes; }
function categoryFor(id, kind = 'expense') { const pool = kind === 'income' ? state.incomeCategories : expenseCategories(); return pool.find((item) => item.id === id) || (kind === 'income' ? state.incomeCategories.find((item) => item.id === 'other-income') : expenseCategories().find((item) => item.id === 'other')) || pool[0] || categories.at(-1); }
function normalizedRuleText(value) { return String(value || '').toLocaleLowerCase('ru-RU').replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ' ').trim(); }
function containsMerchantPhrase(text, phrase) { const haystack = ` ${normalizedRuleText(text)} `; const needle = ` ${normalizedRuleText(phrase)} `; return haystack.includes(needle); }
function matchCategoryRule(description) {
  const text = normalizedRuleText(description);
  const personalRule = [...state.categoryRules].sort((a, b) => normalizedRuleText(b.keyword).length - normalizedRuleText(a.keyword).length).find((rule) => {
    const keyword = normalizedRuleText(rule.keyword);
    return keyword.length >= 3 && text.includes(keyword) && expenseCategories().some((category) => category.id === rule.category);
  });
  if (personalRule) return personalRule;
  for (const group of merchantRules) {
    if (!expenseCategories().some((category) => category.id === group.category)) continue;
    const keyword = [...group.keywords].sort((a, b) => normalizedRuleText(b).length - normalizedRuleText(a).length).find((item) => normalizedRuleText(item).length >= 3 && containsMerchantPhrase(text, item));
    if (keyword) return { id: `merchant-${group.category}`, category: group.category, keyword, builtIn: true };
  }
  return null;
}
function migrateImportedStatementEntries() {
  let changed = false;
  for (const entry of state.entries) {
    if (!entry.imported || entry.kind !== 'expense' || entry.category !== 'other') continue;
    const rule = matchCategoryRule(entry.note);
    if (!rule) continue;
    entry.category = rule.category; entry.categoryRuleId = rule.id; changed = true;
  }
  return changed;
}
function matchIncomeCategory(description) {
  const text = normalizedRuleText(description);
  const byName = state.incomeCategories.find((category) => category.id !== 'other-income' && normalizedRuleText(category.name).length >= 3 && containsMerchantPhrase(text, category.name));
  if (byName) return byName;
  const aliases = { salary: ['заработная плата', 'зарплата', 'зарплаты', 'salary', 'payroll'], scholarship: ['стипендия', 'стипендии', 'scholarship', 'stipend'], 'side-job': ['подработка', 'подработку', 'фриланс', 'freelance', 'самозанятый', 'вознаграждение'], gift: ['подарок', 'подарка', 'gift'] };
  return state.incomeCategories.find((category) => (aliases[category.id] || []).some((keyword) => containsMerchantPhrase(text, keyword))) || null;
}
function cleanStatementDescription(value) {
  const original = String(value || '').replace(/[\u0000-\u001f]+/g, ' ').replace(/\s+/g, ' ').trim();
  if (!original) return '';
  const normalized = normalizedRuleText(original);
  const known = merchantDisplayNames.flatMap(([label, aliases]) => aliases.map((alias) => ({ label, alias }))).sort((a, b) => normalizedRuleText(b.alias).length - normalizedRuleText(a.alias).length).find((item) => containsMerchantPhrase(normalized, item.alias));
  if (known) return known.label;
  const firstPart = original.split(/\s*(?:[;|\n]+|\/\/\s*)\s*/).map((part) => part.trim()).find(Boolean) || original;
  const cleaned = firstPart
    .replace(/^(?:(?:покупка|оплата(?: по карте)?|списание(?: по карте)?|операция(?: по карте)?|перевод|card purchase|purchase|payment|pos purchase)\s*[:#№—-]?\s*)+/i, '')
    .replace(/\b(?:mcc|мсс|rrn|arn|auth|authorization|код авторизации|номер операции|reference|ref)\s*[:#№—-]?\s*[\p{L}\d*-]{3,}/giu, ' ')
    .replace(/\b(?:карта|card)\s*[хx*•-]*\s*\d{4,}\b/giu, ' ')
    .replace(/\b\d{8,}\b/g, ' ')
    .replace(/\b(?:ru|rus|russia|moscow|москва)\b/gi, ' ')
    .replace(/\s+/g, ' ').replace(/^[\s,;|:/—-]+|[\s,;|:/—-]+$/g, '').trim();
  return cleaned.length > 64 ? `${cleaned.slice(0, 61).trim()}…` : cleaned;
}
function iconStyle(category) { return `background:${category.color};color:${category.ink}`; }
function render() {
  const totals = currentTotals();
  applyTheme();
  const balance = totals.income - totals.expense - totals.saving + totals.withdrawal;
  $('#today-label').textContent = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(new Date()).toUpperCase();
  $('#balance-value').textContent = rubles(balance);
  $('#income-total').textContent = rubles(totals.income);
  $('#expense-total').textContent = rubles(totals.expense);
  const gamblingEntries = monthEntries().filter((entry) => entry.kind === 'expense' && entry.category === 'gambling' && !entry.ignored);
  $('#gambling-total').textContent = rubles(gamblingEntries.reduce((sum, entry) => sum + (Number(entry.amount) || 0), 0));
  const gamblingCount = gamblingEntries.length; const gamblingNoun = gamblingCount % 10 === 1 && gamblingCount % 100 !== 11 ? 'операция' : gamblingCount % 10 >= 2 && gamblingCount % 10 <= 4 && (gamblingCount % 100 < 12 || gamblingCount % 100 > 14) ? 'операции' : 'операций';
  $('#gambling-count').textContent = gamblingCount ? `${gamblingCount} ${gamblingNoun}` : 'Пока нет операций';
  const progress = totals.income > 0 ? Math.min(100, Math.max(0, totals.expense / totals.income * 100)) : 0;
  $('#balance-progress').style.width = `${progress}%`;
  renderWeekly();
  renderIncomeSchedules();
  renderExpenseSchedules();
  renderSavingsGoals();
  renderEnvelopes();
  renderDebts();
  renderTransactions();
  $('#privacy-note-text').textContent = cloudUser ? 'Данные синхронизируются с твоим аккаунтом Appwrite. Управлять синхронизацией можно через «Аккаунт».' : 'Твои записи хранятся только в этом браузере. Никто больше их не видит.';
  if ('Notification' in window && Notification.permission === 'granted') $('#notification-status').textContent = 'Напомним о скором платеже, когда приложение открыто';
  checkDebtReminders();
  checkIncomeReminders();
  checkExpenseReminders();
}
function renderEnvelopes() {
  const holder = $('#envelopes');
  holder.replaceChildren();
  for (const category of expenseCategories()) {
    const spent = monthEntries().filter((entry) => !entry.ignored && entry.kind === 'expense' && entry.category === category.id).reduce((sum, entry) => sum + Number(entry.amount), 0);
    const limit = Number(state.budgets[category.id]) || 0;
    const percent = limit > 0 ? Math.min(100, spent / limit * 100) : 0;
    const card = document.createElement('article');
    card.className = 'envelope';
    const top = document.createElement('div'); top.className = 'envelope-top';
    const name = document.createElement('div'); name.className = 'envelope-name';
    const icon = document.createElement('span'); icon.className = 'envelope-icon'; icon.setAttribute('style', iconStyle(category)); icon.textContent = category.icon || '◦';
    const label = document.createElement('span'); label.textContent = category.name;
    name.append(icon, label); top.append(name);
    const overBy = Math.max(0, spent - limit);
    const withinTolerance = limit > 0 && spent > limit && spent <= limit * (1 + (Number(state.tolerancePercent) || 0) / 100);
    const nearLimit = limit > 0 && spent >= limit * .9 && spent <= limit;
    const amount = document.createElement('div'); amount.className = 'envelope-amount'; amount.textContent = limit ? `${rubles(Math.max(0, limit - spent))} осталось` : rubles(spent);
    const caption = document.createElement('div'); caption.className = 'envelope-caption';
    caption.textContent = !limit ? 'Потрачено · лимит не задан' : withinTolerance ? `Превышено на ${rubles(overBy)} · в допуске` : spent > limit ? `Превышено на ${rubles(overBy)} · выше допуска` : nearLimit ? `${rubles(spent)} из ${rubles(limit)} · близко к лимиту` : `${rubles(spent)} из ${rubles(limit)} потрачено`;
    const track = document.createElement('div'); track.className = 'mini-track'; const fill = document.createElement('span'); fill.style.width = `${percent}%`; fill.style.background = spent > limit ? (withinTolerance ? '#c29d50' : '#d78a60') : nearLimit ? '#c29d50' : category.ink; track.append(fill);
    card.append(top, amount, caption, track); holder.append(card);
  }
}
function renderTransactions() {
  const holder = $('#transactions'); holder.replaceChildren();
  renderHistoryMonthOptions();
  const selectedMonth = $('#history-month').value || monthKey();
  const entries = state.entries.filter((entry) => monthKey(new Date(entry.date)) === selectedMonth).sort((a, b) => new Date(b.date) - new Date(a.date));
  renderHistorySummary(entries, selectedMonth);
  const visible = entries;
  if (!visible.length) {
    const empty = document.createElement('div'); empty.className = 'empty-state';
    empty.textContent = 'Здесь появятся записи. Начни с дохода или первой покупки.'; holder.append(empty); return;
  }
  for (const entry of visible) {
    const transactionKind = entry.kind === 'income' || entry.kind === 'saving' || entry.kind === 'withdrawal' ? 'income' : 'expense';
    const category = categoryFor(entry.category, transactionKind);
    const row = document.createElement('div'); row.className = 'transaction-row';
    const icon = document.createElement('span'); icon.className = 'transaction-icon'; icon.setAttribute('style', iconStyle(category)); icon.textContent = category.icon;
    const description = document.createElement('div'); description.className = 'transaction-description';
    const title = document.createElement('b'); title.textContent = entry.note || category.name;
    const date = document.createElement('small'); date.textContent = `${entry.ignored ? 'Не входит в итоги' : category.name} · ${new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(new Date(entry.date))}`;
    description.append(title, date);
    const sign = entry.kind === 'income' || entry.kind === 'withdrawal' ? '+' : '−';
    const titleText = entry.kind === 'saving' ? 'Отложено' : entry.kind === 'withdrawal' ? 'Возврат из накоплений' : category.name;
    if (!entry.note) title.textContent = titleText;
    const amount = document.createElement('span'); amount.className = `transaction-amount ${entry.kind === 'income' || entry.kind === 'withdrawal' ? 'income' : 'expense'}`; amount.textContent = `${sign}${rubles(entry.amount)}`;
    row.append(icon, description, amount);
    if (entry.kind === 'income' || entry.kind === 'expense') { const edit = document.createElement('button'); edit.type = 'button'; edit.className = 'transaction-edit-button'; edit.textContent = '···'; edit.setAttribute('aria-label', 'Изменить категорию'); edit.addEventListener('click', () => openEditEntry(entry.id)); row.append(edit); }
    holder.append(row);
  }
}
function renderHistoryMonthOptions() {
  const select = $('#history-month'); const months = new Set([monthKey(), ...state.entries.map((entry) => monthKey(new Date(entry.date)))]);
  const selected = select.value || monthKey(); select.replaceChildren();
  [...months].sort().reverse().forEach((key) => { const [year, month] = key.split('-').map(Number); const option = document.createElement('option'); option.value = key; option.textContent = new Intl.DateTimeFormat('ru-RU', { month: 'long', year: 'numeric' }).format(new Date(year, month - 1, 1)); select.append(option); });
  select.value = months.has(selected) ? selected : monthKey();
}
function renderHistorySummary(entries, selectedMonth) {
  const totals = entries.reduce((sum, entry) => { if (!entry.ignored && Object.hasOwn(sum, entry.kind)) sum[entry.kind] += Number(entry.amount) || 0; return sum; }, { income: 0, expense: 0, saving: 0, withdrawal: 0 });
  const holder = $('#history-summary'); holder.replaceChildren();
  const pairs = [['Доходы', totals.income], ['Расходы', totals.expense], ['В накопления', totals.saving], ['Баланс', totals.income - totals.expense - totals.saving + totals.withdrawal]];
  pairs.forEach(([label, amount]) => { const item = document.createElement('div'); const caption = document.createElement('small'); caption.textContent = label; const value = document.createElement('b'); value.textContent = rubles(amount); item.append(caption, value); holder.append(item); });
}
function renderWeekly() {
  const week = currentWeek();
  if (!week) {
    $('#week-range').textContent = 'Ещё не началась'; $('#week-income').textContent = rubles(0); $('#week-expense').textContent = rubles(0); $('#week-remaining').textContent = rubles(0);
    $('#week-hint').textContent = 'Добавь поступление и отметь начало денежной недели.'; return;
  }
  const startDate = new Date(week.start.date);
  $('#week-range').textContent = `С ${new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(startDate)}`;
  $('#week-income').textContent = rubles(week.income);
  $('#week-expense').textContent = rubles(week.expenses);
  $('#week-remaining').textContent = rubles(week.remaining);
  const carry = week.base - week.income;
  $('#week-hint').textContent = week.remaining < 0 ? `Потрачено сверх недельного плана на ${rubles(Math.abs(week.remaining))}; разница учтётся в следующем цикле.` : carry > 0 ? `Включая ${rubles(carry)} переноса с прошлой недели. Остаток переносится дальше.` : carry < 0 ? `Учтено ${rubles(Math.abs(carry))} превышения прошлой недели.` : 'Неиспользованный остаток переносится дальше.';
}
function renderIncomeSchedules() {
  const holder = $('#income-schedule-list'); holder.replaceChildren();
  const schedules = [...state.incomeSchedules].sort((a, b) => a.nextDate.localeCompare(b.nextDate));
  if (!schedules.length) { const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = 'Добавь стипендию, зарплату, подработку или другое регулярное поступление.'; holder.append(empty); return; }
  for (const schedule of schedules) {
    const card = document.createElement('article'); card.className = 'income-card';
    const category = categoryFor(schedule.category, 'income');
    const icon = document.createElement('span'); icon.className = 'income-card-icon'; icon.setAttribute('style', iconStyle(category)); icon.textContent = category.icon || '＋';
    const info = document.createElement('div'); info.className = 'income-card-info'; const title = document.createElement('b'); title.textContent = schedule.name;
    const days = daysUntil(schedule.nextDate);
    const timing = document.createElement('small'); timing.textContent = days < 0 ? `Ожидалось ${Math.abs(days)} дн. назад · ${formatDate(schedule.nextDate)}` : days === 0 ? `Ожидается сегодня · ${formatDate(schedule.nextDate)}` : `Через ${days} дн. · ${formatDate(schedule.nextDate)}`;
    info.append(title, timing);
    const amount = document.createElement('strong'); amount.className = 'income-card-amount'; amount.textContent = rubles(schedule.amount);
    const top = document.createElement('div'); top.className = 'income-card-top'; top.append(icon, info, amount);
    const actions = document.createElement('div'); actions.className = 'income-card-actions';
    const edit = document.createElement('button'); edit.type = 'button'; edit.className = 'text-button'; edit.textContent = 'Изменить'; edit.addEventListener('click', () => openIncomeSchedule(schedule));
    const received = document.createElement('button'); received.type = 'button'; received.className = 'primary-button'; received.textContent = 'Получено'; received.addEventListener('click', () => openIncomeReceived(schedule));
    actions.append(edit, received); card.append(top, actions); holder.append(card);
  }
}
function renderExpenseSchedules() {
  const holder = $('#expense-schedule-list'); holder.replaceChildren();
  const schedules = [...state.expenseSchedules].sort((a, b) => a.nextDate.localeCompare(b.nextDate));
  if (!schedules.length) { const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = 'Добавь связь, проездной или другой повторяющийся платёж.'; holder.append(empty); return; }
  for (const schedule of schedules) {
    const card = document.createElement('article'); card.className = 'income-card';
    const category = categoryFor(schedule.category, 'expense');
    const top = document.createElement('div'); top.className = 'income-card-top'; const icon = document.createElement('span'); icon.className = 'income-card-icon'; icon.setAttribute('style', iconStyle(category)); icon.textContent = category.icon || '◦';
    const info = document.createElement('div'); info.className = 'income-card-info'; const title = document.createElement('b'); title.textContent = schedule.name;
    const days = daysUntil(schedule.nextDate); const timing = document.createElement('small'); timing.textContent = days < 0 ? `Просрочено на ${Math.abs(days)} дн. · ${formatDate(schedule.nextDate)}` : days === 0 ? `Оплатить сегодня · ${formatDate(schedule.nextDate)}` : `Через ${days} дн. · ${formatDate(schedule.nextDate)}`;
    info.append(title, timing); const amount = document.createElement('strong'); amount.className = 'income-card-amount'; amount.style.color = '#bb704d'; amount.textContent = rubles(schedule.amount); top.append(icon, info, amount);
    const actions = document.createElement('div'); actions.className = 'income-card-actions';
    const edit = document.createElement('button'); edit.type = 'button'; edit.className = 'text-button'; edit.textContent = 'Изменить'; edit.addEventListener('click', () => openExpenseSchedule(schedule));
    const paid = document.createElement('button'); paid.type = 'button'; paid.className = 'primary-button'; paid.textContent = 'Оплачено'; paid.addEventListener('click', () => recordScheduledExpense(schedule));
    actions.append(edit, paid); card.append(top, actions); holder.append(card);
  }
}
function goalSaved(goalId) { return state.entries.filter((entry) => entry.goalId === goalId && !entry.ignored).reduce((sum, entry) => sum + (entry.kind === 'saving' ? Number(entry.amount) : entry.kind === 'withdrawal' ? -Number(entry.amount) : 0), 0); }
function renderSavingsGoals() {
  const holder = $('#savings-goals-list'); holder.replaceChildren();
  if (!state.savingsGoals.length) { const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = 'Создай цель и откладывай посильные суммы, когда получается.'; holder.append(empty); return; }
  for (const goal of state.savingsGoals) {
    const saved = Math.max(0, goalSaved(goal.id)); const target = Number(goal.target) || 0; const card = document.createElement('article'); card.className = 'income-card';
    const top = document.createElement('div'); top.className = 'income-card-top'; const icon = document.createElement('span'); icon.className = 'income-card-icon'; icon.textContent = '✧';
    const info = document.createElement('div'); info.className = 'income-card-info'; const name = document.createElement('b'); name.textContent = goal.name; const remaining = document.createElement('small'); remaining.textContent = `${rubles(saved)} из ${rubles(target)} · осталось ${rubles(Math.max(0, target - saved))}`; info.append(name, remaining);
    const edit = document.createElement('button'); edit.type = 'button'; edit.className = 'text-button'; edit.textContent = '···'; edit.addEventListener('click', () => openSavingsGoal(goal)); top.append(icon, info, edit);
    const track = document.createElement('div'); track.className = 'mini-track'; const fill = document.createElement('span'); fill.style.width = `${target ? Math.min(100, saved / target * 100) : 0}%`; fill.style.background = '#64896a'; track.append(fill);
    const actions = document.createElement('div'); actions.className = 'income-card-actions';
    const add = document.createElement('button'); add.type = 'button'; add.className = 'primary-button'; add.textContent = 'Отложить'; add.addEventListener('click', () => openSavingsContribution(goal, 'saving'));
    const take = document.createElement('button'); take.type = 'button'; take.className = 'text-button'; take.textContent = 'Вернуть часть'; take.disabled = saved <= 0; take.addEventListener('click', () => openSavingsContribution(goal, 'withdrawal'));
    actions.append(take, add); card.append(top, track, actions); holder.append(card);
  }
}
function renderDebts() {
  const holder = $('#debt-list'); holder.replaceChildren();
  const debts = [...state.debts].sort((a, b) => (a.dueDate || '9999').localeCompare(b.dueDate || '9999'));
  if (!debts.length) {
    const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = 'Добавь долг или кредит, чтобы видеть остаток и ближайший платёж.'; holder.append(empty); return;
  }
  for (const debt of debts) {
    const card = document.createElement('article'); card.className = 'debt-card';
    const top = document.createElement('div'); top.className = 'debt-card-top';
    const symbol = document.createElement('span'); symbol.className = 'debt-symbol'; symbol.textContent = '₽';
    const title = document.createElement('div'); title.className = 'debt-title'; const name = document.createElement('b'); name.textContent = debt.name;
    const planned = document.createElement('small'); planned.textContent = debt.payment ? `Плановый платёж ${rubles(debt.payment)}` : 'Плановый платёж не указан'; title.append(name, planned);
    const balance = document.createElement('span'); balance.className = 'debt-balance'; balance.textContent = rubles(debt.balance);
    top.append(symbol, title, balance);
    const bottom = document.createElement('div'); bottom.className = 'debt-card-bottom'; const due = document.createElement('span'); due.className = 'debt-due';
    if (Number(debt.balance) <= 0) { due.textContent = 'Погашен'; }
    else if (debt.dueDate) {
      const days = daysUntil(debt.dueDate);
      due.classList.toggle('overdue', days < 0);
      due.textContent = days < 0 ? `Просрочено на ${Math.abs(days)} дн. · ${formatDate(debt.dueDate)}` : days === 0 ? 'Платёж сегодня' : `Следующий платёж: ${formatDate(debt.dueDate)}${days <= debt.reminderDays ? ' · скоро' : ''}`;
    } else due.textContent = 'Дата платежа не задана';
    bottom.append(due);
    const edit = document.createElement('button'); edit.type = 'button'; edit.className = 'secondary-button debt-edit-button'; edit.textContent = 'Изменить'; edit.addEventListener('click', () => openDebtEditor(debt)); bottom.append(edit);
    if (Number(debt.balance) > 0) { const pay = document.createElement('button'); pay.type = 'button'; pay.className = 'secondary-button'; pay.textContent = 'Записать платёж'; pay.addEventListener('click', () => openDebtPayment(debt)); bottom.append(pay); }
    card.append(top, bottom); holder.append(card);
  }
}
function formatDate(value) { return new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(new Date(`${value}T00:00:00`)); }
function daysUntil(value) { const today = new Date(); today.setHours(0, 0, 0, 0); const due = new Date(`${value}T00:00:00`); return Math.round((due - today) / 86400000); }
function checkDebtReminders() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  for (const debt of state.debts) {
    if (!debt.dueDate || Number(debt.balance) <= 0) continue;
    const days = daysUntil(debt.dueDate); const key = `${debt.id}:${debt.dueDate}`;
    if (days <= Number(debt.reminderDays ?? state.reminderDays) && !state.reminderSent[key]) {
      const sent = sendBrowserNotification(days < 0 ? 'Платёж просрочен' : 'Скоро платёж по долгу', `${debt.name}${debt.payment ? ` · ${rubles(debt.payment)}` : ''} · ${days < 0 ? `просрочено ${Math.abs(days)} дн.` : days === 0 ? 'срок сегодня' : `через ${days} дн.`}`);
      if (sent) { state.reminderSent[key] = new Date().toISOString(); persist(); }
    }
  }
}
function checkIncomeReminders() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  for (const schedule of state.incomeSchedules) {
    const days = daysUntil(schedule.nextDate); const key = `${schedule.id}:${schedule.nextDate}`;
    if (days <= Number(schedule.reminderDays ?? 3) && !state.incomeReminderSent[key]) {
      const body = days < 0 ? `${schedule.name} ожидались ${formatDate(schedule.nextDate)}.` : days === 0 ? `${schedule.name} ожидаются сегодня.` : `${schedule.name} ожидаются через ${days} дн. · ${rubles(schedule.amount)}`;
      const sent = sendBrowserNotification(days < 0 ? 'Поступление задерживается' : 'Скоро поступление', body);
      if (sent) { state.incomeReminderSent[key] = new Date().toISOString(); persist(); }
    }
  }
}
function checkExpenseReminders() {
  if (!('Notification' in window) || Notification.permission !== 'granted') return;
  for (const schedule of state.expenseSchedules) {
    const days = daysUntil(schedule.nextDate); const key = `${schedule.id}:${schedule.nextDate}`;
    if (days <= Number(schedule.reminderDays ?? 3) && !state.expenseReminderSent[key]) {
      const body = `${schedule.name} · ${rubles(schedule.amount)} · ${days < 0 ? `просрочено ${Math.abs(days)} дн.` : days === 0 ? 'срок сегодня' : `через ${days} дн.`}`;
      if (sendBrowserNotification(days < 0 ? 'Платёж просрочен' : 'Скоро регулярный платёж', body)) { state.expenseReminderSent[key] = new Date().toISOString(); persist(); }
    }
  }
}
function sendBrowserNotification(title, body) { try { new Notification(title, { body }); return true; } catch { return false; } }
function openDebtPayment(debt) {
  $('#payment-debt-id').value = debt.id; $('#debt-payment-title').textContent = debt.name;
  $('#payment-amount').value = debt.payment || debt.balance; $('#payment-amount').max = debt.balance;
  dialog('debt-payment-dialog').showModal();
}
function openDebtEditor(debt) {
  editingDebtId = debt?.id || null;
  $('#debt-name').value = debt?.name || ''; $('#debt-balance').value = debt?.balance ?? '';
  $('#debt-payment').value = debt?.payment || ''; $('#debt-due').value = debt?.dueDate || '';
  $('#debt-repeat').checked = debt?.repeatMonthly ?? true;
  $('#debt-dialog').querySelector('.dialog-top h2').textContent = debt ? 'Изменить долг' : 'Добавить долг';
  $('#debt-form button[type="submit"]').textContent = debt ? 'Сохранить изменения' : 'Сохранить долг';
  dialog('debt-dialog').showModal();
}
function openEditEntry(id) {
  const entry = state.entries.find((item) => item.id === id); if (!entry) return;
  const select = $('#edit-category'); select.replaceChildren();
  const options = entry.kind === 'income' ? state.incomeCategories : expenseCategories();
  for (const category of options) { const option = document.createElement('option'); option.value = category.id; option.textContent = `${category.icon || '◦'}  ${category.name}`; select.append(option); }
  const existingRule = entry.kind === 'expense' ? matchCategoryRule(entry.note) : null;
  $('#edit-entry-id').value = entry.id; $('#edit-rule-id').value = existingRule?.id || ''; select.value = entry.category; $('#edit-note').value = entry.note || ''; $('#edit-entry-ignored').checked = Boolean(entry.ignored);
  $('#remember-category-rule').checked = Boolean(existingRule); $('#rule-keyword').value = existingRule?.keyword || ''; toggleRuleKeyword();
  dialog('edit-entry-dialog').showModal();
}
function toggleRuleKeyword() {
  const visible = $('#remember-category-rule').checked;
  $('#rule-keyword').classList.toggle('hidden', !visible); $('#rule-keyword-label').classList.toggle('hidden', !visible);
}
function renderCategoryRules() {
  const holder = $('#category-rules-list'); holder.replaceChildren();
  if (!state.categoryRules.length) { const empty = document.createElement('div'); empty.className = 'empty-state'; empty.textContent = 'Известные магазины, аптеки, сервисы и азартные сайты уже распознаются автоматически. Создай личное правило, изменив категорию операции из выписки.'; holder.append(empty); return; }
  for (const rule of state.categoryRules) {
    const row = document.createElement('div'); row.className = 'category-rule-row';
    const description = document.createElement('span'); description.textContent = `«${rule.keyword}» → ${categoryFor(rule.category).name}`;
    const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'budget-remove'; remove.textContent = '×'; remove.setAttribute('aria-label', `Удалить правило ${rule.keyword}`);
    remove.addEventListener('click', () => { state.categoryRules = state.categoryRules.filter((item) => item.id !== rule.id); persist(); renderCategoryRules(); showToast('Правило удалено'); });
    row.append(description, remove); holder.append(row);
  }
}
function addOneMonth(dateText, anchorDay = null) {
  const date = new Date(`${dateText}T00:00:00`); const day = anchorDay || date.getDate();
  date.setDate(1); date.setMonth(date.getMonth() + 1);
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0).getDate();
  date.setDate(Math.min(day, lastDay));
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
}

let parsedStatement = null;
function decodeStatement(buffer) {
  let text = new TextDecoder('utf-8').decode(buffer);
  if (text.includes('\uFFFD')) text = new TextDecoder('windows-1251').decode(buffer);
  return text.replace(/^\uFEFF/, '');
}
function parseCsvText(text) {
  const sample = text.split(/\r?\n/).slice(0, 15).join('\n');
  const delimiters = [';', ',', '\t'];
  const score = (delimiter) => {
    let count = 0; let quoted = false;
    for (let i = 0; i < sample.length; i += 1) {
      const char = sample[i];
      if (char === '"' && sample[i + 1] === '"' && quoted) i += 1;
      else if (char === '"') quoted = !quoted;
      else if (char === delimiter && !quoted) count += 1;
    }
    return count;
  };
  const delimiter = delimiters.sort((a, b) => score(b) - score(a))[0];
  const rows = []; let row = []; let cell = ''; let quoted = false;
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === '"' && quoted && text[i + 1] === '"') { cell += '"'; i += 1; }
    else if (char === '"') quoted = !quoted;
    else if (char === delimiter && !quoted) { row.push(cell.trim()); cell = ''; }
    else if ((char === '\n' || char === '\r') && !quoted) {
      if (char === '\r' && text[i + 1] === '\n') i += 1;
      row.push(cell.trim()); if (row.some((value) => value !== '')) rows.push(row);
      row = []; cell = '';
    } else cell += char;
  }
  row.push(cell.trim()); if (row.some((value) => value !== '')) rows.push(row);
  return rows;
}
async function parseAlfaPdf(buffer) {
  const pdfjs = await import('https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.min.mjs');
  pdfjs.GlobalWorkerOptions.workerSrc = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@4.10.38/build/pdf.worker.min.mjs';
  const pdf = await pdfjs.getDocument({ data: new Uint8Array(buffer) }).promise; const lines = [];
  for (let pageNumber = 1; pageNumber <= pdf.numPages; pageNumber += 1) {
    const page = await pdf.getPage(pageNumber); const content = await page.getTextContent(); const pageLines = [];
    for (const item of content.items) {
      if (!item.str?.trim()) continue;
      const y = Math.round(item.transform[5] / 2) * 2; let line = pageLines.find((candidate) => Math.abs(candidate.y - y) <= 2);
      if (!line) { line = { y, items: [] }; pageLines.push(line); } line.items.push({ x: item.transform[4], text: item.str.trim() });
    }
    pageLines.sort((a, b) => b.y - a.y).forEach((line) => {
      line.items.sort((a, b) => a.x - b.x); lines.push(line.items.map((item) => item.text).join(' '));
    });
  }
  let inOperations = false; const transactions = [];
  for (const line of lines) {
    if (/Операции по счету/i.test(line)) { inOperations = true; continue; }
    if (!inOperations || /Уполномоченное лицо|Страница \d+ из \d+/i.test(line)) continue;
    if (/^\d{2}\.\d{2}\.\d{4}\s+\S+/.test(line)) transactions.push(line);
    else if (transactions.length && !/Дата проводки|Код операции|Сумма в валюте счета/.test(line)) transactions[transactions.length - 1] += ` ${line}`;
  }
  const rows = [];
  for (const transaction of transactions) {
    const date = transaction.match(/^(\d{2}\.\d{2}\.\d{4})/); const amounts = [...transaction.matchAll(/([+-]?\s*[\d ]+,\d{2})\s*RUR\b/g)];
    if (!date || !amounts.length) continue;
    const amountMatch = amounts.at(-1); const amount = parseAmount(amountMatch[1]); if (!Number.isFinite(amount) || amount === 0) continue;
    const description = transaction.slice(date[0].length, amountMatch.index).replace(/^\s*\S+\s+/, '').replace(/\s+/g, ' ').trim();
    rows.push({ date: `${date[1].slice(6)}-${date[1].slice(3,5)}-${date[1].slice(0,2)}`, description, amount });
  }
  if (!rows.length) throw new Error('В PDF не нашёл операции. Если файл защищён паролем или это скан, выгрузи выписку в CSV.');
  return rows;
}
function normalizedHeader(value) { return String(value || '').toLocaleLowerCase('ru-RU').replace(/ё/g, 'е').replace(/[^a-zа-я0-9]+/g, ' ').trim(); }
function detectStatementHeader(rows) {
  return rows.findIndex((row) => {
    const headers = row.map(normalizedHeader);
    return headers.some((value) => /дата|date/.test(value)) && headers.some((value) => /сумм|amount|дебет|расход|списан|кредит|приход|зачислен/.test(value));
  });
}
function setColumnOptions(select, headers, selectedIndex = -1, optional = false) {
  select.replaceChildren();
  const empty = document.createElement('option'); empty.value = ''; empty.textContent = optional ? 'Не выбирать' : 'Выбери столбец'; select.append(empty);
  headers.forEach((header, index) => { const option = document.createElement('option'); option.value = String(index); option.textContent = header || `Столбец ${index + 1}`; select.append(option); });
  if (selectedIndex >= 0) select.value = String(selectedIndex);
}
function headerMatch(headers, expressions) { return headers.findIndex((header) => expressions.some((expression) => expression.test(normalizedHeader(header)))); }
function configureImport(rows) {
  const headerIndex = detectStatementHeader(rows);
  if (headerIndex < 0) throw new Error('Не нашёл строку с заголовками даты и суммы. Попробуй CSV-выписку из интернет-банка.');
  const headers = rows[headerIndex]; const data = rows.slice(headerIndex + 1).filter((row) => row.length > 1);
  const dateIndex = headerMatch(headers, [/^дата$/, /дата операции/, /дата проводки/, /^date/]);
  const descriptionIndex = headerMatch(headers, [/описан/, /назначен/, /детали/, /merchant/, /description/]);
  const debitIndex = headerMatch(headers, [/дебет/, /списан/, /расход/, /debit/]);
  const creditIndex = headerMatch(headers, [/кредит/, /зачислен/, /приход/, /credit/]);
  const amountIndex = headerMatch(headers, [/сумма операции/, /^сумма$/, /amount/, /сумм/]);
  const kindIndex = headerMatch(headers, [/тип операции/, /вид операции/, /направлен/, /^type$/]);
  parsedStatement = { headers, data, dateIndex, descriptionIndex, amountIndex, debitIndex, creditIndex, kindIndex };
  setColumnOptions($('#date-column'), headers, dateIndex);
  setColumnOptions($('#description-column'), headers, descriptionIndex, true);
  setColumnOptions($('#amount-column'), headers, amountIndex);
  setColumnOptions($('#debit-column'), headers, debitIndex);
  setColumnOptions($('#credit-column'), headers, creditIndex);
  const separated = debitIndex >= 0 && creditIndex >= 0 && debitIndex !== creditIndex;
  $('#amount-column-wrap').classList.toggle('hidden', separated);
  $('#debit-credit-wrap').classList.toggle('hidden', !separated);
  $('#import-mapping').classList.remove('hidden');
  updateImportPreview();
}
function parseAmount(value) {
  let text = String(value || '').replace(/[\s\u00a0₽рР$€]/g, '').replace(/[−–]/g, '-').replace(/\((.*)\)/, '-$1');
  const comma = text.lastIndexOf(','); const dot = text.lastIndexOf('.');
  if (comma >= 0 && dot >= 0) text = comma > dot ? text.replace(/\./g, '').replace(',', '.') : text.replace(/,/g, '');
  else if (comma >= 0) text = text.replace(',', '.');
  text = text.replace(/[^0-9.+-]/g, '');
  const valueNumber = Number(text);
  return Number.isFinite(valueNumber) ? valueNumber : NaN;
}
function parseStatementDate(value) {
  const text = String(value || '').trim();
  let match = text.match(/^(\d{1,2})[./-](\d{1,2})[./-](\d{4})(?:[ T](\d{1,2}):(\d{2})(?::(\d{2}))?)?/);
  if (match) return new Date(Number(match[3]), Number(match[2]) - 1, Number(match[1]), Number(match[4] || 12), Number(match[5] || 0), Number(match[6] || 0)).toISOString();
  match = text.match(/^(\d{4})-(\d{2})-(\d{2})(?:[T ](\d{2}):(\d{2})(?::(\d{2}))?)?/);
  if (match) return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3]), Number(match[4] || 12), Number(match[5] || 0), Number(match[6] || 0)).toISOString();
  const parsed = new Date(text);
  return Number.isNaN(parsed.getTime()) ? '' : parsed.toISOString();
}
function statementCandidates() {
  if (!parsedStatement) return [];
  const dateIndex = Number($('#date-column').value);
  const descriptionIndex = $('#description-column').value === '' ? -1 : Number($('#description-column').value);
  const amountIndex = $('#amount-column').value === '' ? -1 : Number($('#amount-column').value);
  const debitIndex = $('#debit-column').value === '' ? -1 : Number($('#debit-column').value);
  const creditIndex = $('#credit-column').value === '' ? -1 : Number($('#credit-column').value);
  const separated = !$('#debit-credit-wrap').classList.contains('hidden');
  const result = [];
  for (let rowIndex = 0; rowIndex < parsedStatement.data.length; rowIndex += 1) {
    const row = parsedStatement.data[rowIndex];
    const date = parseStatementDate(row[dateIndex]); if (!date) continue;
    const rawNote = descriptionIndex >= 0 ? (row[descriptionIndex] || '') : '';
    const note = cleanStatementDescription(rawNote);
    let kind; let amount;
    if (separated) {
      const debit = debitIndex >= 0 ? parseAmount(row[debitIndex]) : NaN;
      const credit = creditIndex >= 0 ? parseAmount(row[creditIndex]) : NaN;
      if (Number.isFinite(debit) && debit !== 0) { kind = 'expense'; amount = Math.abs(debit); }
      else if (Number.isFinite(credit) && credit !== 0) { kind = 'income'; amount = Math.abs(credit); }
      else continue;
    } else {
      const signedAmount = amountIndex >= 0 ? parseAmount(row[amountIndex]) : NaN;
      if (!Number.isFinite(signedAmount) || signedAmount === 0) continue;
      const direction = parsedStatement.kindIndex >= 0 ? normalizedHeader(row[parsedStatement.kindIndex]) : '';
      const indicatesExpense = /расход|списан|покупк|перевод исход|оплат|debit|withdraw/.test(direction);
      const indicatesIncome = /приход|зачислен|поступлен|пополнен|credit|deposit/.test(direction);
      kind = signedAmount < 0 || (signedAmount > 0 && indicatesExpense) ? 'expense' : 'income';
      if (indicatesIncome && signedAmount > 0) kind = 'income';
      amount = Math.abs(signedAmount);
    }
    const rule = kind === 'expense' ? matchCategoryRule(rawNote) : null;
    const incomeCategory = kind === 'income' ? matchIncomeCategory(rawNote) : null;
    const category = rule?.category || incomeCategory?.id || (kind === 'income' ? 'other-income' : 'other');
    const fingerprint = `${date.slice(0, 16)}|${kind}|${amount.toFixed(2)}|${rawNote.trim().toLocaleLowerCase('ru-RU')}|${rowIndex}`;
    result.push({ kind, amount: Math.round(amount * 100) / 100, date, note: note.slice(0, 120), category, ruleId: rule?.id || (incomeCategory ? `income-${incomeCategory.id}` : ''), fingerprint });
  }
  return result;
}
function updateImportPreview() {
  if (!parsedStatement) return;
  const candidates = statementCandidates(); const seen = new Set(state.importedKeys); let duplicateCount = 0;
  const fresh = candidates.filter((row) => { if (seen.has(row.fingerprint)) { duplicateCount += 1; return false; } seen.add(row.fingerprint); return true; });
  const categorized = fresh.filter((row) => row.ruleId).length;
  $('#import-summary').textContent = `${candidates.length} операций · ${fresh.length} новых · ${categorized} по правилам${duplicateCount ? ` · ${duplicateCount} уже импортировано` : ''}`;
  const preview = $('#import-preview'); preview.replaceChildren();
  for (const row of fresh.slice(0, 6)) {
    const line = document.createElement('div'); line.className = 'preview-row'; const note = document.createElement('span'); note.textContent = `${new Intl.DateTimeFormat('ru-RU', { day: 'numeric', month: 'short' }).format(new Date(row.date))} · ${row.note || (row.kind === 'income' ? 'Поступление' : 'Покупка')} · ${categoryFor(row.category, row.kind).name}`;
    const amount = document.createElement('b'); amount.textContent = `${row.kind === 'income' ? '+' : '−'}${rubles(row.amount)}`; line.append(note, amount); preview.append(line);
  }
  if (fresh.length > 6) { const more = document.createElement('div'); more.className = 'preview-row'; more.textContent = `И ещё ${fresh.length - 6} операций`; preview.append(more); }
  const hasDate = $('#date-column').value !== '';
  const hasAmounts = !$('#debit-credit-wrap').classList.contains('hidden') ? $('#debit-column').value !== '' && $('#credit-column').value !== '' : $('#amount-column').value !== '';
  $('#confirm-import').disabled = fresh.length === 0 || !hasDate || !hasAmounts;
}
function beginStatementImport() { parsedStatement = null; $('#statement-file').value = ''; $('#import-mapping').classList.add('hidden'); $('#confirm-import').disabled = true; dialog('import-dialog').showModal(); }
function fillCategorySelect() {
  const select = $('#category'); select.replaceChildren();
  const options = entryKind === 'income' ? state.incomeCategories : expenseCategories();
  for (const category of options) { const option = document.createElement('option'); option.value = category.id; option.textContent = `${category.icon}  ${category.name}`; select.append(option); }
  $('#entry-title').textContent = entryKind === 'income' ? 'Добавить доход' : 'Добавить расход';
  $('#entry-category-label').textContent = entryKind === 'income' ? 'Тип дохода' : 'Конверт расхода';
  $('#manage-income-categories-entry').classList.toggle('hidden', entryKind !== 'income');
  document.querySelectorAll('.segment').forEach((button) => button.classList.toggle('active', button.dataset.kind === entryKind));
}
function openEntry(kind = 'expense') { entryKind = kind; fillCategorySelect(); $('#amount').value = ''; $('#note').value = ''; $('#week-start').checked = true; $('#week-start-choice').classList.toggle('hidden', kind !== 'income'); dialog('entry-dialog').showModal(); setTimeout(() => $('#amount').focus(), 50); }
function fillIncomeScheduleCategory(preferred = '') {
  const select = $('#income-schedule-category'); const selected = preferred || select.value;
  select.replaceChildren();
  for (const category of state.incomeCategories) { const option = document.createElement('option'); option.value = category.id; option.textContent = `${category.icon}  ${category.name}`; select.append(option); }
  select.value = state.incomeCategories.some((category) => category.id === selected) ? selected : 'other-income';
}
function openIncomeCategoryManager() {
  const holder = $('#income-category-fields'); holder.replaceChildren();
  state.incomeCategories.forEach(addIncomeCategoryEditorRow); updateIncomeCategoryMoveButtons();
  dialog('income-category-dialog').showModal();
}
function addIncomeCategoryEditorRow(category) {
  const row = document.createElement('div'); row.className = 'budget-field income-type-row'; row.dataset.incomeCategoryRow = category.id; row.dataset.icon = category.icon || '＋'; row.dataset.color = category.color || '#e7eef0'; row.dataset.ink = category.ink || '#5e8188';
  const icon = document.createElement('button'); icon.type = 'button'; icon.className = 'envelope-icon envelope-icon-picker-toggle'; icon.setAttribute('style', iconStyle(category)); icon.textContent = row.dataset.icon; icon.setAttribute('aria-label', `Выбрать значок для типа ${category.name}`); icon.setAttribute('aria-expanded', 'false');
  const name = document.createElement('input'); name.type = 'text'; name.required = true; name.maxLength = 40; name.value = category.name; name.className = 'income-type-name-input'; name.placeholder = 'Например, подработка'; name.setAttribute('aria-label', 'Название типа дохода');
  name.addEventListener('input', () => icon.setAttribute('aria-label', `Выбрать значок для типа ${name.value || 'дохода'}`));
  const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'budget-remove'; remove.textContent = '×'; remove.setAttribute('aria-label', `Удалить тип ${category.name}`);
  if (category.id === 'other-income') { remove.disabled = true; remove.title = 'Тип «Другое» нужен как запасной вариант'; }
  const picker = document.createElement('div'); picker.className = 'envelope-icon-picker hidden'; picker.setAttribute('role', 'group'); picker.setAttribute('aria-label', `Значок типа ${category.name}`);
  for (const symbol of envelopeIcons) {
    const choice = document.createElement('button'); choice.type = 'button'; choice.className = 'envelope-icon-choice'; choice.textContent = symbol; choice.setAttribute('aria-label', `Значок ${symbol}`); choice.setAttribute('aria-pressed', String(symbol === row.dataset.icon));
    choice.addEventListener('click', () => { row.dataset.icon = symbol; icon.textContent = symbol; picker.classList.add('hidden'); icon.setAttribute('aria-expanded', 'false'); picker.querySelectorAll('.envelope-icon-choice').forEach((button) => button.setAttribute('aria-pressed', String(button === choice))); }); picker.append(choice);
  }
  icon.addEventListener('click', () => { const opening = picker.classList.contains('hidden'); $('#income-category-fields').querySelectorAll('.envelope-icon-picker').forEach((menu) => menu.classList.add('hidden')); $('#income-category-fields').querySelectorAll('.envelope-icon-picker-toggle').forEach((button) => button.setAttribute('aria-expanded', 'false')); picker.classList.toggle('hidden', !opening); icon.setAttribute('aria-expanded', String(opening)); });
  const order = document.createElement('div'); order.className = 'envelope-order-controls'; const label = document.createElement('span'); label.textContent = 'Порядок';
  const up = document.createElement('button'); up.type = 'button'; up.className = 'envelope-move-button'; up.textContent = '↑'; up.title = 'Переместить выше'; up.setAttribute('aria-label', `Переместить тип ${category.name} выше`); up.addEventListener('click', () => moveIncomeCategoryRow(row, -1));
  const down = document.createElement('button'); down.type = 'button'; down.className = 'envelope-move-button'; down.textContent = '↓'; down.title = 'Переместить ниже'; down.setAttribute('aria-label', `Переместить тип ${category.name} ниже`); down.addEventListener('click', () => moveIncomeCategoryRow(row, 1)); order.append(label, up, down);
  remove.addEventListener('click', () => { row.remove(); updateIncomeCategoryMoveButtons(); });
  row.append(icon, name, remove, order, picker); $('#income-category-fields').append(row); updateIncomeCategoryMoveButtons();
}
function updateIncomeCategoryMoveButtons() {
  const rows = [...$('#income-category-fields').querySelectorAll('.income-type-row')];
  rows.forEach((row, index) => { const [up, down] = row.querySelectorAll('.envelope-move-button'); up.disabled = index === 0; down.disabled = index === rows.length - 1; });
}
function moveIncomeCategoryRow(row, offset) {
  const rows = [...$('#income-category-fields').querySelectorAll('.income-type-row')]; const index = rows.indexOf(row); const target = rows[index + offset];
  if (!target) return;
  if (offset < 0) target.before(row); else target.after(row);
  updateIncomeCategoryMoveButtons();
}
function addIncomeCategory() {
  const palette = [{ color: '#f5eadc', ink: '#b67c4b' }, { color: '#e8eaf2', ink: '#667094' }, { color: '#f4e5e4', ink: '#ae6c66' }, { color: '#e7eef0', ink: '#5e8188' }];
  const color = palette[$('#income-category-fields').children.length % palette.length];
  addIncomeCategoryEditorRow({ id: `income-${crypto.randomUUID()}`, name: '', icon: '💸', ...color });
  $('#income-category-fields .income-type-row:last-child .income-type-name-input').focus();
}
function openBudget() {
  const holder = $('#budget-fields'); holder.replaceChildren();
  for (const category of expenseCategories()) addBudgetEditorRow(category);
  updateBudgetMoveButtons();
  $('#tolerance-input').value = Number(state.tolerancePercent) || 0;
  dialog('budget-dialog').showModal();
}
function addBudgetEditorRow(category) {
  const row = document.createElement('div'); row.className = 'budget-field budget-editor-row'; row.dataset.envelopeRow = category.id;
  row.dataset.color = category.color; row.dataset.ink = category.ink;
  row.dataset.icon = category.icon || '◦';
  const icon = document.createElement('button'); icon.type = 'button'; icon.className = 'envelope-icon envelope-icon-picker-toggle'; icon.setAttribute('style', iconStyle(category)); icon.textContent = row.dataset.icon; icon.setAttribute('aria-label', `Выбрать значок для конверта ${category.name}`); icon.setAttribute('aria-expanded', 'false');
  const name = document.createElement('input'); name.type = 'text'; name.required = true; name.maxLength = 40; name.value = category.name; name.className = 'envelope-name-input'; name.placeholder = 'Название'; name.setAttribute('aria-label', 'Название конверта');
  const limit = document.createElement('input'); limit.type = 'number'; limit.min = '0'; limit.step = '100'; limit.inputMode = 'numeric'; limit.value = state.budgets[category.id] || ''; limit.placeholder = '₽ / мес.'; limit.dataset.category = category.id; limit.className = 'envelope-limit-input'; limit.setAttribute('aria-label', `Лимит для ${category.name}`);
  const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'budget-remove'; remove.textContent = '×'; remove.setAttribute('aria-label', `Удалить конверт ${category.name}`);
  const picker = document.createElement('div'); picker.className = 'envelope-icon-picker hidden'; picker.setAttribute('role', 'group'); picker.setAttribute('aria-label', `Значок конверта ${category.name}`);
  for (const symbol of envelopeIcons) {
    const choice = document.createElement('button'); choice.type = 'button'; choice.className = 'envelope-icon-choice'; choice.textContent = symbol; choice.setAttribute('aria-label', `Значок ${symbol}`); choice.setAttribute('aria-pressed', String(symbol === row.dataset.icon));
    choice.addEventListener('click', () => { row.dataset.icon = symbol; icon.textContent = symbol; icon.setAttribute('aria-label', `Выбрать значок для конверта ${name.value || 'без названия'}`); picker.classList.add('hidden'); icon.setAttribute('aria-expanded', 'false'); picker.querySelectorAll('.envelope-icon-choice').forEach((button) => button.setAttribute('aria-pressed', String(button === choice))); });
    picker.append(choice);
  }
  icon.addEventListener('click', () => { const opening = picker.classList.contains('hidden'); $('#budget-fields').querySelectorAll('.envelope-icon-picker').forEach((menu) => menu.classList.add('hidden')); $('#budget-fields').querySelectorAll('.envelope-icon-picker-toggle').forEach((button) => button.setAttribute('aria-expanded', 'false')); picker.classList.toggle('hidden', !opening); icon.setAttribute('aria-expanded', String(opening)); });
  const order = document.createElement('div'); order.className = 'envelope-order-controls';
  const orderLabel = document.createElement('span'); orderLabel.textContent = 'Порядок';
  const up = document.createElement('button'); up.type = 'button'; up.className = 'envelope-move-button'; up.textContent = '↑'; up.title = 'Переместить выше'; up.setAttribute('aria-label', `Переместить конверт ${category.name} выше`); up.addEventListener('click', () => moveBudgetRow(row, -1));
  const down = document.createElement('button'); down.type = 'button'; down.className = 'envelope-move-button'; down.textContent = '↓'; down.title = 'Переместить ниже'; down.setAttribute('aria-label', `Переместить конверт ${category.name} ниже`); down.addEventListener('click', () => moveBudgetRow(row, 1));
  order.append(orderLabel, up, down);
  if (category.id === 'other' || category.id === 'gambling') { remove.disabled = true; remove.title = category.id === 'other' ? 'Конверт «Другое» нужен для неклассифицированных операций' : 'Конверт нужен для отдельного учёта платежей на азартные сайты'; }
  remove.addEventListener('click', () => { row.remove(); updateBudgetMoveButtons(); });
  row.append(icon, name, limit, remove, order, picker); $('#budget-fields').append(row); updateBudgetMoveButtons();
}
function updateBudgetMoveButtons() {
  const rows = [...$('#budget-fields').querySelectorAll('.budget-editor-row')];
  rows.forEach((row, index) => { const [up, down] = row.querySelectorAll('.envelope-move-button'); up.disabled = index === 0; down.disabled = index === rows.length - 1; });
}
function moveBudgetRow(row, offset) {
  const rows = [...$('#budget-fields').querySelectorAll('.budget-editor-row')]; const index = rows.indexOf(row); const target = rows[index + offset];
  if (!target) return;
  if (offset < 0) target.before(row); else target.after(row);
  updateBudgetMoveButtons();
}
function createEnvelope() {
  const palette = [
    { color: '#e8ede7', ink: '#456650' }, { color: '#f5eadc', ink: '#b67c4b' },
    { color: '#e8eaf2', ink: '#667094' }, { color: '#f4e5e4', ink: '#ae6c66' },
    { color: '#ede8f3', ink: '#827095' }, { color: '#e7eef0', ink: '#5e8188' },
    { color: '#ecece7', ink: '#797d73' }
  ];
  const color = palette[expenseCategories().length % palette.length];
  addBudgetEditorRow({ id: `envelope-${crypto.randomUUID()}`, name: '', icon: '◦', ...color });
  $('#budget-fields .budget-editor-row:last-child .envelope-name-input').focus();
}
function showToast(message) {
  const toast = $('#toast'); toast.textContent = message; toast.classList.add('show'); clearTimeout(toastTimeout);
  toastTimeout = setTimeout(() => toast.classList.remove('show'), 2600);
}
function openUrge() {
  timerSeconds = 15 * 60; updateTimer(); $('#urge-plan-input').value = state.plan || '';
  $('#start-timer').textContent = 'Начать паузу'; clearInterval(timerInterval); timerInterval = null;
  renderUrgeContext();
  dialog('urge-dialog').showModal();
}
function renderUrgeContext() {
  const holder = $('#urge-context'); holder.replaceChildren();
  const lines = [];
  const week = currentWeek();
  if (state.protectedReason) lines.push(`Ты решил беречь деньги ради: ${state.protectedReason}.`);
  if (week) lines.push(`По недельному плану осталось ${rubles(week.remaining)}.`);
  const next = [...state.incomeSchedules].sort((a, b) => a.nextDate.localeCompare(b.nextDate))[0];
  if (next) {
    const days = daysUntil(next.nextDate);
    lines.push(days < 0 ? `${next.name} ожидались ${formatDate(next.nextDate)} — можно обновить дату в плане поступлений.` : days === 0 ? `Сегодня ожидается ${next.name}.` : `До «${next.name}» примерно ${days} дн. По плану — ${rubles(next.amount)}.`);
  }
  if (!lines.length) lines.push('Если можешь, отложи решение и выбери один шаг из своего плана поддержки.');
  for (const line of lines) { const paragraph = document.createElement('p'); paragraph.textContent = line; holder.append(paragraph); }
}
function updateTimer() { $('#urge-timer').textContent = `${String(Math.floor(timerSeconds / 60)).padStart(2, '0')}:${String(timerSeconds % 60).padStart(2, '0')}`; }
function openIncomeSchedule(schedule = null) {
  $('#income-schedule-id').value = schedule?.id || ''; $('#income-schedule-name').value = schedule?.name || '';
  $('#income-schedule-amount').value = schedule?.amount || ''; $('#income-schedule-frequency').value = schedule?.frequency || 'weekly';
  $('#income-schedule-date').value = schedule?.nextDate || ''; $('#income-schedule-reminder').value = String(schedule?.reminderDays ?? 3);
  fillIncomeScheduleCategory(schedule?.category || 'salary');
  $('#income-schedule-title').textContent = schedule ? 'Изменить поступление' : 'Добавить поступление';
  $('#delete-income-schedule').classList.toggle('hidden', !schedule);
  dialog('income-schedule-dialog').showModal();
}
function openExpenseSchedule(schedule = null) {
  editingExpenseScheduleId = schedule?.id || null;
  $('#expense-schedule-id').value = schedule?.id || ''; $('#expense-schedule-name').value = schedule?.name || ''; $('#expense-schedule-amount').value = schedule?.amount || '';
  const select = $('#expense-schedule-category'); select.replaceChildren(); expenseCategories().forEach((category) => { const option = document.createElement('option'); option.value = category.id; option.textContent = `${category.icon || '◦'}  ${category.name}`; select.append(option); });
  select.value = schedule?.category || expenseCategories()[0]?.id || 'other'; $('#expense-schedule-frequency').value = schedule?.frequency || 'monthly';
  $('#expense-schedule-date').value = schedule?.nextDate || localDateValue(); $('#expense-schedule-reminder').value = String(schedule?.reminderDays ?? 3);
  $('#expense-schedule-title').textContent = schedule ? 'Изменить расход' : 'Добавить расход'; $('#delete-expense-schedule').classList.toggle('hidden', !schedule); dialog('expense-schedule-dialog').showModal();
}
function recordScheduledExpense(schedule) {
  const amount = Number(schedule.amount); if (!Number.isFinite(amount) || amount <= 0) return;
  state.entries.push({ id: crypto.randomUUID(), kind: 'expense', amount, category: schedule.category, note: schedule.name, date: new Date().toISOString(), expenseScheduleId: schedule.id });
  schedule.nextDate = advanceIncomeScheduleDate(schedule);
  persist(); render(); showToast('Расход записан, следующая дата обновлена');
}
function advanceIncomeScheduleDate(schedule) {
  const today = localDateValue(); let date = schedule.nextDate;
  do { if (schedule.frequency === 'weekly') { const next = new Date(`${date}T00:00:00`); next.setDate(next.getDate() + 7); date = `${next.getFullYear()}-${String(next.getMonth()+1).padStart(2,'0')}-${String(next.getDate()).padStart(2,'0')}`; } else date = addOneMonth(date, schedule.monthlyDay); } while (date <= today);
  return date;
}
function openSavingsGoal(goal = null) {
  $('#savings-goal-id').value = goal?.id || ''; $('#savings-goal-name').value = goal?.name || ''; $('#savings-goal-target').value = goal?.target || '';
  $('#savings-goal-title').textContent = goal ? 'Изменить цель' : 'Новая цель'; $('#delete-savings-goal').classList.toggle('hidden', !goal); dialog('savings-goal-dialog').showModal();
}
function openSavingsContribution(goal, kind) {
  const select = $('#savings-contribution-goal'); select.replaceChildren();
  for (const item of state.savingsGoals) { const option = document.createElement('option'); option.value = item.id; option.textContent = item.name; select.append(option); }
  select.value = goal.id; $('#savings-contribution-id').value = goal.id; $('#savings-contribution-kind').value = kind;
  $('#savings-contribution-title').textContent = kind === 'saving' ? (state.savingsGoals.length > 1 ? 'Отложить на цель' : `Отложить на «${goal.name}»`) : `Вернуть из «${goal.name}»`;
  $('#savings-contribution-amount').value = ''; $('#savings-contribution-amount').max = kind === 'withdrawal' ? String(goalSaved(goal.id)) : ''; dialog('savings-contribution-dialog').showModal();
}
function openQuickSavings() {
  if (!state.savingsGoals.length) { showToast('Сначала создай цель накоплений'); openSavingsGoal(); return; }
  openSavingsContribution(state.savingsGoals[0], 'saving');
}
function openIncomeReceived(schedule) {
  $('#income-receive-id').value = schedule.id; $('#income-received-amount').value = schedule.amount;
  $('#income-receive-title').textContent = `${schedule.name} пришли?`;
  $('#income-received-hint').textContent = schedule.frequency === 'weekly' ? 'Запись начнёт новый денежный недельный цикл.' : 'Запись попадёт в месячную сводку.';
  dialog('income-receive-dialog').showModal();
}
function advanceIncomeSchedule(schedule) {
  let date = schedule.nextDate;
  const today = localDateValue();
  do {
    if (schedule.frequency === 'weekly') {
      const next = new Date(`${date}T00:00:00`); next.setDate(next.getDate() + 7);
      date = `${next.getFullYear()}-${String(next.getMonth() + 1).padStart(2, '0')}-${String(next.getDate()).padStart(2, '0')}`;
    } else date = addOneMonth(date, schedule.monthlyDay);
  } while (date <= today);
  schedule.nextDate = date;
}
function localDateValue(date = new Date()) { return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`; }

$('#entry-form').addEventListener('submit', (event) => {
  event.preventDefault(); const amount = Number($('#amount').value);
  if (!Number.isFinite(amount) || amount <= 0) { showToast('Укажи сумму больше нуля'); return; }
  state.entries.push({ id: crypto.randomUUID(), kind: entryKind, amount: Math.round(amount * 100) / 100, category: $('#category').value, note: $('#note').value.trim(), date: new Date().toISOString(), weekStart: entryKind === 'income' && $('#week-start').checked });
  persist(); render(); dialog('entry-dialog').close(); showToast(entryKind === 'income' ? 'Доход записан' : 'Расход записан');
});
document.querySelectorAll('.segment').forEach((button) => button.addEventListener('click', () => { entryKind = button.dataset.kind; fillCategorySelect(); $('#week-start-choice').classList.toggle('hidden', entryKind !== 'income'); }));
$('#budget-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const rows = [...$('#budget-fields').querySelectorAll('[data-envelope-row]')];
  const nextEnvelopes = rows.map((row) => ({
    ...categoryFor(row.dataset.envelopeRow),
    id: row.dataset.envelopeRow,
    name: row.querySelector('.envelope-name-input').value.trim(),
    icon: row.dataset.icon || '◦',
    color: row.dataset.color,
    ink: row.dataset.ink
  }));
  if (!nextEnvelopes.length || nextEnvelopes.some((category) => !category.name)) { showToast('У каждого конверта должно быть название'); return; }
  const nextIds = new Set(nextEnvelopes.map((category) => category.id));
  const removedIds = new Set(state.envelopes.filter((category) => !nextIds.has(category.id)).map((category) => category.id));
  for (const entry of state.entries) if (entry.kind === 'expense' && removedIds.has(entry.category)) entry.category = 'other';
  for (const rule of state.categoryRules) if (removedIds.has(rule.category)) rule.category = 'other';
  const nextBudgets = {};
  for (const category of nextEnvelopes) {
    const input = rows.find((row) => row.dataset.envelopeRow === category.id)?.querySelector('.envelope-limit-input');
    nextBudgets[category.id] = Math.max(0, Number(input?.value) || 0);
  }
  state.envelopes = nextEnvelopes; state.budgets = nextBudgets;
  state.tolerancePercent = Math.min(100, Math.max(0, Number($('#tolerance-input').value) || 0));
  persist(); render(); dialog('budget-dialog').close(); showToast('Конверты и лимиты сохранены');
});
$('#manage-income-categories-entry').addEventListener('click', openIncomeCategoryManager);
$('#manage-income-categories-schedule').addEventListener('click', openIncomeCategoryManager);
$('#add-income-category').addEventListener('click', addIncomeCategory);
$('#income-category-form').addEventListener('submit', (event) => {
  event.preventDefault();
  const previousEntryCategory = $('#category').value;
  const rows = [...$('#income-category-fields').querySelectorAll('[data-income-category-row]')];
  const nextCategories = rows.map((row) => ({
    ...categoryFor(row.dataset.incomeCategoryRow, 'income'),
    id: row.dataset.incomeCategoryRow,
    name: row.querySelector('.income-type-name-input').value.trim(),
    icon: row.dataset.icon || '＋',
    color: row.dataset.color,
    ink: row.dataset.ink
  }));
  if (!nextCategories.length || nextCategories.some((category) => !category.name)) { showToast('У каждого типа должно быть название'); return; }
  const names = nextCategories.map((category) => category.name.toLocaleLowerCase('ru-RU'));
  if (new Set(names).size !== names.length) { showToast('Названия типов должны отличаться'); return; }
  if (!nextCategories.some((category) => category.id === 'other-income')) { showToast('Оставь тип «Другое» как запасной вариант'); return; }
  const nextIds = new Set(nextCategories.map((category) => category.id));
  for (const entry of state.entries) if (entry.kind === 'income' && !nextIds.has(entry.category)) entry.category = 'other-income';
  for (const schedule of state.incomeSchedules) if (!nextIds.has(schedule.category)) schedule.category = 'other-income';
  state.incomeCategories = nextCategories;
  fillIncomeScheduleCategory();
  if (entryKind === 'income') { fillCategorySelect(); $('#category').value = nextIds.has(previousEntryCategory) ? previousEntryCategory : 'other-income'; }
  persist(); render(); dialog('income-category-dialog').close(); showToast('Типы дохода сохранены');
});
$('#add-button').addEventListener('click', () => openEntry('expense'));
$('#add-income-shortcut').addEventListener('click', () => openEntry('income'));
$('#quick-save-button').addEventListener('click', openQuickSavings);
$('#savings-contribution-goal').addEventListener('change', () => { const goalId = $('#savings-contribution-goal').value; $('#savings-contribution-id').value = goalId; const kind = $('#savings-contribution-kind').value; const goal = state.savingsGoals.find((item) => item.id === goalId); $('#savings-contribution-title').textContent = kind === 'saving' ? `Отложить на «${goal?.name || 'цель'}»` : `Вернуть из «${goal?.name || 'цели'}»`; $('#savings-contribution-amount').max = kind === 'withdrawal' ? String(goalSaved(goalId)) : ''; });
$('#edit-budgets').addEventListener('click', openBudget);
$('#add-budget-envelope').addEventListener('click', createEnvelope);
$('#nav-budget').addEventListener('click', openBudget);
$('#urge-button').addEventListener('click', openUrge);
$('#nav-urge').addEventListener('click', openUrge);
$('#nav-history').addEventListener('click', () => { showAllEntries = true; renderTransactions(); document.querySelector('.history-heading').scrollIntoView({ behavior: 'smooth', block: 'start' }); });
$('#nav-debt').addEventListener('click', () => document.querySelector('.debt-heading').scrollIntoView({ behavior: 'smooth', block: 'start' }));
$('#history-month').addEventListener('change', () => { showAllEntries = true; renderTransactions(); });
$('#settings-button').addEventListener('click', () => { $('#plan-input').value = state.plan || ''; $('#protected-reason').value = state.protectedReason || ''; $('#theme-select').value = state.theme || 'light'; dialog('settings-dialog').showModal(); });
$('#account-button').addEventListener('click', showCloudAccount);
$('#save-appwrite-config').addEventListener('click', () => {
  const config = { endpoint: $('#appwrite-endpoint').value.trim().replace(/\/$/, ''), projectId: $('#appwrite-project').value.trim(), databaseId: $('#appwrite-database').value.trim(), tableId: $('#appwrite-table').value.trim() };
  if (!/^https:\/\//.test(config.endpoint) || Object.values(config).some((value) => !value)) { cloudStatus('Заполни HTTPS endpoint и все три ID из настроек Appwrite.'); return; }
  localStorage.setItem(APPWRITE_CONFIG_KEY, JSON.stringify(config)); window.CloudSync.configure(config); $('#account-setup').classList.add('hidden'); $('#account-auth').classList.remove('hidden'); cloudStatus('Параметры сохранены в этом браузере. Теперь можно войти или создать аккаунт.');
});
async function accountAction(action) {
  if (!cloudReady()) { cloudStatus('Сначала сохрани настройки Appwrite.'); return; }
  const email = $('#account-email').value.trim(), password = $('#account-password').value;
  try { cloudStatus(action === 'signup' ? 'Создаю аккаунт…' : 'Вхожу…'); if (action === 'signup') await window.CloudSync.signUp(email, password); else await window.CloudSync.signIn(email, password); $('#account-password').value = ''; await finishCloudLogin(); }
  catch (error) { cloudStatus(error.message || 'Не удалось подключиться к Appwrite.'); }
}
$('#account-signup').addEventListener('click', () => accountAction('signup'));
$('#account-login').addEventListener('click', () => accountAction('login'));
$('#sync-now').addEventListener('click', () => syncCloudNow(true));
$('#use-cloud-copy').addEventListener('click', async () => { if (!confirm('Заменить локальные данные облачной копией?')) return; try { await pullCloudState(); } catch (error) { cloudStatus(error.message); } });
$('#upload-local-copy').addEventListener('click', async () => { if (!confirm('Записать текущие данные этого устройства в облако? На других устройствах облачная копия заменится.')) return; try { cloudDirty = true; await uploadCloudState(true); } catch (error) { cloudStatus(error.message); } });
$('#account-logout').addEventListener('click', async () => { try { await window.CloudSync.signOut(); cloudUser = null; cloudSnapshotAt = null; cloudDirty = false; $('#account-button').textContent = 'Аккаунт'; showCloudAccount(); } catch (error) { cloudStatus(error.message); } });
$('#manage-category-rules').addEventListener('click', () => { renderCategoryRules(); dialog('category-rules-dialog').showModal(); });
$('#add-income-schedule').addEventListener('click', () => openIncomeSchedule());
$('#add-expense-schedule').addEventListener('click', () => openExpenseSchedule());
$('#expense-schedule-form').addEventListener('submit', (event) => {
  event.preventDefault(); const amount = Number($('#expense-schedule-amount').value); if (amount <= 0 || !$('#expense-schedule-date').value) { showToast('Проверь сумму и дату платежа'); return; }
  const id = $('#expense-schedule-id').value || crypto.randomUUID(); const nextDate = $('#expense-schedule-date').value;
  const schedule = { id, name: $('#expense-schedule-name').value.trim(), amount, category: $('#expense-schedule-category').value, frequency: $('#expense-schedule-frequency').value, nextDate, monthlyDay: Number(nextDate.slice(-2)), reminderDays: Number($('#expense-schedule-reminder').value) };
  const index = state.expenseSchedules.findIndex((item) => item.id === id); if (index >= 0) state.expenseSchedules[index] = schedule; else state.expenseSchedules.push(schedule);
  persist(); render(); dialog('expense-schedule-dialog').close(); showToast(index >= 0 ? 'Платёж обновлён' : 'Регулярный платёж добавлен');
});
$('#delete-expense-schedule').addEventListener('click', () => { const id = $('#expense-schedule-id').value; if (!id || !confirm('Удалить регулярный платёж?')) return; state.expenseSchedules = state.expenseSchedules.filter((item) => item.id !== id); state.expenseReminderSent = Object.fromEntries(Object.entries(state.expenseReminderSent).filter(([key]) => !key.startsWith(`${id}:`))); persist(); render(); dialog('expense-schedule-dialog').close(); });
$('#add-savings-goal').addEventListener('click', () => openSavingsGoal());
$('#savings-goal-form').addEventListener('submit', (event) => { event.preventDefault(); const target = Number($('#savings-goal-target').value); if (target <= 0) return; const id = $('#savings-goal-id').value || crypto.randomUUID(); const goal = { id, name: $('#savings-goal-name').value.trim(), target }; const index = state.savingsGoals.findIndex((item) => item.id === id); if (index >= 0) state.savingsGoals[index] = goal; else state.savingsGoals.push(goal); persist(); render(); dialog('savings-goal-dialog').close(); });
$('#delete-savings-goal').addEventListener('click', () => { const id = $('#savings-goal-id').value; if (!id || !confirm('Удалить цель? Записи об отложенных деньгах останутся в истории.')) return; state.savingsGoals = state.savingsGoals.filter((goal) => goal.id !== id); persist(); render(); dialog('savings-goal-dialog').close(); });
$('#savings-contribution-form').addEventListener('submit', (event) => { event.preventDefault(); const goalId = $('#savings-contribution-goal').value; const kind = $('#savings-contribution-kind').value; const amount = Number($('#savings-contribution-amount').value); if (!amount || amount <= 0 || (kind === 'withdrawal' && amount > goalSaved(goalId))) { showToast('Проверь сумму'); return; } const goal = state.savingsGoals.find((item) => item.id === goalId); state.entries.push({ id: crypto.randomUUID(), kind, amount, category: 'other-income', goalId, note: `${kind === 'saving' ? 'Цель' : 'Возврат'}: ${goal?.name || 'накопления'}`, date: new Date().toISOString() }); persist(); render(); dialog('savings-contribution-dialog').close(); });
$('#income-schedule-form').addEventListener('submit', (event) => {
  event.preventDefault(); const amount = Number($('#income-schedule-amount').value);
  if (!Number.isFinite(amount) || amount <= 0 || !$('#income-schedule-date').value) { showToast('Проверь сумму и дату поступления'); return; }
  const id = $('#income-schedule-id').value || crypto.randomUUID();
  const nextDate = $('#income-schedule-date').value;
  const schedule = { id, name: $('#income-schedule-name').value.trim(), amount: Math.round(amount * 100) / 100, category: $('#income-schedule-category').value, frequency: $('#income-schedule-frequency').value, nextDate, monthlyDay: Number(nextDate.slice(-2)), reminderDays: Number($('#income-schedule-reminder').value) || 0 };
  const index = state.incomeSchedules.findIndex((item) => item.id === id);
  if (index >= 0) state.incomeSchedules[index] = schedule; else state.incomeSchedules.push(schedule);
  persist(); render(); dialog('income-schedule-dialog').close(); showToast(index >= 0 ? 'Поступление обновлено' : 'Поступление добавлено');
});
$('#delete-income-schedule').addEventListener('click', () => {
  const id = $('#income-schedule-id').value;
  if (!id || !confirm('Удалить это ожидаемое поступление и его напоминания? Уже записанные доходы останутся.')) return;
  state.incomeSchedules = state.incomeSchedules.filter((item) => item.id !== id);
  state.incomeReminderSent = Object.fromEntries(Object.entries(state.incomeReminderSent).filter(([key]) => !key.startsWith(`${id}:`)));
  persist(); render(); dialog('income-schedule-dialog').close(); showToast('Поступление удалено');
});
$('#income-receive-form').addEventListener('submit', (event) => {
  event.preventDefault(); const schedule = state.incomeSchedules.find((item) => item.id === $('#income-receive-id').value); const amount = Number($('#income-received-amount').value);
  if (!schedule || !Number.isFinite(amount) || amount <= 0) { showToast('Укажи фактическую сумму поступления'); return; }
  state.entries.push({ id: crypto.randomUUID(), kind: 'income', amount: Math.round(amount * 100) / 100, category: schedule.category || 'salary', note: schedule.name, date: new Date().toISOString(), weekStart: schedule.frequency === 'weekly', scheduleId: schedule.id });
  schedule.nextDate = advanceIncomeScheduleDate(schedule); persist(); render(); dialog('income-receive-dialog').close(); showToast('Доход записан, дата следующего обновлена');
});
$('#add-debt').addEventListener('click', () => { $('#debt-form').reset(); openDebtEditor(null); });
$('#debt-form').addEventListener('submit', (event) => {
  event.preventDefault(); const balance = Number($('#debt-balance').value); const payment = Number($('#debt-payment').value) || 0;
  if (!Number.isFinite(balance) || balance <= 0 || payment < 0) { showToast('Проверь сумму долга и платежа'); return; }
  const dueDate = $('#debt-due').value || '';
  const updated = { id: editingDebtId || crypto.randomUUID(), name: $('#debt-name').value.trim(), balance: Math.round(balance * 100) / 100, payment: Math.round(payment * 100) / 100, dueDate, dueDay: dueDate ? Number(dueDate.slice(-2)) : null, repeatMonthly: $('#debt-repeat').checked, reminderDays: state.reminderDays };
  const existingIndex = state.debts.findIndex((item) => item.id === editingDebtId);
  if (existingIndex >= 0) state.debts[existingIndex] = { ...state.debts[existingIndex], ...updated };
  else state.debts.push(updated);
  editingDebtId = null; persist(); render(); dialog('debt-dialog').close(); showToast(existingIndex >= 0 ? 'Долг обновлён' : 'Долг добавлен');
});
$('#debt-payment-form').addEventListener('submit', (event) => {
  event.preventDefault(); const debt = state.debts.find((item) => item.id === $('#payment-debt-id').value); const amount = Number($('#payment-amount').value);
  if (!debt || !Number.isFinite(amount) || amount <= 0 || amount > Number(debt.balance)) { showToast('Сумма должна быть больше нуля и не превышать остаток долга'); return; }
  state.entries.push({ id: crypto.randomUUID(), kind: 'expense', amount: Math.round(amount * 100) / 100, category: 'debt', note: `Платёж: ${debt.name}`, date: new Date().toISOString(), debtId: debt.id, weekStart: false });
  debt.balance = Math.max(0, Math.round((Number(debt.balance) - amount) * 100) / 100);
  if (debt.balance <= 0) { debt.dueDate = ''; debt.repeatMonthly = false; }
  else if (debt.repeatMonthly && debt.dueDate) debt.dueDate = addOneMonth(debt.dueDate, debt.dueDay || Number(debt.dueDate.slice(-2)));
  persist(); render(); dialog('debt-payment-dialog').close(); showToast('Платёж записан');
});
$('#edit-entry-form').addEventListener('submit', (event) => {
  event.preventDefault(); const entry = state.entries.find((item) => item.id === $('#edit-entry-id').value); if (!entry) return;
  const category = $('#edit-category').value; const note = $('#edit-note').value.trim();
  if ($('#remember-category-rule').checked) {
    const keyword = $('#rule-keyword').value.trim(); const normalized = normalizedRuleText(keyword);
    if (entry.kind !== 'expense' || normalized.length < 3) { showToast('Для правила укажи минимум 3 символа из описания расхода'); return; }
    const existing = state.categoryRules.find((rule) => normalizedRuleText(rule.keyword) === normalized);
    if (existing) { existing.category = category; existing.keyword = keyword; }
    else state.categoryRules.push({ id: crypto.randomUUID(), keyword, category });
    for (const savedEntry of state.entries) {
      const rule = savedEntry.kind === 'expense' ? matchCategoryRule(savedEntry.note) : null;
      if (rule) savedEntry.category = rule.category;
    }
  } else if ($('#edit-rule-id').value) {
    state.categoryRules = state.categoryRules.filter((rule) => rule.id !== $('#edit-rule-id').value);
  }
  entry.category = category; entry.note = note; entry.ignored = $('#edit-entry-ignored').checked; persist(); render(); dialog('edit-entry-dialog').close(); showToast($('#remember-category-rule').checked ? 'Запись и правило сохранены' : 'Запись обновлена');
});
$('#remember-category-rule').addEventListener('change', toggleRuleKeyword);
$('#enable-debt-notifications').addEventListener('click', async () => {
  if (!('Notification' in window)) { showToast('Уведомления не поддерживаются этим браузером'); return; }
  try {
    const permission = await Notification.requestPermission();
    if (permission === 'granted') { $('#notification-status').textContent = 'О поступлениях и платежах, пока приложение открыто'; checkDebtReminders(); checkIncomeReminders(); checkExpenseReminders(); showToast('Напоминания включены'); }
    else showToast('Разрешение на уведомления не выдано');
  } catch { showToast('Уведомления доступны через защищённое соединение'); }
});

$('#import-statement').addEventListener('click', beginStatementImport);
$('#statement-file').addEventListener('change', async (event) => {
  const file = event.target.files?.[0]; if (!file) return;
  try {
    if (file.type === 'application/pdf' || file.name.toLocaleLowerCase().endsWith('.pdf')) {
      const operations = await parseAlfaPdf(await file.arrayBuffer());
      configureImport([['Дата операции', 'Описание операции', 'Сумма'], ...operations.map((item) => [item.date, item.description, String(item.amount).replace('.', ',')])]);
      $('#import-summary').textContent = `PDF обработан в браузере: найдено операций ${operations.length}. Файл не отправляется на сервер.`;
    } else configureImport(parseCsvText(decodeStatement(await file.arrayBuffer())));
  }
  catch (error) { parsedStatement = null; $('#import-mapping').classList.add('hidden'); showToast(error.message || 'Не удалось прочитать выписку'); }
});
['date-column', 'description-column', 'amount-column', 'debit-column', 'credit-column', 'import-weekly-income'].forEach((id) => $(`#${id}`).addEventListener('change', updateImportPreview));
$('#confirm-import').addEventListener('click', () => {
  const weeklyIncome = $('#import-weekly-income').checked; const seen = new Set(state.importedKeys); const fresh = statementCandidates().filter((row) => { if (seen.has(row.fingerprint)) return false; seen.add(row.fingerprint); return true; });
  if (!fresh.length) { showToast('Новых операций для импорта нет'); return; }
  for (const row of fresh) {
    state.entries.push({ id: crypto.randomUUID(), kind: row.kind, amount: row.amount, category: row.category, note: row.note || (row.kind === 'income' ? 'Импортированное поступление' : 'Импортированная покупка'), date: row.date, weekStart: weeklyIncome && row.kind === 'income', imported: true, categoryRuleId: row.ruleId || '' });
    state.importedKeys.push(row.fingerprint);
  }
  persist(); render(); dialog('import-dialog').close(); showToast(`Импортировано операций: ${fresh.length}`);
});
$('#save-plan').addEventListener('click', () => { state.plan = $('#urge-plan-input').value.trim(); persist(); showToast('План сохранён'); });
$('#start-timer').addEventListener('click', () => {
  if (timerInterval) { clearInterval(timerInterval); timerInterval = null; $('#start-timer').textContent = 'Продолжить паузу'; return; }
  $('#start-timer').textContent = 'Поставить на паузу';
  timerInterval = setInterval(() => { timerSeconds -= 1; updateTimer(); if (timerSeconds <= 0) { clearInterval(timerInterval); timerInterval = null; $('#start-timer').textContent = 'Начать ещё одну паузу'; showToast('Пауза завершилась. Как ты сейчас?'); } }, 1000);
});
$('#save-settings').addEventListener('click', () => { state.plan = $('#plan-input').value.trim(); state.protectedReason = $('#protected-reason').value.trim(); state.theme = $('#theme-select').value; persist(); render(); dialog('settings-dialog').close(); showToast('Настройки сохранены'); });
$('#export-data').addEventListener('click', () => {
  const blob = new Blob([JSON.stringify({ ...state, exportedAt: new Date().toISOString() }, null, 2)], { type: 'application/json' });
  const link = document.createElement('a'); link.href = URL.createObjectURL(blob); link.download = `тихий-бюджет-${monthKey()}.json`; link.click(); URL.revokeObjectURL(link.href); showToast('Файл с данными скачан');
});
$('#import-backup').addEventListener('click', () => $('#backup-file').click());
$('#backup-file').addEventListener('change', async (event) => {
  const file = event.target.files?.[0]; if (!file) return;
  try {
    const backup = JSON.parse(await file.text()); const imported = backup?.data && typeof backup.data === 'object' ? backup.data : backup;
    if (!Array.isArray(imported.entries)) throw new Error('В файле нет списка записей бюджета.');
    if (!confirm('Заменить данные этого браузера резервной копией?')) return;
    state = { ...structuredClone(defaults), ...imported, envelopes: mergeDefaultEnvelopes(imported.envelopes), incomeCategories: Array.isArray(imported.incomeCategories) && imported.incomeCategories.length ? imported.incomeCategories : structuredClone(defaults.incomeCategories), budgets: { ...defaults.budgets, ...(imported.budgets || {}) } };
    if (migrateImportedStatementEntries()) persist();
    persist(); render(); showToast('Резервная копия загружена');
  } catch (error) { showToast(error.message || 'Не удалось прочитать файл'); }
  finally { event.target.value = ''; }
});
$('#delete-data').addEventListener('click', () => {
  if (!confirm('Удалить все доходы, расходы, лимиты и план поддержки с этого устройства? Это действие нельзя отменить.')) return;
  state = structuredClone(defaults); persist(); render(); dialog('settings-dialog').close(); showToast('Все записи удалены');
});
document.querySelectorAll('[data-close]').forEach((button) => button.addEventListener('click', () => button.closest('dialog').close()));
document.querySelectorAll('dialog .close-button').forEach((button) => button.addEventListener('click', (event) => { event.preventDefault(); button.closest('dialog').close(); }));
document.querySelectorAll('dialog').forEach((item) => item.addEventListener('click', (event) => { if (event.target === item) item.close(); }));
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('./sw.js').catch(() => {});
document.addEventListener('visibilitychange', () => { if (!document.hidden) { checkDebtReminders(); checkIncomeReminders(); checkExpenseReminders(); } });
setInterval(() => { checkDebtReminders(); checkIncomeReminders(); checkExpenseReminders(); }, 60 * 60 * 1000);
window.addEventListener('online', () => { if (cloudUser) syncCloudNow(true); });
document.addEventListener('visibilitychange', () => { if (!document.hidden && cloudUser) syncCloudNow(false); });
initialiseCloudSession();
render();
