/* NestEgg data: the Alvarez family's November 2026 budget.
   Seed figures live here; the store keeps edits in localStorage so every
   control (add, delete, mark paid) persists across pages and reloads. */
'use strict';

const STORE_KEY = 'nestegg-v1';

const SEED = {
  household: 'The Alvarez family',
  month: 'November 2026',
  today: '2026-11-25',
  incomeSources: [
    { id: 'inc-maya', name: "Maya's salary — product designer", amount: 4600 },
    { id: 'inc-daniel', name: "Daniel's salary — high-school teacher", amount: 3300 },
    { id: 'inc-freelance', name: 'Freelance illustration (Maya)', amount: 420 },
    { id: 'inc-interest', name: 'Savings interest', amount: 38 },
  ],
  budgets: [
    { category: 'Housing', budget: 1850 },
    { category: 'Groceries', budget: 720 },
    { category: 'Utilities', budget: 310 },
    { category: 'Transport', budget: 380 },
    { category: 'Dining out', budget: 240 },
    { category: 'Kids & school', budget: 420 },
    { category: 'Health', budget: 260 },
    { category: 'Entertainment', budget: 150 },
    { category: 'Shopping', budget: 300 },
  ],
  transactions: [
    { id: 't01', date: '2026-11-01', name: 'Rent — Alvarez Apartments', category: 'Housing', amount: 1850 },
    { id: 't02', date: '2026-11-02', name: 'FreshMart weekly shop', category: 'Groceries', amount: 96 },
    { id: 't03', date: '2026-11-03', name: 'City Power — electricity', category: 'Utilities', amount: 132 },
    { id: 't04', date: '2026-11-04', name: 'Fuel — Shell', category: 'Transport', amount: 58 },
    { id: 't05', date: '2026-11-05', name: 'City Water', category: 'Utilities', amount: 48 },
    { id: 't06', date: '2026-11-06', name: 'GreenGrocer market', category: 'Groceries', amount: 74 },
    { id: 't07', date: '2026-11-07', name: 'Internet — FiberCo', category: 'Utilities', amount: 79 },
    { id: 't08', date: '2026-11-07', name: 'Family movie night', category: 'Entertainment', amount: 96 },
    { id: 't09', date: '2026-11-08', name: 'Taco truck dinner', category: 'Dining out', amount: 42 },
    { id: 't10', date: '2026-11-09', name: 'FreshMart weekly shop', category: 'Groceries', amount: 88 },
    { id: 't12', date: '2026-11-10', name: 'School supplies — Sofia', category: 'Kids & school', amount: 87 },
    { id: 't13', date: '2026-11-11', name: 'Fuel — Shell', category: 'Transport', amount: 61 },
    { id: 't14', date: '2026-11-12', name: 'Phone — MobileCo', category: 'Utilities', amount: 96 },
    { id: 't15', date: '2026-11-13', name: 'Costco bulk shop', category: 'Groceries', amount: 142 },
    { id: 't16', date: '2026-11-13', name: 'Shoes — Leo', category: 'Shopping', amount: 118 },
    { id: 't17', date: '2026-11-14', name: 'Pizza night', category: 'Dining out', amount: 58 },
    { id: 't18', date: '2026-11-15', name: 'Metro cards — family', category: 'Transport', amount: 48 },
    { id: 't19', date: '2026-11-16', name: 'FreshMart weekly shop', category: 'Groceries', amount: 81 },
    { id: 't20', date: '2026-11-17', name: 'Piano lesson — Sofia', category: 'Kids & school', amount: 108 },
    { id: 't21', date: '2026-11-18', name: 'Car service — oil & brakes', category: 'Transport', amount: 145 },
    { id: 't22', date: '2026-11-20', name: 'GreenGrocer market', category: 'Groceries', amount: 69 },
    { id: 't23', date: '2026-11-20', name: 'Dentist check-up + pharmacy — Daniel', category: 'Health', amount: 142 },
    { id: 't24', date: '2026-11-21', name: 'Gas — heating', category: 'Utilities', amount: 42 },
    { id: 't25', date: '2026-11-23', name: 'Sushi dinner — anniversary', category: 'Dining out', amount: 118 },
    { id: 't26', date: '2026-11-24', name: 'Thanksgiving shop — FreshMart', category: 'Groceries', amount: 304 },
  ],
  goals: [
    { id: 'g-emergency', name: 'Emergency fund', saved: 4150, target: 6000, note: 'Six months of essentials, kept in a high-yield savings account.' },
    { id: 'g-bali', name: 'Bali holiday', saved: 980, target: 2400, note: 'Flights + a week in Ubud next summer — the kids have never flown.' },
    { id: 'g-car', name: 'Replace the car', saved: 2300, target: 8000, note: 'The 2014 hatchback is on its last legs; aiming for a used hybrid.' },
    { id: 'g-college', name: 'College fund', saved: 1750, target: 10000, note: 'A little every month for Sofia and Leo, started when Sofia turned ten.' },
  ],
  bills: [
    { id: 'b-rent', name: 'Rent', amount: 1850, dueDay: 1, paid: true },
    { id: 'b-electric', name: 'Electricity — City Power', amount: 132, dueDay: 3, paid: true },
    { id: 'b-water', name: 'Water', amount: 48, dueDay: 5, paid: true },
    { id: 'b-internet', name: 'Internet — FiberCo', amount: 79, dueDay: 7, paid: true },
    { id: 'b-phone', name: 'Phone — MobileCo', amount: 96, dueDay: 12, paid: true },
    { id: 'b-insurance', name: 'Car insurance', amount: 170, dueDay: 15, paid: true },
    { id: 'b-gym', name: 'Gym — Riverside Fitness', amount: 45, dueDay: 26, paid: false },
    { id: 'b-streaming', name: 'Streaming bundle', amount: 22, dueDay: 27, paid: false },
  ],
  monthly: [
    { month: 'Jun', income: 8120, spent: 5890 },
    { month: 'Jul', income: 8240, spent: 6140 },
    { month: 'Aug', income: 7980, spent: 6420 },
    { month: 'Sep', income: 8358, spent: 6010 },
    { month: 'Oct', income: 8210, spent: 5880 },
  ],
};

