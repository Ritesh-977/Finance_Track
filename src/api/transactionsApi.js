// Simulated async delay
const delay = (ms = 600) => new Promise(res => setTimeout(res, ms));

let _transactions = [];

export const setApiData = (txns) => { _transactions = [...txns]; };

export const fetchTransactions = async () => {
  await delay(600);
  return [..._transactions];
};

export const addTransactionApi = async (tx) => {
  await delay(300);
  _transactions = [tx, ..._transactions];
  return tx;
};

export const updateTransactionApi = async (id, patch) => {
  await delay(300);
  _transactions = _transactions.map(t => t.id === id ? { ...t, ...patch } : t);
  return _transactions.find(t => t.id === id);
};

export const deleteTransactionApi = async (id) => {
  await delay(300);
  _transactions = _transactions.filter(t => t.id !== id);
  return id;
};
