const STORAGE_KEY = 'hisabiMealManagementState';

const safeStorage = (() => {
  try {
    const testKey = '__hisabi_storage_test__';
    window.localStorage.setItem(testKey, testKey);
    window.localStorage.removeItem(testKey);
    return window.localStorage;
  } catch {
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {}
    };
  }
})();

const getDefaultState = () => ({
  currentUserName: 'You',
  publishDay: '1st',
  publishCustomDate: '',
  totalMealCount: 128,
  totalMealRate: 48.75,
  totalBazarCost: 6055,
  bazarBudget: 7200,
  todayMealCount: 4,
  todayMealRate: 49.5,
  todayBazar: 198,
  myBazarCost: 1325,
  mealEntries: [
    { date: '2026-06-01', mealCount: 5, mealRate: 48.0, bazarCost: 240, status: 'Confirmed' },
    { date: '2026-06-02', mealCount: 4, mealRate: 49.5, bazarCost: 198, status: 'Confirmed' },
    { date: '2026-06-03', mealCount: 3, mealRate: 51.0, bazarCost: 153, status: 'Pending' },
    { date: '2026-06-04', mealCount: 6, mealRate: 47.0, bazarCost: 282, status: 'Confirmed' }
  ],
  pendingAppeals: [
    { id: 1, member: 'Amin', date: '2026-06-12', reason: 'Sick today, unable to eat.', status: 'Pending' },
    { id: 2, member: 'Rina', date: '2026-06-13', reason: 'Traveling back home.', status: 'Pending' }
  ],
  members: [
    { name: 'Amin', email: 'amin@example.com' },
    { name: 'Rina', email: 'rina@example.com' }
  ],
  budget: 7200,
  autoPublish: true
});

const safeParse = value => {
  try {
    return JSON.parse(value);
  } catch {
    return null;
  }
};

const mergeState = (base, override) => {
  const next = { ...base };
  Object.keys(base).forEach(key => {
    if (Array.isArray(base[key])) {
      next[key] = Array.isArray(override?.[key]) ? override[key] : base[key];
    } else if (override?.[key] !== undefined) {
      next[key] = override[key];
    }
  });
  return next;
};

const loadState = () => {
  const stored = safeParse(safeStorage.getItem(STORAGE_KEY));
  const state = mergeState(getDefaultState(), stored || {});
  if (!stored) {
    saveState(state);
  }
  return state;
};

const saveState = state => {
  safeStorage.setItem(STORAGE_KEY, JSON.stringify(state));
};

const getPublishLabel = state => {
  if (state.publishDay === 'custom') {
    return state.publishCustomDate
      ? `Published on ${state.publishCustomDate}`
      : 'Published on custom date';
  }

  return `Published on ${state.publishDay} day / custom day`;
};

const getPublishDayLabel = state => {
  if (state.publishDay === 'custom') {
    return state.publishCustomDate ? state.publishCustomDate : 'Custom date selected';
  }

  if (state.publishDay === '1st') return '1st of month';
  if (state.publishDay === '5th') return '5th of month';
  if (state.publishDay === '10th') return '10th of month';

  return `Every ${state.publishDay}`;
};

const getRemainingBudget = state => {
  const budget = Number(state.budget || state.bazarBudget || 0);
  const used = Number(state.totalBazarCost || 0);
  return Math.max(0, budget - used);
};
