import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement,
} from 'chart.js';
import { Bar, Pie, Line } from 'react-chartjs-2';

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  ArcElement,
  PointElement,
  LineElement
);

const DashboardCharts = ({ stats, ideas = [] }) => {
  // Process real category data from submitted ideas
  const processCategoryData = () => {
    const categoryCounts = {};
    
    // Initialize all possible categories
    const allCategories = ['Ed-Tech', 'Agri-Tech', 'Food-Tech', 'AI/ML', 'Fin-Tech', 'Health-Tech', 'Other'];
    allCategories.forEach(cat => {
      categoryCounts[cat] = 0;
    });
    
    // Count actual submissions by category
    ideas.forEach(idea => {
      if (idea.category) {
        if (idea.category === 'Other' && idea.categoryOther) {
          // For "Other" category, use the custom categoryOther value
          categoryCounts['Other']++;
        } else {
          categoryCounts[idea.category] = (categoryCounts[idea.category] || 0) + 1;
        }
      }
    });
    
    return {
      labels: allCategories,
      data: allCategories.map(cat => categoryCounts[cat] || 0)
    };
  };

  const categoryInfo = processCategoryData();

  // Prepare data for charts
  const statusData = {
    labels: ['Pending', 'Approved', 'Rejected'],
    datasets: [
      {
        data: [
          stats?.ideas?.Pending || 0,
          stats?.ideas?.Approved || 0,
          stats?.ideas?.Rejected || 0,
        ],
        backgroundColor: [
          'rgba(255, 193, 7, 0.8)',
          'rgba(40, 167, 69, 0.8)',
          'rgba(220, 53, 69, 0.8)',
        ],
        borderColor: [
          'rgba(255, 193, 7, 1)',
          'rgba(40, 167, 69, 1)',
          'rgba(220, 53, 69, 1)',
        ],
        borderWidth: 2,
        hoverBackgroundColor: [
          'rgba(255, 193, 7, 0.9)',
          'rgba(40, 167, 69, 0.9)',
          'rgba(220, 53, 69, 0.9)',
        ],
      },
    ],
  };

  // Prepare trend data (last 7 days simulation)
  const trendData = {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    datasets: [
      {
        label: 'Pending',
        data: [2, 3, 1, 4, 2, 1, 2],
        borderColor: 'rgba(255, 193, 7, 1)',
        backgroundColor: 'rgba(255, 193, 7, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Approved',
        data: [1, 2, 3, 2, 4, 2, 3],
        borderColor: 'rgba(40, 167, 69, 1)',
        backgroundColor: 'rgba(40, 167, 69, 0.1)',
        tension: 0.4,
        fill: true,
      },
      {
        label: 'Rejected',
        data: [0, 1, 0, 1, 0, 1, 0],
        borderColor: 'rgba(220, 53, 69, 1)',
        backgroundColor: 'rgba(220, 53, 69, 0.1)',
        tension: 0.4,
        fill: true,
      },
    ],
  };

  // Prepare category distribution data using real data
  const categoryData = {
    labels: categoryInfo.labels,
    datasets: [
      {
        label: 'Ideas by Category',
        data: categoryInfo.data,
        backgroundColor: [
          'rgba(102, 126, 234, 0.8)', // Ed-Tech
          'rgba(40, 167, 69, 0.8)',   // Agri-Tech
          'rgba(255, 193, 7, 0.8)',   // Food-Tech
          'rgba(220, 53, 69, 0.8)',   // AI/ML
          'rgba(118, 75, 162, 0.8)',  // Fin-Tech
          'rgba(23, 162, 184, 0.8)',  // Health-Tech
          'rgba(108, 117, 125, 0.8)', // Other
        ],
        borderColor: [
          'rgba(102, 126, 234, 1)',
          'rgba(40, 167, 69, 1)',
          'rgba(255, 193, 7, 1)',
          'rgba(220, 53, 69, 1)',
          'rgba(118, 75, 162, 1)',
          'rgba(23, 162, 184, 1)',
          'rgba(108, 117, 125, 1)',
        ],
        borderWidth: 2,
      },
    ],
  };

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '600',
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(102, 126, 234, 0.3)',
        borderWidth: 1,
        cornerRadius: 8,
        displayColors: true,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          stepSize: 1,
        },
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
    },
  };

  const pieOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'bottom',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '600',
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(102, 126, 234, 0.3)',
        borderWidth: 1,
        cornerRadius: 8,
        callbacks: {
          label: function(context) {
            const total = context.dataset.data.reduce((a, b) => a + b, 0);
            const percentage = ((context.parsed / total) * 100).toFixed(1);
            return `${context.label}: ${context.parsed} (${percentage}%)`;
          },
        },
      },
    },
  };

  const lineOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          usePointStyle: true,
          padding: 20,
          font: {
            size: 12,
            weight: '600',
          },
        },
      },
      tooltip: {
        backgroundColor: 'rgba(0, 0, 0, 0.8)',
        titleColor: '#fff',
        bodyColor: '#fff',
        borderColor: 'rgba(102, 126, 234, 0.3)',
        borderWidth: 1,
        cornerRadius: 8,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
        ticks: {
          stepSize: 1,
        },
      },
      x: {
        grid: {
          color: 'rgba(0, 0, 0, 0.1)',
        },
      },
    },
  };

  return (
    <div className="charts-container">
      <div className="charts-grid">
        {/* Status Distribution Pie Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>📊 Status Distribution</h3>
            <p>Current idea submission status breakdown</p>
          </div>
          <div className="chart-content">
            <Pie data={statusData} options={pieOptions} />
          </div>
        </div>

        {/* Weekly Trend Line Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>📈 Weekly Trends</h3>
            <p>Submission trends over the last 7 days</p>
          </div>
          <div className="chart-content">
            <Line data={trendData} options={lineOptions} />
          </div>
        </div>

        {/* Category Distribution Bar Chart */}
        <div className="chart-card">
          <div className="chart-header">
            <h3>🏷️ Category Analysis</h3>
            <p>Real-time distribution of submitted ideas by category</p>
          </div>
          <div className="chart-content">
            {categoryInfo.data.some(count => count > 0) ? (
              <Bar data={categoryData} options={chartOptions} />
            ) : (
              <div className="chart-loading">
                📊 No category data available yet. Submit some ideas to see the analysis!
              </div>
            )}
          </div>
        </div>

        {/* Quick Stats Cards */}
        <div className="chart-card stats-summary">
          <div className="chart-header">
            <h3>📋 Quick Insights</h3>
            <p>Key metrics at a glance</p>
          </div>
          <div className="stats-grid">
            <div className="insight-item">
              <div className="insight-icon">⚡</div>
              <div className="insight-content">
                <div className="insight-value">
                  {((stats?.ideas?.Approved || 0) / Math.max((stats?.ideas?.Pending || 0) + (stats?.ideas?.Approved || 0) + (stats?.ideas?.Rejected || 0), 1) * 100).toFixed(1)}%
                </div>
                <div className="insight-label">Approval Rate</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon">📝</div>
              <div className="insight-content">
                <div className="insight-value">
                  {(stats?.ideas?.Pending || 0) + (stats?.ideas?.Approved || 0) + (stats?.ideas?.Rejected || 0)}
                </div>
                <div className="insight-label">Total Submissions</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon">⏱️</div>
              <div className="insight-content">
                <div className="insight-value">
                  {stats?.ideas?.Pending || 0}
                </div>
                <div className="insight-label">Awaiting Review</div>
              </div>
            </div>
            <div className="insight-item">
              <div className="insight-icon">🎯</div>
              <div className="insight-content">
                <div className="insight-value">
                  {ideas.length > 0 ? Math.round(ideas.reduce((acc, idea) => acc + (idea.description?.length || 0), 0) / ideas.length) : 0}
                </div>
                <div className="insight-label">Avg Description Length</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardCharts;
