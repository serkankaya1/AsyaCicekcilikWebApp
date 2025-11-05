import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Phone, 
  Mail,
  MapPin,
  Calendar,
  ShoppingCart,
  Filter,
  User,
  Users,
  Star
} from 'lucide-react';
import './Customers.css';

const Customers = ({ isDarkMode }) => {
  const [customers, setCustomers] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCustomer, setEditingCustomer] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    postalCode: '',
    birthday: '',
    notes: '',
    status: 'active'
  });

  // Sample data
  useEffect(() => {
    const sampleCustomers = [
      {
        id: 1,
        firstName: 'Ayşe',
        lastName: 'Yılmaz',
        phone: '0532 123 45 67',
        email: 'ayse.yilmaz@email.com',
        address: 'Atatürk Caddesi No: 15',
        city: 'İstanbul',
        postalCode: '34000',
        birthday: '1985-03-15',
        notes: 'Özel günlerde sık sık sipariş verir',
        status: 'active',
        totalOrders: 12,
        totalSpent: 1850,
        lastOrder: '2024-01-15',
        joinDate: '2023-06-10'
      },
      {
        id: 2,
        firstName: 'Mehmet',
        lastName: 'Kaya',
        phone: '0533 987 65 43',
        email: 'mehmet.kaya@email.com',
        address: 'Cumhuriyet Mahallesi 25. Sokak No: 8',
        city: 'Ankara',
        postalCode: '06000',
        birthday: '1978-11-22',
        notes: 'Kurumsal müşteri, düzenli siparişler',
        status: 'active',
        totalOrders: 8,
        totalSpent: 2400,
        lastOrder: '2024-01-14',
        joinDate: '2023-08-15'
      },
      {
        id: 3,
        firstName: 'Fatma',
        lastName: 'Demir',
        phone: '0534 555 44 33',
        email: 'fatma.demir@email.com',
        address: 'Gazi Bulvarı No: 42',
        city: 'İzmir',
        postalCode: '35000',
        birthday: '1992-07-08',
        notes: 'Yeni müşteri, potansiyel VIP',
        status: 'active',
        totalOrders: 3,
        totalSpent: 450,
        lastOrder: '2024-01-12',
        joinDate: '2024-01-01'
      },
      {
        id: 4,
        firstName: 'Ali',
        lastName: 'Özkan',
        phone: '0535 777 88 99',
        email: 'ali.ozkan@email.com',
        address: 'Kemalpaşa Caddesi No: 67',
        city: 'Bursa',
        postalCode: '16000',
        birthday: '1980-12-03',
        notes: 'Uzun süredir müşteri, sadık',
        status: 'inactive',
        totalOrders: 15,
        totalSpent: 3200,
        lastOrder: '2023-12-20',
        joinDate: '2022-03-15'
      }
    ];
    setCustomers(sampleCustomers);
  }, []);

  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.phone.includes(searchTerm) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterStatus === 'all' || customer.status === filterStatus;
    return matchesSearch && matchesFilter;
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
      if (editingCustomer) {
        // Update existing customer
        setCustomers(prev => prev.map(customer => 
          customer.id === editingCustomer.id ? { ...formData, id: editingCustomer.id } : customer
        ));
      } else {
        // Add new customer
        const newCustomer = {
          ...formData,
          id: Date.now(),
          totalOrders: 0,
          totalSpent: 0,
          lastOrder: null,
          joinDate: new Date().toISOString().split('T')[0]
        };
        setCustomers(prev => [newCustomer, ...prev]);
      }

      setIsLoading(false);
      setIsModalOpen(false);
      setEditingCustomer(null);
      resetForm();
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      firstName: '',
      lastName: '',
      phone: '',
      email: '',
      address: '',
      city: '',
      postalCode: '',
      birthday: '',
      notes: '',
      status: 'active'
    });
  };

  const handleEdit = (customer) => {
    setEditingCustomer(customer);
    setFormData(customer);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bu müşteriyi silmek istediğinizden emin misiniz?')) {
      setCustomers(prev => prev.filter(customer => customer.id !== id));
    }
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCustomer(null);
    resetForm();
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      active: { text: 'Aktif', class: 'status-active' },
      inactive: { text: 'Pasif', class: 'status-inactive' },
      vip: { text: 'VIP', class: 'status-vip' }
    };
    
    const config = statusConfig[status] || statusConfig.active;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('tr-TR', {
      style: 'currency',
      currency: 'TRY'
    }).format(amount);
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  const getCustomerTier = (totalSpent) => {
    if (totalSpent >= 5000) return { tier: 'VIP', class: 'tier-vip', icon: Star };
    if (totalSpent >= 2000) return { tier: 'Gold', class: 'tier-gold', icon: Star };
    if (totalSpent >= 1000) return { tier: 'Silver', class: 'tier-silver', icon: Star };
    return { tier: 'Bronze', class: 'tier-bronze', icon: Star };
  };

  const totalCustomers = filteredCustomers.length;
  const activeCustomers = filteredCustomers.filter(c => c.status === 'active').length;
  const totalRevenue = filteredCustomers.reduce((sum, customer) => sum + customer.totalSpent, 0);
  const averageOrderValue = totalRevenue / filteredCustomers.reduce((sum, customer) => sum + customer.totalOrders, 1);

  return (
    <div className={`customers ${isDarkMode ? 'dark' : ''}`}>
      <div className="customers-header">
        <div className="header-content">
          <h1>Müşteri Yönetimi</h1>
          <p>Müşteri bilgilerini yönetin ve takip edin</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={20} />
          Yeni Müşteri
        </button>
      </div>

      {/* Stats */}
      <div className="customers-stats">
        <div className="stat-card">
          <div className="stat-icon total-customers">
            <Users size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{totalCustomers}</div>
            <div className="stat-label">Toplam Müşteri</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon active-customers">
            <User size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{activeCustomers}</div>
            <div className="stat-label">Aktif Müşteri</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon total-revenue">
            <ShoppingCart size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(totalRevenue)}</div>
            <div className="stat-label">Toplam Gelir</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon avg-order">
            <ShoppingCart size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{formatCurrency(averageOrderValue)}</div>
            <div className="stat-label">Ortalama Sipariş</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Ad, soyad, telefon, email veya şehir ile ara..."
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
            <option value="active">Aktif</option>
            <option value="inactive">Pasif</option>
            <option value="vip">VIP</option>
          </select>
        </div>
      </div>

      {/* Customers Table */}
      <div className="card">
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Müşteri</th>
                <th>İletişim</th>
                <th>Adres</th>
                <th>Siparişler</th>
                <th>Toplam Harcama</th>
                <th>Son Sipariş</th>
                <th>Durum</th>
                <th>İşlemler</th>
              </tr>
            </thead>
            <tbody>
              {filteredCustomers.map((customer) => {
                const tier = getCustomerTier(customer.totalSpent);
                const TierIcon = tier.icon;
                
                return (
                  <tr key={customer.id}>
                    <td>
                      <div className="customer-info">
                        <div className="customer-name">
                          {customer.firstName} {customer.lastName}
                        </div>
                        <div className="customer-tier">
                          <TierIcon size={14} className={`tier-icon ${tier.class}`} />
                          <span className={tier.class}>{tier.tier}</span>
                        </div>
                        {customer.birthday && (
                          <div className="customer-birthday">
                            <Calendar size={12} />
                            {new Date(customer.birthday).toLocaleDateString('tr-TR', { 
                              day: 'numeric', 
                              month: 'long' 
                            })}
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="contact-info">
                        <div className="contact-item">
                          <Phone size={14} />
                          <span>{customer.phone}</span>
                        </div>
                        {customer.email && (
                          <div className="contact-item">
                            <Mail size={14} />
                            <span>{customer.email}</span>
                          </div>
                        )}
                      </div>
                    </td>
                    <td>
                      <div className="address-info">
                        <div className="address-line">{customer.address}</div>
                        <div className="address-city">
                          <MapPin size={12} />
                          {customer.city} {customer.postalCode}
                        </div>
                      </div>
                    </td>
                    <td>
                      <div className="order-stats">
                        <div className="order-count">{customer.totalOrders} sipariş</div>
                        <div className="join-date">
                          Üye: {formatDate(customer.joinDate)}
                        </div>
                      </div>
                    </td>
                    <td className="total-spent">{formatCurrency(customer.totalSpent)}</td>
                    <td>{formatDate(customer.lastOrder)}</td>
                    <td>{getStatusBadge(customer.status)}</td>
                    <td>
                      <div className="action-buttons">
                        <button
                          className="btn-icon"
                          onClick={() => handleEdit(customer)}
                          title="Düzenle"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          className="btn-icon danger"
                          onClick={() => handleDelete(customer.id)}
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
              <h3>{editingCustomer ? 'Müşteriyi Düzenle' : 'Yeni Müşteri Ekle'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Ad *</label>
                  <input
                    type="text"
                    name="firstName"
                    value={formData.firstName}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Soyad *</label>
                  <input
                    type="text"
                    name="lastName"
                    value={formData.lastName}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Telefon *</label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Email</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Adres</label>
                <input
                  type="text"
                  name="address"
                  value={formData.address}
                  onChange={handleInputChange}
                  className="form-input"
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Şehir</label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Posta Kodu</label>
                  <input
                    type="text"
                    name="postalCode"
                    value={formData.postalCode}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
                <div className="form-group">
                  <label className="form-label">Doğum Tarihi</label>
                  <input
                    type="date"
                    name="birthday"
                    value={formData.birthday}
                    onChange={handleInputChange}
                    className="form-input"
                  />
                </div>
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
                  <option value="active">Aktif</option>
                  <option value="inactive">Pasif</option>
                  <option value="vip">VIP</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Notlar</label>
                <textarea
                  name="notes"
                  value={formData.notes}
                  onChange={handleInputChange}
                  className="form-input"
                  rows="3"
                  placeholder="Müşteri hakkında notlar..."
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
                  {isLoading ? 'Kaydediliyor...' : (editingCustomer ? 'Güncelle' : 'Kaydet')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Customers;



