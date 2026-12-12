import api from "./api";

// params: { search, type, category, startDate, endDate } - empty values are skipped
export const getTransactions = async (params = {}) => {
  const clean = Object.fromEntries(
    Object.entries(params).filter(([, value]) => value !== "" && value !== undefined)
  );
  return (await api.get("/transactions", { params: clean })).data;
};

export const getTransaction = async (id) => (await api.get(`/transactions/${id}`)).data;

export const createTransaction = async (data) => (await api.post("/transactions", data)).data;

export const updateTransaction = async (id, data) =>
  (await api.put(`/transactions/${id}`, data)).data;

export const deleteTransaction = async (id) => (await api.delete(`/transactions/${id}`)).data;

export const getSummary = async () => (await api.get("/transactions/summary")).data;

export const getReports = async (year) =>
  (await api.get("/transactions/reports", { params: year ? { year } : {} })).data;
