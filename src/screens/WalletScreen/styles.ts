import { StyleSheet, TouchableOpacity } from 'react-native';

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: 'white',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: '#008C72',
    padding: 20,
  },
  title: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
  },
  iconsContainer: {
    flexDirection: 'row',
  },
  icon: {
    width: 24,
    height: 24,
    marginLeft: 10,
  },
  balanceContainer: {
    flexDirection: 'row',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  hiddenBalanceIcon: {
    width: 60,
    height: 60,
  },
  balanceText: {
    fontSize: 48,
    fontWeight: 'bold',
    marginTop: 10,
  },
  eyeIcon: {
    marginLeft: 10,
  },
  titleAvailableBalance: {
    color: '#28a745'
  },
  balanceDescription: {
    textAlign: 'center',
    fontSize: 14,
    color: 'black',
    padding: 12
  },
  tabs: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#008C72',
    padding: 10,
  },
  tab: {
    color: 'white',
    fontSize: 16,
  },
  tabSelected: {
    fontWeight: 'bold',
    textDecorationLine: 'underline',
    color: 'white',
    fontSize: 16,
  },
  transactionItem: {
    flexDirection: 'column',
    padding: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#ddd',
  },
  transactionText: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  transactionDate: {
    fontSize: 12,
    color: 'gray',
  },
  transactionAmount: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  credit: {
    color: 'green',
  },
  debit: {
    color: 'red',
  },
  bottomNav: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#008C72',
    padding: 15,
  },
  navItem: {
    alignItems: 'center',
  },
  navIcon: {
    width: 24,
    height: 24,
  },
  navText: {
    color: 'white',
    fontSize: 12,
  },
  payButton: {
    backgroundColor: 'white',
    borderRadius: 50,
    padding: 15,
    marginTop: -25,
  },
  payText: {
    color: '#008C72',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
