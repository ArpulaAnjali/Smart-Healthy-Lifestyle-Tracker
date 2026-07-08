import React from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
} from 'chart.js';
import { useHealth } from '../context/HealthContext';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

export const WaterTrendChart = ({ dataLabels, values }) => {
  const { theme } = useHealth();
  const isDark = theme === 'dark';

  const data = {
    labels: dataLabels,
    datasets: [
      {
        label: 'Water Intake (ml)',
        data: values,
        borderColor: '#3b82f6', // blue-500
        backgroundColor: 'rgba(59, 130, 246, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#3b82f6',
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#0f172a',
        bodyColor: isDark ? '#f8fafc' : '#0f172a',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: {
          color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
    },
  };

  return <div className="h-64"><Line data={data} options={options} /></div>;
};

export const CalorieComparisonChart = ({ dataLabels, consumed, burned }) => {
  const { theme } = useHealth();
  const isDark = theme === 'dark';

  const data = {
    labels: dataLabels,
    datasets: [
      {
        label: 'Consumed (kcal)',
        data: consumed,
        backgroundColor: 'rgba(34, 197, 94, 0.8)', // emerald-500
        borderRadius: 6,
      },
      {
        label: 'Burned (kcal)',
        data: burned,
        backgroundColor: 'rgba(245, 158, 11, 0.8)', // amber-500
        borderRadius: 6,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        labels: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif', size: 12, weight: '600' },
        },
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#0f172a',
        bodyColor: isDark ? '#f8fafc' : '#0f172a',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: {
          color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
    },
  };

  return <div className="h-64"><Bar data={data} options={options} /></div>;
};

export const SleepDurationChart = ({ dataLabels, hours }) => {
  const { theme } = useHealth();
  const isDark = theme === 'dark';

  const data = {
    labels: dataLabels,
    datasets: [
      {
        label: 'Sleep Duration (hrs)',
        data: hours,
        borderColor: '#a855f7', // purple-500
        backgroundColor: 'rgba(168, 85, 247, 0.15)',
        borderWidth: 3,
        fill: true,
        tension: 0.3,
        pointBackgroundColor: '#a855f7',
        pointHoverRadius: 7,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#0f172a',
        bodyColor: isDark ? '#f8fafc' : '#0f172a',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        grid: {
          color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
    },
  };

  return <div className="h-64"><Line data={data} options={options} /></div>;
};

export const HealthScoreTrendChart = ({ dataLabels, scores }) => {
  const { theme } = useHealth();
  const isDark = theme === 'dark';

  const data = {
    labels: dataLabels,
    datasets: [
      {
        label: 'Health Score',
        data: scores,
        borderColor: '#10b981', // emerald-500
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        borderWidth: 3.5,
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#10b981',
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        backgroundColor: isDark ? '#1e293b' : '#ffffff',
        titleColor: isDark ? '#f8fafc' : '#0f172a',
        bodyColor: isDark ? '#f8fafc' : '#0f172a',
        borderColor: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.1)',
        borderWidth: 1,
      },
    },
    scales: {
      y: {
        min: 0,
        max: 100,
        grid: {
          color: isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
      x: {
        grid: {
          display: false,
        },
        ticks: {
          color: isDark ? '#94a3b8' : '#64748b',
          font: { family: 'Outfit, sans-serif' },
        },
      },
    },
  };

  return <div className="h-64"><Line data={data} options={options} /></div>;
};
