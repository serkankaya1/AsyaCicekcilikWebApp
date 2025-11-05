import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Eye, 
  Filter,
  Calendar,
  User,
  Package,
  DollarSign
} from 'lucide-react';
import './Sales.css';

const Sales = ({ isDarkMode }) => {
  const [sales, setSales] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingSale, setEditingSale] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    productName: '',
    quantity: 1,
    unitPrice: 0,
    totalPrice: 0,
    saleDate: new Date().toISOString().split('T')[0],
    status: 'completed',
    notes: ''
  });

  // Sample data
  useEffect(() => {
    const sampleSales = [
      {
        id: 1,
        customerName: 'Ayşe Yılmaz',
        customerPhone: '0532 123 45 67',
        productName: 'Kırmızı Gül Buketi',
        quantity: 2,
        unitPrice: 75,
        totalPrice: 150,
        saleDate: '2024-01-15',
        status: 'completed',
        notes: 'Özel gün için hazırlandı'
      },
      {
        id: 2,
        customerName: 'Mehmet Kaya',
        customerPhone: '0533 987 65 43',
        productName: 'Orkide',
        quantity: 1,
        unitPrice: 200,
        totalPrice: 200,
        saleDate: '2024-01-15',
        status: 'completed',
        notes: ''
      },
      {
        id: 3,
        customerName: 'Fatma Demir',
        customerPhone: '0534 555 44 33',
        productName: 'Lale Buketi',
        quantity: 3,
        unitPrice: 40,
        totalPrice: 120,
        saleDate: '2024-01-14',
        status: 'pending',
        notes: 'Teslim tarihi: 20 Ocak'
      },
      {
        id: 4,
        customerName: 'Ali Özkan',
        customerPhone: '0535 777 88 99',
        productName: 'Karanfil',
        quantity: 5,
        unitPrice: 16,
        totalPrice: 80,
        saleDate: '2024-01-14',
        status: 'completed',
        notes: ''
      }
    ];
    setSales(sampleSales);
  }, []);

  const filteredSales = sales.filter(sale => {
    const matchesSearch = sale.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sale.productName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         sale.customerPhone.includes(searchTerm);
    const matchesFilter = filterStatus === 'all' || sale.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));

    // Calculate total price when quantity or unit price changes
    if (name === 'quantity' || name === 'unitPrice') {
      const quantity = name === 'quantity' ? parseInt(value) || 0 : formData.quantity;
      const unitPrice = name === 'unitPrice' ? parseFloat(value) || 0 : formData.unitPrice;
      setFormData(prev => ({
        ...prev,
        totalPrice: quantity * unitPrice
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (editingSale) {
        // Update existing sale
        setSales(prev => prev.map(sale => 
          sale.id === editingSale.id ? { ...formData, id: editingSale.id } : sale
        ));
      } else {
        // Add new sale
        const newSale = {
          ...formData,
          id: Date.now(),
          totalPrice: formData.quantity * formData.unitPrice
        };
        setSales(prev => [newSale, ...prev]);
      }

      setIsLoading(false);
      setIsModalOpen(false);
      setEditingSale(null);
      resetForm();
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      customerName: '',
      customerPhone: '',
      productName: '',
      quantity: 1,
      unitPrice: 0,
      totalPrice: 0,
      saleDate: new Date().toISOString().split('T')[0],
      status: 'completed',
      notes: ''
    });
  };

  const handleEdit = (sale) => {
    setEditingSale(sale);
    setFormData(sale);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bu satışı silmek istediğinizden emin misiniz?')) {
      setSales(prev => prev.filter(sale => sale.id !== id));
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingSale(null);
    resetForm();
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      completed: { text: 'Tamamlandı', class: 'status-completed' },
      pending: { text: 'Beklemede', class: 'status-pending' },
      cancelled: { text: 'İptal', class: 'status-cancelled' }
    };
    
    const config = statusConfig[status] || statusConfig.completed;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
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

  const totalRevenue = filteredSales.reduce((sum, sale) => sum + sale.totalPrice, 0);

  return (
    <div className={`sales ${isDarkMode ? 'dark' : ''}`}>
      <div className="sales-header">
        <div className="header-content">
          <h1>Satış Yönetimi</h1>
          <p>Satışları görüntüleyin, düzenleyin ve yeni satış ekleyin</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={20} />
          Yeni Satış
        </button>
      </div>

      {/* Stats */}
      <div className="sales-stats">
        <div className="stat-card">
          <div className="stat-icon">
            <DollarSign size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(totalRevenue)}</div>
            <div className="stat-label">Toplam Gelir</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <Package size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{filteredSales.length}</div>
            <div className="stat-label">Toplam Satış</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon">
            <User size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">
              {new Set(filteredSales.map(sale => sale.customerName)).size}
            </div>
            <div className="stat-label">Benzersiz Müşteri</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Müşteri, ürün veya telefon ile ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <Filter size={20} />
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="completed">Tamamlandı</option>
            <option value="pending">Beklemede</option>
            <option value="cancelled">İptal</option>
          </select>
        </div>
      </div>

      {/* Sales Table */}
      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Müşteri</th>
                <th>Ürün</th>
                <th>Miktar</th>
                <th>Birim Fiyat</th>
                <th>Toplam</th>
                <th>Tarih</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {filteredSales.map((sale) => (
                <tr key={sale.id}>
                  <td>
                    <div className="customer-info">
                      <div className="customer-name">{sale.customerName}</div>
                      <div className="customer-phone">{sale.customerPhone}</div>
                    </div>
                  </td>
                  <td>
                    <div className="product-name">{sale.productName}</div>
                    {sale.notes && (
                      <div className="sale-notes">{sale.notes}</div>
                    )}
                  </td>
                  <td>{sale.quantity}</td>
                  <td>{formatCurrency(sale.unitPrice)}</td>
                  <td className="total-price">{formatCurrency(sale.totalPrice)}</td>
                  <td>{formatDate(sale.saleDate)}</td>
                  <td>{getStatusBadge(sale.status)}</td>
                  <td>
                    <div className="action-buttons">
                      <button
                        className="btn-icon"
                        onClick={() => handleEdit(sale)}
                        title="Düzenle"
                      >
                        <Edit size={16} />
                      </button>
                      <button
                        className="btn-icon danger"
                        onClick={() => handleDelete(sale.id)}
                        title="Sil"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingSale ? 'Satışı Düzenle' : 'Yeni Satış Ekle'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Müşteri Adı *</label>
                  <input
                    type="text"
                    name="customerName"
                    value={formData.customerName}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Telefon *</label>
                  <input
                    type="tel"
                    name="customerPhone"
                    value={formData.customerPhone}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Ürün Adı *</label>
                <input
                  type="text"
                  name="productName"
                  value={formData.productName}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Miktar *</label>
                  <input
                    type="number"
                    name="quantity"
                    value={formData.quantity}
                    onChange={handleInputChange}
                    className="form-input"
                    min="1"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Birim Fiyat (₺) *</label>
                  <input
                    type="number"
                    name="unitPrice"
                    value={formData.unitPrice}
                    onChange={handleInputChange}
                    className="form-input"
                    min="0"
                    step="0.01"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Toplam Fiyat</label>
                  <input
                    type="text"
                    value={formatCurrency(formData.totalPrice)}
                    className="form-input"
                    readOnly
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Satış Tarihi *</label>
                  <input
                    type="date"
                    name="saleDate"
                    value={formData.saleDate}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Durum *</label>
                  <select
                    name="status"
                    value={formData.status}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="completed">Tamamlandı</option>
                    <option value="pending">Beklemede</option>
                    <option value="cancelled">İptal</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Notlar</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="form-input"
                  rows="3"
                  placeholder="Ek notlar..."
                />
              </div>

              <div className="modal-actions">
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={handleCloseModal}
                >
                  İptal
                </button>
                <button
                  type="submit"
                  className="btn btn-primary"
                  disabled={isLoading}
                >
                  {isLoading ? 'Kaydediliyor...' : (editingSale ? 'Güncelle' : 'Kaydet')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sales;



