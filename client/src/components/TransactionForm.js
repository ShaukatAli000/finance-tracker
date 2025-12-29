import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './TransactionForm.css';

/**
 * Transaction form component for adding/editing transactions
 */
const TransactionForm = ({ transaction, onSave, onCancel }) => {
  const [formData, setFormData] = useState({
    type: 'expense',
    category: '',
    amount: '',
    description: '',
    date: new Date().toISOString().split('T')[0],
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const categories = {
    income: ['Salary', 'Freelance', 'Investment', 'Gift', 'Other'],
    expense: [
      'Food',
      'Transport',
      'Shopping',
      'Bills',
      'Entertainment',
      'Health',
      'Other',
    ],
  };

  useEffect(() => {
    if (transaction) {
      setFormData({
        type: transaction.type,
        category: transaction.category,
        amount: transaction.amount,
        description: transaction.description || '',
        date: new Date(transaction.date).toISOString().split('T')[0],
      });
    }
  }, [transaction]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const payload = {
        ...formData,
        amount: parseFloat(formData.amount),
      };

      if (transaction) {
        await axios.put(`/api/transactions/${transaction._id}`, payload);
      } else {
        await axios.post('/api/transactions', payload);
      }

      onSave();
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save transaction');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className='transaction-form-container'>
      <form onSubmit={handleSubmit} className='transaction-form'>
        <h3>{transaction ? 'Edit Transaction' : 'Add Transaction'}</h3>
        {error && <div className='error-message'>{error}</div>}

        <div className='form-group'>
          <label>Type</label>
          <div className='radio-group'>
            <label className='radio-label'>
              <input
                type='radio'
                name='type'
                value='income'
                checked={formData.type === 'income'}
                onChange={handleChange}
              />
              Income
            </label>
            <label className='radio-label'>
              <input
                type='radio'
                name='type'
                value='expense'
                checked={formData.type === 'expense'}
                onChange={handleChange}
              />
              Expense
            </label>
          </div>
        </div>

        <div className='form-group'>
          <label htmlFor='category'>Category</label>
          <select
            id='category'
            name='category'
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value=''>Select category</option>
            {categories[formData.type].map((cat) => (
              <option key={cat} value={cat}>
                {cat}
              </option>
            ))}
          </select>
        </div>

        <div className='form-group'>
          <label htmlFor='amount'>Amount</label>
          <input
            type='number'
            id='amount'
            name='amount'
            value={formData.amount}
            onChange={handleChange}
            step='0.01'
            min='0'
            required
          />
        </div>

        <div className='form-group'>
          <label htmlFor='description'>Description</label>
          <input
            type='text'
            id='description'
            name='description'
            value={formData.description}
            onChange={handleChange}
            placeholder='Optional'
          />
        </div>

        <div className='form-group'>
          <label htmlFor='date'>Date</label>
          <input
            type='date'
            id='date'
            name='date'
            value={formData.date}
            onChange={handleChange}
            required
          />
        </div>

        <div className='form-actions'>
          <button type='submit' className='btn-primary' disabled={loading}>
            {loading ? 'Saving...' : transaction ? 'Update' : 'Add'}
          </button>
          <button type='button' onClick={onCancel} className='btn-secondary'>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default TransactionForm;
