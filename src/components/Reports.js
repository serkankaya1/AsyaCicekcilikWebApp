import React, { useState, useEffect } from 'react';
import { 
  Calendar, 
  Download, 
  Filter,
  TrendingUp,
  TrendingDown,
  DollarSign,
  ShoppingCart,
  Package,
  Users,
  BarChart3,
  PieChart,
  LineChart
} from 'lucide-react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer, 
  PieChart as RechartsPieChart, 
  Pie, 
  Cell,
  LineChart as RechartsLineChart,
  Line,
  Area,
  AreaChart
} from 'recharts';
import './Reports.css';

const Reports = ({ isDarkMode }) => {
  const [selectedPeriod, setSelectedPeriod] = useState('month');
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [isLoading, setIsLoading] = useState(false);

  // Sample data for different periods
  const generateSampleData = (period) => {
    const data = [];
    const now = new Date();
    
    if (period === 'day') {
      // Last 7 days
      for (let i = 6; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - i);
        data.push({
          date: date.toISOString().split('T')[0],
          sales: Math.floor(Math.random() * 5000) + 1000,
          orders: Math.floor(Math.random() * 20) + 5,
          customers: Math.floor(Math.random() * 10) + 2
        });
      }
    } else if (period === 'week') {
      // Last 12 weeks
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now);
        date.setDate(date.getDate() - (i * 7));
        data.push({
          week: `Hafta ${12 - i}`,
          sales: Math.floor(Math.random() * 20000) + 5000,
          orders: Math.floor(Math.random() * 100) + 20,
          customers: Math.floor(Math.random() * 50) + 10
        });
      }
    } else if (period === 'month') {
      // Last 12 months
      for (let i = 11; i >= 0; i--) {
        const date = new Date(now);
        date.setMonth(date.getMonth() - i);
        data.push({
          month: date.toLocaleDateString('tr-TR', { month: 'short' }),
          sales: Math.floor(Math.random() * 50000) + 10000,
          orders: Math.floor(Math.random() * 200) + 50,
          customers: Math.floor(Math.random() * 100) + 20
        });
      }
    } else if (period === 'year') {
      // Last 5 years
      for (let i = 4; i >= 0; i--) {
        const year = now.getFullYear() - i;
        data.push({
          year: year.toString(),
          sales: Math.floor(Math.random() * 200000) + 50000,
          orders: Math.floor(Math.random() * 1000) + 200,
          customers: Math.floor(Math.random() * 500) + 100
        });
      }
    }
    
    return data;
  };

  const [chartData, setChartData] = useState(generateSampleData('month'));

  // Category data for pie chart
  const categoryData = [
    { name: 'Güller', value: 35, color: '#ef4444' },
    { name: 'Laleler', value: 25, color: '#f97316' },
    { name: 'Orkide', value: 20, color: '#10b981' },
    { name: 'Karanfil', value: 15, color: '#3b82f6' },
    { name: 'Diğer', value: 5, color: '#8b5cf6' }
  ];

  // Top products data
  const topProducts = [
    { name: 'Kırmızı Gül Buketi', sales: 45, revenue: 6750 },
    { name: 'Beyaz Orkide', sales: 32, revenue: 14400 },
    { name: 'Sarı Lale Demeti', sales: 28, revenue: 1176 },
    { name: 'Pembe Karanfil', sales: 25, revenue: 875 },
    { name: 'Beyaz Papatya', sales: 22, revenue: 616 }
  ];

  // Customer segments
  const customerSegments = [
    { segment: 'VIP Müşteriler', count: 15, percentage: 6.4, revenue: 45000 },
    { segment: 'Sadık Müşteriler', count: 45, percentage: 19.2, revenue: 35000 },
    { segment: 'Yeni Müşteriler', count: 120, percentage: 51.3, revenue: 25000 },
    { segment: 'Potansiyel Müşteriler', count: 54, percentage: 23.1, revenue: 15000 }
  ];

  useEffect(() => {
    setChartData(generateSampleData(selectedPeriod));
  }, [selectedPeriod]);

  const handlePeriodChange = (period) => {
    setSelectedPeriod(period);
    setIsLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      setChartData(generateSampleData(period));
      setIsLoading(false);
    }, 1000);
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  const getTotalRevenue = () => {
    return chartData.reduce((sum, item) => sum + item.sales, 0);
  };

  const getTotalOrders = () => {
    return chartData.reduce((sum, item) => sum + item.orders, 0);
  };

  const getTotalCustomers = () => {
    return chartData.reduce((sum, item) => sum + item.customers, 0);
  };

  const getAverageOrderValue = () => {
    const totalRevenue = getTotalRevenue();
    const totalOrders = getTotalOrders();
    return totalOrders > 0 ? totalRevenue / totalOrders : 0;
  };

  const getGrowthRate = () => {
    if (chartData.length < 2) return 0;
    const current = chartData[chartData.length - 1].sales;
    const previous = chartData[chartData.length - 2].sales;
    return previous > 0 ? ((current - previous) / previous) * 100 : 0;
  };

  const exportReport = () => {
    // Simulate export functionality
    const data = {
      period: selectedPeriod,
      date: selectedDate,
      totalRevenue: getTotalRevenue(),
      totalOrders: getTotalOrders(),
      totalCustomers: getTotalCustomers(),
      averageOrderValue: getAverageOrderValue(),
      growthRate: getGrowthRate()
    };
    
    const dataStr = JSON.stringify(data, null, 2);
    const dataBlob = new Blob([dataStr], { type: 'application/json' });
    const url = URL.createObjectURL(dataBlob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rapor_${selectedPeriod}_${selectedDate}.json`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className={`reports ${isDarkMode ? 'dark' : ''}`}>
      <div className="reports-header">
        <div className="header-content">
          <h1>Raporlar</h1>
          <p>İşletme performansınızı analiz edin ve raporları görüntüleyin</p>
        </div>
        <div className="header-actions">
          <button className="btn btn-secondary" onClick={exportReport}>
            <Download size={20} />
            Raporu İndir
          </button>
        </div>
      </div>

      {/* Period Selector */}
      <div className="period-selector">
        <div className="period-tabs">
          <button
            className={`period-tab ${selectedPeriod === 'day' ? 'active' : ''}`}
            onClick={() => handlePeriodChange('day')}
          >
            <Calendar size={16} />
            Günlük
          </button>
          <button
            className={`period-tab ${selectedPeriod === 'week' ? 'active' : ''}`}
            onClick={() => handlePeriodChange('week')}
          >
            <Calendar size={16} />
            Haftalık
          </button>
          <button
            className={`period-tab ${selectedPeriod === 'month' ? 'active' : ''}`}
            onClick={() => handlePeriodChange('month')}
          >
            <Calendar size={16} />
            Aylık
          </button>
          <button
            className={`period-tab ${selectedPeriod === 'year' ? 'active' : ''}`}
            onClick={() => handlePeriodChange('year')}
          >
            <Calendar size={16} />
            Yıllık
          </button>
        </div>
        <div className="date-selector">
          <input
            type="date"
            value={selectedDate}
            onChange={(e) => setSelectedDate(e.target.value)}
            className="date-input"
          />
        </div>
      </div>

      {/* Key Metrics */}
      <div className="metrics-grid">
        <div className="metric-card">
          <div className="metric-icon revenue">
            <DollarSign size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{formatCurrency(getTotalRevenue())}</div>
            <div className="metric-label">Toplam Gelir</div>
            <div className={`metric-change ${getGrowthRate() >= 0 ? 'positive' : 'negative'}`}>
              {getGrowthRate() >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              %{Math.abs(getGrowthRate()).toFixed(1)}
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon orders">
            <ShoppingCart size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{getTotalOrders()}</div>
            <div className="metric-label">Toplam Sipariş</div>
            <div className="metric-subtitle">
              Ortalama: {formatCurrency(getAverageOrderValue())}
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon customers">
            <Users size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{getTotalCustomers()}</div>
            <div className="metric-label">Yeni Müşteri</div>
            <div className="metric-subtitle">
              Toplam: {customerSegments.reduce((sum, seg) => sum + seg.count, 0)}
            </div>
          </div>
        </div>

        <div className="metric-card">
          <div className="metric-icon products">
            <Package size={24} />
          </div>
          <div className="metric-content">
            <div className="metric-value">{topProducts.length}</div>
            <div className="metric-label">Aktif Ürün</div>
            <div className="metric-subtitle">
              En çok: {topProducts[0]?.name}
            </div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-card">
          <div className="chart-header">
            <h3>Satış Trendi</h3>
            <div className="chart-legend">
              <div className="legend-item">
                <div className="legend-color sales"></div>
                <span>Satış</span>
              </div>
            </div>
          </div>
          <div className="chart-container">
            {isLoading ? (
              <div className="loading-spinner">
                <div className="spinner"></div>
              </div>
            ) : (
              <ResponsiveContainer width="100%" height={300}>
                <AreaChart data={chartData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis 
                    dataKey={selectedPeriod === 'day' ? 'date' : selectedPeriod === 'week' ? 'week' : selectedPeriod === 'month' ? 'month' : 'year'} 
                  />
                  <YAxis />
                  <Tooltip 
                    formatter={(value, name) => [
                      name === 'sales' ? formatCurrency(value) : value,
                      name === 'sales' ? 'Satış' : name
                    ]}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="sales" 
                    stroke="#3b82f6" 
                    fill="#3b82f6" 
                    fillOpacity={0.3}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>
        </div>

        <div className="chart-card">
          <div className="chart-header">
            <h3>Kategori Dağılımı</h3>
          </div>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={categoryData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="bottom-row">
        <div className="card">
          <h3>En Çok Satan Ürünler</h3>
          <div className="products-list">
            {topProducts.map((product, index) => (
              <div key={product.name} className="product-item">
                <div className="product-rank">#{index + 1}</div>
                <div className="product-info">
                  <div className="product-name">{product.name}</div>
                  <div className="product-stats">
                    <span>{product.sales} satış</span>
                    <span>•</span>
                    <span>{formatCurrency(product.revenue)}</span>
                  </div>
                </div>
                <div className="product-revenue">{formatCurrency(product.revenue)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Müşteri Segmentleri</h3>
          <div className="segments-list">
            {customerSegments.map((segment, index) => (
              <div key={segment.segment} className="segment-item">
                <div className="segment-info">
                  <div className="segment-name">{segment.segment}</div>
                  <div className="segment-stats">
                    {segment.count} müşteri ({segment.percentage}%)
                  </div>
                </div>
                <div className="segment-revenue">{formatCurrency(segment.revenue)}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="card">
          <h3>Performans Özeti</h3>
          <div className="performance-summary">
            <div className="performance-item">
              <div className="performance-label">Büyüme Oranı</div>
              <div className={`performance-value ${getGrowthRate() >= 0 ? 'positive' : 'negative'}`}>
                %{getGrowthRate().toFixed(1)}
              </div>
            </div>
            <div className="performance-item">
              <div className="performance-label">Ortalama Sipariş Değeri</div>
              <div className="performance-value">{formatCurrency(getAverageOrderValue())}</div>
            </div>
            <div className="performance-item">
              <div className="performance-label">Müşteri Başına Gelir</div>
              <div className="performance-value">
                {formatCurrency(getTotalRevenue() / Math.max(getTotalCustomers(), 1))}
              </div>
            </div>
            <div className="performance-item">
              <div className="performance-label">Dönem</div>
              <div className="performance-value">
                {selectedPeriod === 'day' ? 'Günlük' : 
                 selectedPeriod === 'week' ? 'Haftalık' : 
                 selectedPeriod === 'month' ? 'Aylık' : 'Yıllık'}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Reports;



