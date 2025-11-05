import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Package, 
  AlertTriangle,
  TrendingUp,
  TrendingDown,
  Minus,
  Filter
} from 'lucide-react';
import './Inventory.css';

const Inventory = ({ isDarkMode }) => {
  const [inventory, setInventory] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterCategory, setFilterCategory] = useState('all');
  const [filterStock, setFilterStock] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    category: '',
    description: '',
    currentStock: 0,
    minStock: 0,
    maxStock: 100,
    unitPrice: 0,
    supplier: '',
    lastRestocked: new Date().toISOString().split('T')[0],
    notes: ''
  });

  const categories = [
    'Güller', 'Laleler', 'Orkide', 'Karanfil', 'Papatya', 
    'Sümbül', 'Zambak', 'Gülhatmi', 'Diğer'
  ];

  // Sample data
  useEffect(() => {
    const sampleInventory = [
      {
        id: 1,
        name: 'Kırmızı Gül',
        category: 'Güller',
        description: 'Taze kırmızı güller, 12\'li demet',
        currentStock: 5,
        minStock: 10,
        maxStock: 50,
        unitPrice: 8.50,
        supplier: 'Gül Bahçesi Ltd.',
        lastRestocked: '2024-01-10',
        notes: 'Özel günlerde talep artıyor'
      },
      {
        id: 2,
        name: 'Beyaz Orkide',
        category: 'Orkide',
        description: 'Narin beyaz orkide, saksıda',
        currentStock: 3,
        minStock: 8,
        maxStock: 20,
        unitPrice: 45.00,
        supplier: 'Orkide Dünyası',
        lastRestocked: '2024-01-08',
        notes: 'Hassas bakım gerektirir'
      },
      {
        id: 3,
        name: 'Sarı Lale',
        category: 'Laleler',
        description: 'Parlak sarı laleler, 10\'lu demet',
        currentStock: 25,
        minStock: 15,
        maxStock: 60,
        unitPrice: 4.20,
        supplier: 'Lale Çiftliği',
        lastRestocked: '2024-01-12',
        notes: 'Bahar aylarında popüler'
      },
      {
        id: 4,
        name: 'Pembe Karanfil',
        category: 'Karanfil',
        description: 'Pembe karanfiller, 20\'li demet',
        currentStock: 18,
        minStock: 20,
        maxStock: 80,
        unitPrice: 3.50,
        supplier: 'Karanfil Bahçesi',
        lastRestocked: '2024-01-05',
        notes: 'Uzun ömürlü çiçek'
      },
      {
        id: 5,
        name: 'Beyaz Papatya',
        category: 'Papatya',
        description: 'Temiz beyaz papatyalar, 15\'li demet',
        currentStock: 12,
        minStock: 10,
        maxStock: 40,
        unitPrice: 2.80,
        supplier: 'Papatya Tarlası',
        lastRestocked: '2024-01-14',
        notes: 'Basit ve şık'
      }
    ];
    setInventory(sampleInventory);
  }, []);

  const filteredInventory = inventory.filter(item => {
    const matchesSearch = item.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         item.supplier.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = filterCategory === 'all' || item.category === filterCategory;
    
    let matchesStock = true;
    if (filterStock === 'low') {
      matchesStock = item.currentStock <= item.minStock;
    } else if (filterStock === 'out') {
      matchesStock = item.currentStock === 0;
    } else if (filterStock === 'normal') {
      matchesStock = item.currentStock > item.minStock;
    }
    
    return matchesSearch && matchesCategory && matchesStock;
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsLoading(true);

    setTimeout(() => {
      if (editingItem) {
        // Update existing item
        setInventory(prev => prev.map(item => 
          item.id === editingItem.id ? { ...formData, id: editingItem.id } : item
        ));
      } else {
        // Add new item
        const newItem = {
          ...formData,
          id: Date.now()
        };
        setInventory(prev => [newItem, ...prev]);
      }

      setIsLoading(false);
      setIsModalOpen(false);
      setEditingItem(null);
      resetForm();
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      category: '',
      description: '',
      currentStock: 0,
      minStock: 0,
      maxStock: 100,
      unitPrice: 0,
      supplier: '',
      lastRestocked: new Date().toISOString().split('T')[0],
      notes: ''
    });
  };

  const handleEdit = (item) => {
    setEditingItem(item);
    setFormData(item);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bu ürünü silmek istediğinizden emin misiniz?')) {
      setInventory(prev => prev.filter(item => item.id !== id));
    }
  };

  const handleStockUpdate = (id, newStock) => {
    setInventory(prev => prev.map(item => 
      item.id === id ? { ...item, currentStock: Math.max(0, newStock) } : item
    ));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingItem(null);
    resetForm();
  };

  const getStockStatus = (item) => {
    if (item.currentStock === 0) {
      return { text: 'Stokta Yok', class: 'stock-out', icon: Minus };
    } else if (item.currentStock <= item.minStock) {
      return { text: 'Düşük Stok', class: 'stock-low', icon: AlertTriangle };
    } else if (item.currentStock >= item.maxStock * 0.9) {
      return { text: 'Yüksek Stok', class: 'stock-high', icon: TrendingUp };
    } else {
      return { text: 'Normal', class: 'stock-normal', icon: Package };
    }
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

  const totalValue = filteredInventory.reduce((sum, item) => sum + (item.currentStock * item.unitPrice), 0);
  const lowStockItems = filteredInventory.filter(item => item.currentStock <= item.minStock).length;
  const outOfStockItems = filteredInventory.filter(item => item.currentStock === 0).length;

  return (
    <div className={`inventory ${isDarkMode ? 'dark' : ''}`}>
      <div className="inventory-header">
        <div className="header-content">
          <h1>Mal Durumu</h1>
          <p>Stok takibi ve ürün yönetimi</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={20} />
          Yeni Ürün
        </button>
      </div>

      {/* Stats */}
      <div className="inventory-stats">
        <div className="stat-card">
          <div className="stat-icon total-value">
            <Package size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(totalValue)}</div>
            <div className="stat-label">Toplam Stok Değeri</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon total-items">
            <Package size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{filteredInventory.length}</div>
            <div className="stat-label">Toplam Ürün</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon low-stock">
            <AlertTriangle size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{lowStockItems}</div>
            <div className="stat-label">Düşük Stok</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon out-stock">
            <TrendingDown size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{outOfStockItems}</div>
            <div className="stat-label">Stokta Yok</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Ürün, kategori veya tedarikçi ile ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <Filter size={20} />
          <select
            value={filterCategory}
            onChange={(e) => setFilterCategory(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tüm Kategoriler</option>
            {categories.map(category => (
              <option key={category} value={category}>{category}</option>
            ))}
          </select>
        </div>
        <div className="filter-group">
          <select
            value={filterStock}
            onChange={(e) => setFilterStock(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tüm Stok Durumları</option>
            <option value="normal">Normal Stok</option>
            <option value="low">Düşük Stok</option>
            <option value="out">Stokta Yok</option>
          </select>
        </div>
      </div>

      {/* Inventory Table */}
      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Ürün</th>
                <th>Kategori</th>
                <th>Mevcut Stok</th>
                <th>Min/Max</th>
                <th>Birim Fiyat</th>
                <th>Toplam Değer</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {filteredInventory.map((item) => {
                const stockStatus = getStockStatus(item);
                const StatusIcon = stockStatus.icon;
                
                return (
                  <tr key={item.id}>
                    <td>
                      <div className="product-info">
                        <div className="product-name">{item.name}</div>
                        <div className="product-description">{item.description}</div>
                        <div className="product-supplier">{item.supplier}</div>
                      </div>
                    </td>
                    <td>
                      <span className="category-badge">{item.category}</span>
                    </td>
                    <td>
                      <div className="stock-controls">
                        <button
                          className="stock-btn"
                          onClick={() => handleStockUpdate(item.id, item.currentStock - 1)}
                          disabled={item.currentStock <= 0}
                        >
                          -
                        </button>
                        <span className="stock-amount">{item.currentStock}</span>
                        <button
                          className="stock-btn"
                          onClick={() => handleStockUpdate(item.id, item.currentStock + 1)}
                        >
                          +
                        </button>
                      </div>
                    </td>
                    <td>
                      <div className="stock-limits">
                        <span className="min-stock">{item.minStock}</span>
                        <span className="separator">/</span>
                        <span className="max-stock">{item.maxStock}</span>
                      </div>
                    </td>
                    <td>{formatCurrency(item.unitPrice)}</td>
                    <td className="total-value">{formatCurrency(item.currentStock * item.unitPrice)}</td>
                    <td>
                      <div className={`stock-status ${stockStatus.class}`}>
                        <StatusIcon size={16} />
                        <span>{stockStatus.text}</span>
                      </div>
                    </td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon"
                          onClick={() => handleEdit(item)}
                          title="Düzenle"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="btn-icon danger"
                          onClick={() => handleDelete(item.id)}
                          title="Sil"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingItem ? 'Ürünü Düzenle' : 'Yeni Ürün Ekle'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Ürün Adı *</label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Kategori *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="">Kategori seçin</option>
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Tedarikçi</label>
                  <input
                    type="text"
                    name="supplier"
                    value={formData.supplier}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Açıklama</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="form-input"
                  rows="3"
                  placeholder="Ürün açıklaması..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Mevcut Stok *</label>
                  <input
                    type="number"
                    name="currentStock"
                    value={formData.currentStock}
                    onChange={handleInputChange}
                    className="form-input"
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Minimum Stok *</label>
                  <input
                    type="number"
                    name="minStock"
                    value={formData.minStock}
                    onChange={handleInputChange}
                    className="form-input"
                    min="0"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Maksimum Stok *</label>
                  <input
                    type="number"
                    name="maxStock"
                    value={formData.maxStock}
                    onChange={handleInputChange}
                    className="form-input"
                    min="0"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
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
                  <label className="form-label">Son Tedarik Tarihi</label>
                  <input
                    type="date"
                    name="lastRestocked"
                    value={formData.lastRestocked}
                    onChange={handleInputChange}
                    className="form-input"
                  />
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
                  {isLoading ? 'Kaydediliyor...' : (editingItem ? 'Güncelle' : 'Kaydet')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Inventory;



