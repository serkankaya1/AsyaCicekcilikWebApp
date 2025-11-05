import React, { useState, useEffect } from 'react';
import { 
  ShoppingCart, 
  Package, 
  Users, 
  TrendingUp, 
  Calendar,
  DollarSign,
  Flower,
  AlertCircle
} from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import './Dashboard.css';

const Dashboard = ({ isDarkMode }) => {
  const [stats, setStats] = useState({
    totalSales: 0,
    totalProducts: 0,
    totalCustomers: 0,
    monthlyRevenue: 0
  });

  const [recentSales, setRecentSales] = useState([]);
  const [lowStockItems, setLowStockItems] = useState([]);
  const [upcomingTodos, setUpcomingTodos] = useState([]);

  // Sample data for charts
  const salesData = [
    { name: 'Ocak', sales: 12000 },
    { name: 'Şubat', sales: 15000 },
    { name: 'Mart', sales: 18000 },
    { name: 'Nisan', sales: 22000 },
    { name: 'Mayıs', sales: 25000 },
    { name: 'Haziran', sales: 28000 }
  ];

  const categoryData = [
    { name: 'Güller', value: 35, color: '#ef4444' },
    { name: 'Laleler', value: 25, color: '#f97316' },
    { name: 'Orkide', value: 20, color: '#10b981' },
    { name: 'Karanfil', value: 15, color: '#3b82f6' },
    { name: 'Diğer', value: 5, color: '#8b5cf6' }
  ];

  useEffect(() => {
    // Simulate loading data
    setStats({
      totalSales: 156,
      totalProducts: 89,
      totalCustomers: 234,
      monthlyRevenue: 28500
    });

    setRecentSales([
      { id: 1, customer: 'Ayşe Yılmaz', product: 'Kırmızı Gül Buketi', amount: 150, date: '2024-01-15' },
      { id: 2, customer: 'Mehmet Kaya', product: 'Orkide', amount: 200, date: '2024-01-15' },
      { id: 3, customer: 'Fatma Demir', product: 'Lale Buketi', amount: 120, date: '2024-01-14' },
      { id: 4, customer: 'Ali Özkan', product: 'Karanfil', amount: 80, date: '2024-01-14' }
    ]);

    setLowStockItems([
      { id: 1, name: 'Kırmızı Gül', stock: 5, minStock: 10 },
      { id: 2, name: 'Beyaz Orkide', stock: 3, minStock: 8 },
      { id: 3, name: 'Sarı Lale', stock: 7, minStock: 15 }
    ]);

    setUpcomingTodos([
      { id: 1, task: 'Düğün çiçekleri hazırla', dueDate: '2024-01-20', priority: 'high' },
      { id: 2, task: 'Stok sayımı yap', dueDate: '2024-01-25', priority: 'medium' },
      { id: 3, task: 'Yeni katalog hazırla', dueDate: '2024-01-30', priority: 'low' }
    ]);
  }, []);

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  return (
    <div className={`dashboard ${isDarkMode ? 'dark' : ''}`}>
      <div className="dashboard-header">
        <h1>Ana Sayfa</h1>
        <p>Asya Çiçekçilik yönetim paneline hoş geldiniz</p>
      </div>

      {/* Stats Cards */}
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon sales">
            <ShoppingCart size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalSales}</div>
            <div className="stat-label">Toplam Satış</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon products">
            <Package size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalProducts}</div>
            <div className="stat-label">Ürün Sayısı</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon customers">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{stats.totalCustomers}</div>
            <div className="stat-label">Müşteri Sayısı</div>
          </div>
        </div>

        <div className="stat-card">
          <div className="stat-icon revenue">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(stats.monthlyRevenue)}</div>
            <div className="stat-label">Aylık Gelir</div>
          </div>
        </div>
      </div>

      {/* Charts Row */}
      <div className="charts-row">
        <div className="chart-card">
          <h3>Satış Trendi</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={salesData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip formatter={(value) => formatCurrency(value)} />
                <Bar dataKey="sales" fill="#3b82f6" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="chart-card">
          <h3>Kategori Dağılımı</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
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
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      {/* Bottom Row */}
      <div className="bottom-row">
        {/* Recent Sales */}
        <div className="card">
          <h3>Son Satışlar</h3>
          <div className="recent-sales">
            {recentSales.map((sale) => (
              <div key={sale.id} className="sale-item">
                <div className="sale-info">
                  <div className="sale-customer">{sale.customer}</div>
                  <div className="sale-product">{sale.product}</div>
                  <div className="sale-date">{formatDate(sale.date)}</div>
                </div>
                <div className="sale-amount">{formatCurrency(sale.amount)}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Low Stock Alert */}
        <div className="card">
          <h3>
            <AlertCircle size={20} className="alert-icon" />
            Düşük Stok Uyarıları
          </h3>
          <div className="low-stock-list">
            {lowStockItems.map((item) => (
              <div key={item.id} className="stock-item">
                <div className="stock-info">
                  <div className="stock-name">{item.name}</div>
                  <div className="stock-level">
                    <span className="current-stock">{item.stock}</span>
                    <span className="separator">/</span>
                    <span className="min-stock">{item.minStock}</span>
                  </div>
                </div>
                <div className={`stock-status ${item.stock < item.minStock ? 'critical' : 'warning'}`}>
                  {item.stock < item.minStock ? 'Kritik' : 'Düşük'}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Todos */}
        <div className="card">
          <h3>
            <Calendar size={20} className="calendar-icon" />
            Yaklaşan Görevler
          </h3>
          <div className="todos-list">
            {upcomingTodos.map((todo) => (
              <div key={todo.id} className={`todo-item ${todo.priority}`}>
                <div className="todo-content">
                  <div className="todo-task">{todo.task}</div>
                  <div className="todo-date">{formatDate(todo.dueDate)}</div>
                </div>
                <div className={`todo-priority ${todo.priority}`}>
                  {todo.priority === 'high' ? 'Yüksek' : 
                   todo.priority === 'medium' ? 'Orta' : 'Düşük'}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;



