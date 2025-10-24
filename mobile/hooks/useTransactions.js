// hooks/useTransaction.js
import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { API_URL } from "../constants/api";

export const useTransaction = (userId) => {
  const [transactions, setTransactions] = useState([]);
  const [summary, setSummary] = useState({
    balance: 0,
    income: 0,
    expenses: 0
  });
  const [Isloading, setIsloading] = useState(true);

  // Fetch transactions
  const fetchTransactions = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/transactions/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch transactions");

      const data = await response.json();
      console.log("Fetched transactions:", data);

      // Handle case if API wraps data
      if (Array.isArray(data)) {
        setTransactions(data);
      } else if (Array.isArray(data.transactions)) {
        setTransactions(data.transactions);
      } else {
        setTransactions([]);
      }
    } catch (error) {
      console.error("Error fetching transactions", error);
      Alert.alert("Error", "Failed to load transactions");
      setTransactions([]);
    }
  }, [userId]);

  // Fetch summary
  const fetchSummary = useCallback(async () => {
    try {
      const response = await fetch(`${API_URL}/transactions/summary/${userId}`);
      if (!response.ok) throw new Error("Failed to fetch transaction summary");

      const data = await response.json();
      console.log("Fetched summary:", data);

      if (data && typeof data === "object") {
        setSummary({
          balance: data.balance || 0,
          income: data.income || 0,
          expenses: data.expenses || 0
        });
      } else {
        setSummary({ balance: 0, income: 0, expenses: 0 });
      }
    } catch (error) {
      console.error("Error fetching transaction summary", error);
      Alert.alert("Error", "Failed to load transaction summary");
      setSummary({ balance: 0, income: 0, expenses: 0 });
    }
  }, [userId]);

  // Load all data
  const loadData = useCallback(async () => {
    if (!userId) return;
    setIsloading(true);
    try {
      await Promise.all([fetchTransactions(), fetchSummary()]);
    } catch (error) {
      console.error("Error loading data!", error);
      Alert.alert("Error", "Something went wrong while loading data");
    } finally {
      setIsloading(false);
    }
  }, [fetchTransactions, fetchSummary, userId]);

  // Delete transaction
  const deleteTransaction = async (id) => {
    try {
      const response = await fetch(`${API_URL}/transactions/${id}`, { method: "DELETE" });
      if (!response.ok) throw new Error("Failed to delete transaction");

      await loadData();
      Alert.alert("Success", "Transaction deleted successfully");
    } catch (error) {
      console.error("Error deleting transaction", error);
      Alert.alert("Error", error.message);
    }
  };

  return { transactions, summary, Isloading, loadData, deleteTransaction };
};