function cloneSeed() {
  return JSON.parse(JSON.stringify(SEED));
}

function loadStore() {
  try {
    const raw = localStorage.getItem(STORE_KEY);
    if (raw) {
      const data = JSON.parse(raw);
      if (data && Array.isArray(data.transactions) && Array.isArray(data.budgets)) return data;
    }
  } catch (e) { /* corrupted storage: fall through to the seed */ }
  return cloneSeed();
}

function saveStore(data) {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(data)); } catch (e) { /* storage full or blocked */ }
}

function resetStore() {
  localStorage.removeItem(STORE_KEY);
  return cloneSeed();
}

/* ---- derived figures, always computed from the live data ---- */
function totalIncome(data) {
  return data.incomeSources.reduce((sum, s) => sum + s.amount, 0);
}
function totalSpent(data) {
  return data.transactions.reduce((sum, t) => sum + t.amount, 0);
}
function spentByCategory(data) {
  const out = {};
  for (const b of data.budgets) out[b.category] = 0;
  for (const t of data.transactions) out[t.category] = (out[t.category] || 0) + t.amount;
  return out;
}
function totalBudget(data) {
  return data.budgets.reduce((sum, b) => sum + b.budget, 0);
}
function totalSaved(data) {
  return data.goals.reduce((sum, g) => sum + g.saved, 0);
}
function billsDue(data) {
  return data.bills.filter((b) => !b.paid).reduce((sum, b) => sum + b.amount, 0);
}

function money(n) {
  return '$' + Math.round(n).toLocaleString('en-US');
}
function moneyCents(n) {
  return '$' + n.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}
function shortDate(iso) {
  const d = new Date(iso + 'T12:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
}
function uid(prefix) {
  return prefix + '-' + Date.now().toString(36) + Math.floor(Math.random() * 1296).toString(36);
}
