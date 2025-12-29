import React from 'react';
import { Doughnut } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import './CategoryChart.css';

ChartJS.register(ArcElement, Tooltip, Legend);

/**
 * Category chart component to display expense breakdown
 */
const CategoryChart = ({ categoryBreakdown }) => {
  const categories = Object.keys(categoryBreakdown);
  const amounts = Object.values(categoryBreakdown);

  if (categories.length === 0) {
    return (
      <div className='chart-empty'>
        <p>
          No expense data available. Add some expenses to see the breakdown!
        </p>
      </div>
    );
  }

  // Generate colors - use primary color with variations
  const generateColors = (count) => {
    const colors = [];
    const baseColor = { r: 224, g: 83, b: 31 };

    for (let i = 0; i < count; i++) {
      const hue = (i * 137.508) % 360; // Golden angle for better distribution
      const saturation = 60 + (i % 3) * 10;
      const lightness = 45 + (i % 2) * 10;

      // Convert HSL to RGB (simplified)
      const h = hue / 360;
      const s = saturation / 100;
      const l = lightness / 100;

      const c = (1 - Math.abs(2 * l - 1)) * s;
      const x = c * (1 - Math.abs(((h * 6) % 2) - 1));
      const m = l - c / 2;

      let r, g, b;
      if (h < 1 / 6) {
        r = c;
        g = x;
        b = 0;
      } else if (h < 2 / 6) {
        r = x;
        g = c;
        b = 0;
      } else if (h < 3 / 6) {
        r = 0;
        g = c;
        b = x;
      } else if (h < 4 / 6) {
        r = 0;
        g = x;
        b = c;
      } else if (h < 5 / 6) {
        r = x;
        g = 0;
        b = c;
      } else {
        r = c;
        g = 0;
        b = x;
      }

      colors.push(
        `rgb(${Math.round((r + m) * 255)}, ${Math.round(
          (g + m) * 255
        )}, ${Math.round((b + m) * 255)})`
      );
    }

    // Ensure primary color is first
    colors[0] = `rgb(${baseColor.r}, ${baseColor.g}, ${baseColor.b})`;
    return colors;
  };

  const colors = generateColors(categories.length);

  const data = {
    labels: categories,
    datasets: [
      {
        data: amounts,
        backgroundColor: colors,
        borderColor: '#ffffff',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          padding: 15,
          font: {
            size: 12,
          },
        },
      },
      tooltip: {
        callbacks: {
          label: function (context) {
            const label = context.label || '';
            const value = new Intl.NumberFormat('en-US', {
              style: 'currency',
              currency: 'USD',
            }).format(context.parsed);
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${label}: ${value} (${percentage}%)`;
          },
        },
      },
    },
  };

  return (
    <div className='chart-container'>
      <Doughnut data={data} options={options} />
    </div>
  );
};

export default CategoryChart;
