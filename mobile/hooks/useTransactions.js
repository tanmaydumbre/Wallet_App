// react custom hook file
import { useCallback, useState } from "react";
import { Alert } from "react-native";
import { API_URL } from "../constants/api";

// const API_URL = "https://wallet-api-2bue.onrender.com/api" // use this if you are using physical device
// const API_URL = "http://localhost/transactions/api"  -    use this if you are using emulator

export const useTransaction = (userId) => {
     const [transactions, setTranansactions] = useState([])
     const [summary, setSummary] = useState({
        balance: 0,
        income: 0,
        expenses: 0
     });
     const [Isloading, setIsloading] = useState(true);

     // useCallback is used for performance reasons, it will memoize the function
     const fetchTransactions = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/transactions/${userId}`)
            const data = await response.json()
            setTranansactions(data)
        } catch (error) {
            console.error("Error fetching transactions",error)
            
        }
     },[userId]);

       const fetchSummary = useCallback(async () => {
        try {
            const response = await fetch(`${API_URL}/transactions/summary/${userId}`)
            const data = await response.json()
            setSummary(data)
        } catch (error) {
            console.error("Error fetching transactions",error)
            
        }
     },[userId])

    const loadData = useCallback(async () => {
        if (!userId) return;
        setIsloading(true);
        try {
            // can run in parallel
            await Promise.all([fetchTransactions(),fetchSummary()]);
        } catch (error) {
            console.log("Error loading data!",error)
            
        }finally {
            setIsloading(false)
        }

    },[fetchTransactions,fetchSummary,userId]);

    const deleteTransaction = async (id) => {
        try {
            const response = await fetch(`${API_URL}/transactions/${id}`,{method:"DELETE"})
            if(!response.ok) throw new Error("Failed to delete transaction");

            // Refresh data after deletion
            loadData();
            Alert.alert("Success","transaction deleted successfully")
        } catch (error) {
            console.log("Error deleting transaction",error)
            Alert.alert("Error",error.message)
        }
    }
    return { transactions, summary, Isloading, loadData, deleteTransaction }
}   