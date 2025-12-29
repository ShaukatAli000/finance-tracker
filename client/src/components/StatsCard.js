import React from 'react';
import './StatsCard.css';

/**
 * Stats card component to display financial statistics
 */
const StatsCard = ({ title, amount, type }) => {
  const formatAmount = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getCardClass = () => {
    if (type === 'balance') return 'stats-card balance';
    if (type === 'income') return 'stats-card income';
    return 'stats-card expense';
  };

  return (
    <div className={getCardClass()}>
      <h3 className='stats-title'>{title}</h3>
      <p className='stats-amount'>{formatAmount(amount)}</p>
    </div>
  );
};

export default StatsCard;
