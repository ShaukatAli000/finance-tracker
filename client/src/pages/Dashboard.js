import React, { useState, useEffect, useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import axios from 'axios';
import TransactionList from '../components/TransactionList';
import TransactionForm from '../components/TransactionForm';
import StatsCard from '../components/StatsCard';
import CategoryChart from '../components/CategoryChart';
import './Dashboard.css';

/**
 * Dashboard page component - main page after login
 */
const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalIncome: 0,
    totalExpense: 0,
    balance: 0,
    categoryBreakdown: {},
  });
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingTransaction, setEditingTransaction] = useState(null);

  useEffect(() => {
    fetchTransactions();
    fetchStats();
  }, []);

  /**
   * Fetch all transactions
   */
  const fetchTransactions = async () => {
    try {
      const res = await axios.get('/api/transactions');
      setTransactions(res.data);
    } catch (error) {
      console.error('Error fetching transactions:', error);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetch transaction statistics
   */
  const fetchStats = async () => {
    try {
      const res = await axios.get('/api/transactions/stats');
      setStats(res.data);
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  /**
   * Handle transaction creation/update
   */
  const handleTransactionSave = async () => {
    await fetchTransactions();
    await fetchStats();
    setShowForm(false);
    setEditingTransaction(null);
  };

  /**
   * Handle transaction edit
   */
  const handleEdit = (transaction) => {
    setEditingTransaction(transaction);
    setShowForm(true);
  };

  /**
   * Handle transaction delete
   */
  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this transaction?')) {
      try {
        await axios.delete(`/api/transactions/${id}`);
        await fetchTransactions();
        await fetchStats();
      } catch (error) {
        console.error('Error deleting transaction:', error);
        alert('Failed to delete transaction');
      }
    }
  };

  if (loading) {
    return <div className='loading'>Loading...</div>;
  }

  return (
    <div className='dashboard'>
      <header className='dashboard-header'>
        <div>
          <h1>Welcome, {user?.name}!</h1>
          <p className='header-subtitle'>Track your finances</p>
        </div>
        <button onClick={logout} className='btn-logout'>
          Logout
        </button>
      </header>

      <div className='dashboard-content'>
        <div className='stats-section'>
          <StatsCard title='Balance' amount={stats.balance} type='balance' />
          <StatsCard title='Income' amount={stats.totalIncome} type='income' />
          <StatsCard
            title='Expenses'
            amount={stats.totalExpense}
            type='expense'
          />
        </div>

        <div className='main-content'>
          <div className='transactions-section'>
            <div className='section-header'>
              <h2>Transactions</h2>
              <button
                onClick={() => {
                  setEditingTransaction(null);
                  setShowForm(true);
                }}
                className='btn-primary'
              >
                + Add Transaction
              </button>
            </div>

            {showForm && (
              <TransactionForm
                transaction={editingTransaction}
                onSave={handleTransactionSave}
                onCancel={() => {
                  setShowForm(false);
                  setEditingTransaction(null);
                }}
              />
            )}

            <TransactionList
              transactions={transactions}
              onEdit={handleEdit}
              onDelete={handleDelete}
            />
          </div>

          <div className='charts-section'>
            <h2>Category Breakdown</h2>
            <CategoryChart categoryBreakdown={stats.categoryBreakdown} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
