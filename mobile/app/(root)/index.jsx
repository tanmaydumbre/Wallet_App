import { SignedIn, SignedOut, useUser } from '@clerk/clerk-expo'
import { FlatList, Image, RefreshControl, Text, TouchableOpacity, View } from 'react-native'
import { SignOutButton } from '@/components/SignOutButton'
import { useTransaction } from '../../hooks/useTransactions'
import { useEffect, useState } from 'react'
import PageLoader from '../../components/PageLoader'
import {styles} from "@/assets/styles/home.styles.js"
import { Ionicons } from '@expo/vector-icons'
import {  Link,useRouter } from "expo-router";
import { BalanceCard } from '../../components/BalanceCard'
import { TransactionItem } from '../../components/TransactionItem'
import { Alert } from 'react-native'
import NoTransactionsFound from '../../components/NoTransactionsFound'




export default function Page() {
  const { user } = useUser()
  const router = useRouter()
  const {transactions,summary,Isloading,loadData,deleteTransaction} = useTransaction(user.id)
  const [refreshing, setRefreshing] = useState(false)


  const onRefresh = async () => {
    setRefreshing(true)
    await loadData()
    setRefreshing(false)
  }

  useEffect(() => {
    loadData();
  },[loadData]);

    const handleDelete = (id) => {
         Alert.alert("Delete","Are you sure you want to Delete?",[
          {text:"Cancel",style:"cancel"},
          {text:"Delete",style:"destructive",onPress: () => deleteTransaction(id)}
  
         ])
      };

  if (Isloading && !refreshing) return <PageLoader />

  return (
    <View style={styles.container}>

      <View style={styles.content}>
        {/*HEADER*/}
        <View style={styles.header}>
        {/*LEFT*/}
        <View style={styles.headerLeft}>
            <Image
              source={require("../../assets/images/logo.png")}
              style={styles.headerLogo}
              resizeMode="contain"
            />
            <View style={styles.welcomeContainer}>
              <Text style={styles.welcomeText}>Welcome,</Text>
              <Text style={styles.usernameText}>
                {user?.emailAddresses[0]?.emailAddress.split("@")[0]}
              </Text>
            </View>
          </View>
        {/*RIGHT*/}
        <View style={styles.headerRight}>
          <TouchableOpacity style={styles.addButton} onPress={() => router.push("/create")}>
            <Ionicons name="add" size={20} color="#FFF"/>
            <Text style={styles.addButtonText}>ADD</Text>
          </TouchableOpacity>
          <SignOutButton />

        </View>

        </View>

        <BalanceCard summary={summary} />

        <View style={styles.transactionsHeaderContainer}>
          <Text style={styles.sectionTitle}>Recent Transactions</Text>

        </View>
      </View>
     
     {/* FlatList only renders the items those on the screen */}
     <FlatList
     style={styles.transactionsList}
     contentContainerStyle={styles.transactionsListContent}
     data={transactions}
     renderItem={({item}) => (
      <TransactionItem item={item} onDelete={handleDelete} />
     )}
    ListEmptyComponent={<NoTransactionsFound />}
    showsVerticalScrollIndicator={false}
    refreshControl={<RefreshControl  refreshing={refreshing} onRefresh={onRefresh}/>}

     />
    </View>
  )
}