import React from 'react';
import { format } from 'date-fns';
import './TransactionList.css';

/**
 * Transaction list component to display all transactions
 */
const TransactionList = ({ transactions, onEdit, onDelete }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  if (transactions.length === 0) {
    return (
      <div className='empty-state'>
        <p>No transactions yet. Add your first transaction!</p>
      </div>
    );
  }

  return (
    <div className='transaction-list'>
      {transactions.map((transaction) => (
        <div key={transaction._id} className='transaction-item'>
          <div className='transaction-info'>
            <div className='transaction-main'>
              <h4 className='transaction-category'>{transaction.category}</h4>
              {transaction.description && (
                <p className='transaction-description'>
                  {transaction.description}
                </p>
              )}
              <p className='transaction-date'>
                {format(new Date(transaction.date), 'MMM dd, yyyy')}
              </p>
            </div>
            <div className='transaction-amount-container'>
              <p
                className={`transaction-amount ${
                  transaction.type === 'income' ? 'income' : 'expense'
                }`}
              >
                {transaction.type === 'income' ? '+' : '-'}
                {formatAmount(transaction.amount)}
              </p>
            </div>
          </div>
          <div className='transaction-actions'>
            <button
              onClick={() => onEdit(transaction)}
              className='btn-edit'
              title='Edit'
            >
              ✏️
            </button>
            <button
              onClick={() => onDelete(transaction._id)}
              className='btn-delete'
              title='Delete'
            >
              🗑️
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

export default TransactionList;
