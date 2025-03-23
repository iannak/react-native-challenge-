import React, { useEffect, useState } from 'react';
import { View, Text, FlatList, ActivityIndicator, TouchableOpacity } from 'react-native';
import axios from 'axios';
import { Feather, MaterialIcons } from '@expo/vector-icons';
import { styles } from './styles';

const BALANCE_API = 'https://5efb30ac80d8170016f7613d.mockapi.io/api/mock/balance';
const TRANSACTIONS_API = 'https://5efb30ac80d8170016f7613d.mockapi.io/api/mock/transactions';

interface BalanceResponse {
  saldo: number;
}

interface Transaction {
  id: string;
  descricao: string;
  dataTransacao: string;
  tipoLancamento: 'C' | 'D';
  valorTransacao: number;
}

// Main Component
export default function WalletScreen() {
  const [balance, setBalance] = useState<number | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedTab, setSelectedTab] = useState<'Tudo' | 'Entrada' | 'Saída' | 'Futuro'>('Tudo');
  const [isBalanceVisible, setIsBalanceVisible] = useState(false);

  useEffect(() => {
    const fetchData = async () => {
      await fetchBalance();
      await fetchTransactions();
      setLoading(false);
    };
    fetchData();
  }, []);

  const fetchBalance = async () => {
    try {
      const response = await axios.get<BalanceResponse>(BALANCE_API);
      setBalance(response.data.saldo);
    } catch (error) {
      console.error('Error fetching balance:', error);
    }
  };

  const fetchTransactions = async () => {
    try {
      const response = await axios.get<Transaction[]>(TRANSACTIONS_API);
      setTransactions(response.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    }
  };

  const filteredTransactions = transactions.filter((transaction) => {
    if (selectedTab === 'Entrada') return transaction.tipoLancamento === 'C';
    if (selectedTab === 'Saída') return transaction.tipoLancamento === 'D';
    return true;
  });

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Feather name="menu" size={24} color="white" />

        <Text style={styles.title}>Carteira Digital</Text>
        <View style={styles.iconsContainer}>
          <Feather name="plus-square" size={24} color="white" />
          <MaterialIcons name="place" size={24} color="white" style={styles.icon} />
        </View>
      </View>

      <View style={styles.balanceContainer}>
        <Text style={styles.balanceText}>
          {balance !== null ? (isBalanceVisible ? `R$ ${balance.toFixed(2)}` : "*****") : <ActivityIndicator />}
        </Text>
        <TouchableOpacity onPress={() => setIsBalanceVisible(!isBalanceVisible)} style={styles.eyeIcon}>
          <MaterialIcons name={isBalanceVisible ? "visibility" : "visibility-off"} size={24} color="#008C72" />
        </TouchableOpacity>
      </View>

      <Text style={styles.balanceDescription}>
        Esse é o valor total de cashback, depósitos, pagamentos e transferências recebidas.
      </Text>


      <View style={styles.tabs}>
        {['Tudo', 'Entrada', 'Saída', 'Futuro'].map((tab) => (
          <TouchableOpacity key={tab} onPress={() => setSelectedTab(tab as any)}>
            <Text style={selectedTab === tab ? styles.tabSelected : styles.tab}>{tab}</Text>
          </TouchableOpacity>
        ))}
      </View>

      {loading ? (
        <ActivityIndicator size="large" color="#008C72" />
      ) : (
        <FlatList
          data={filteredTransactions}
          keyExtractor={(item) => item.id}
          renderItem={({ item }) => (
            <View style={styles.transactionItem}>
              <Text style={styles.transactionText}>{item.descricao}</Text>
              <Text style={styles.transactionDate}>{item.dataTransacao}</Text>
              <Text style={[styles.transactionAmount, item.tipoLancamento === 'C' ? styles.credit : styles.debit]}>
                {item.tipoLancamento === 'C' ? `+ R$ ${item.valorTransacao.toFixed(2)}` : `- R$ ${item.valorTransacao.toFixed(2)}`}
              </Text>
            </View>
          )}
        />
      )}

      <View style={styles.bottomNav}>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="home" size={24} color="white" />
          <Text style={styles.navText}>Início</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <MaterialIcons name="receipt" size={24} color="white" />
          <Text style={styles.navText}>Transações</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.payButton}>
          <MaterialIcons name="payment" size={24} color="#008C72" />
          <Text style={styles.payText}>Pagar</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="credit-card" size={24} color="white" />
          <Text style={styles.navText}>Meus Cartões</Text>
        </TouchableOpacity>
        <TouchableOpacity style={styles.navItem}>
          <Feather name="user" size={24} color="white" />
          <Text style={styles.navText}>Perfil</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}
