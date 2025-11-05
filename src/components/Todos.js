import React, { useState, useEffect } from 'react';
import { 
  Plus, 
  Search, 
  Edit, 
  Trash2, 
  Check, 
  Clock,
  AlertCircle,
  Calendar,
  Filter,
  CheckSquare,
  Square,
  Star,
  Flag
} from 'lucide-react';
import './Todos.css';

const Todos = ({ isDarkMode }) => {
  const [todos, setTodos] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTodo, setEditingTodo] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterPriority, setFilterPriority] = useState('all');
  const [filterStatus, setFilterStatus] = useState('all');
  const [isLoading, setIsLoading] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    category: 'general',
    status: 'pending',
    notes: ''
  });

  const categories = [
    'Genel', 'Satış', 'Stok', 'Müşteri', 'Rapor', 'Temizlik', 'Bakım', 'Diğer'
  ];

  // Sample data
  useEffect(() => {
    const sampleTodos = [
      {
        id: 1,
        title: 'Düğün çiçekleri hazırla',
        description: 'Ayşe Hanım için düğün çiçekleri hazırlanacak',
        priority: 'high',
        dueDate: '2024-01-20',
        category: 'Satış',
        status: 'pending',
        notes: 'Kırmızı güller ve beyaz orkide kullanılacak',
        createdAt: '2024-01-15',
        completedAt: null
      },
      {
        id: 2,
        title: 'Stok sayımı yap',
        description: 'Aylık stok sayımı gerçekleştirilecek',
        priority: 'medium',
        dueDate: '2024-01-25',
        category: 'Stok',
        status: 'pending',
        notes: 'Tüm ürünlerin stok durumu kontrol edilecek',
        createdAt: '2024-01-10',
        completedAt: null
      },
      {
        id: 3,
        title: 'Yeni katalog hazırla',
        description: '2024 bahar kataloğu hazırlanacak',
        priority: 'low',
        dueDate: '2024-01-30',
        category: 'Genel',
        status: 'completed',
        notes: 'Fotoğraflar çekildi, tasarım aşamasında',
        createdAt: '2024-01-01',
        completedAt: '2024-01-18'
      },
      {
        id: 4,
        title: 'Müşteri geri bildirimlerini değerlendir',
        description: 'Son 3 aydaki müşteri geri bildirimleri incelenecek',
        priority: 'medium',
        dueDate: '2024-01-22',
        category: 'Müşteri',
        status: 'pending',
        notes: 'Online ve telefon geri bildirimler dahil',
        createdAt: '2024-01-12',
        completedAt: null
      },
      {
        id: 5,
        title: 'Dükkan temizliği',
        description: 'Haftalık derin temizlik yapılacak',
        priority: 'low',
        dueDate: '2024-01-19',
        category: 'Temizlik',
        status: 'completed',
        notes: 'Camlar, raflar ve zemin temizlendi',
        createdAt: '2024-01-15',
        completedAt: '2024-01-19'
      }
    ];
    setTodos(sampleTodos);
  }, []);

  const filteredTodos = todos.filter(todo => {
    const matchesSearch = 
      todo.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
      todo.notes.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesPriority = filterPriority === 'all' || todo.priority === filterPriority;
    const matchesStatus = filterStatus === 'all' || todo.status === filterStatus;
    return matchesSearch && matchesPriority && matchesStatus;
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
      if (editingTodo) {
        // Update existing todo
        setTodos(prev => prev.map(todo => 
          todo.id === editingTodo.id ? { ...formData, id: editingTodo.id } : todo
        ));
      } else {
        // Add new todo
        const newTodo = {
          ...formData,
          id: Date.now(),
          createdAt: new Date().toISOString().split('T')[0],
          completedAt: null
        };
        setTodos(prev => [newTodo, ...prev]);
      }

      setIsLoading(false);
      setIsModalOpen(false);
      setEditingTodo(null);
      resetForm();
    }, 1000);
  };

  const resetForm = () => {
    setFormData({
      title: '',
      description: '',
      priority: 'medium',
      dueDate: '',
      category: 'general',
      status: 'pending',
      notes: ''
    });
  };

  const handleEdit = (todo) => {
    setEditingTodo(todo);
    setFormData(todo);
    setIsModalOpen(true);
  };

  const handleDelete = (id) => {
    if (window.confirm('Bu görevi silmek istediğinizden emin misiniz?')) {
      setTodos(prev => prev.filter(todo => todo.id !== id));
    }
  };

  const handleToggleComplete = (id) => {
    setTodos(prev => prev.map(todo => {
      if (todo.id === id) {
        const newStatus = todo.status === 'completed' ? 'pending' : 'completed';
        return {
          ...todo,
          status: newStatus,
          completedAt: newStatus === 'completed' ? new Date().toISOString().split('T')[0] : null
        };
      }
      return todo;
    }));
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingTodo(null);
    resetForm();
  };

  const getPriorityConfig = (priority) => {
    const configs = {
      high: { text: 'Yüksek', class: 'priority-high', icon: AlertCircle, color: '#dc2626' },
      medium: { text: 'Orta', class: 'priority-medium', icon: Clock, color: '#d97706' },
      low: { text: 'Düşük', class: 'priority-low', icon: Flag, color: '#10b981' }
    };
    return configs[priority] || configs.medium;
  };

  const getStatusBadge = (status) => {
    const statusConfig = {
      pending: { text: 'Beklemede', class: 'status-pending' },
      completed: { text: 'Tamamlandı', class: 'status-completed' },
      cancelled: { text: 'İptal', class: 'status-cancelled' }
    };
    
    const config = statusConfig[status] || statusConfig.pending;
    return <span className={`status-badge ${config.class}`}>{config.text}</span>;
  };

  const formatDate = (dateString) => {
    if (!dateString) return '-';
    return new Date(dateString).toLocaleDateString('tr-TR');
  };

  const isOverdue = (dueDate) => {
    if (!dueDate) return false;
    return new Date(dueDate) < new Date() && new Date(dueDate).toDateString() !== new Date().toDateString();
  };

  const totalTodos = filteredTodos.length;
  const completedTodos = filteredTodos.filter(t => t.status === 'completed').length;
  const pendingTodos = filteredTodos.filter(t => t.status === 'pending').length;
  const overdueTodos = filteredTodos.filter(t => isOverdue(t.dueDate) && t.status === 'pending').length;

  return (
    <div className={`todos ${isDarkMode ? 'dark' : ''}`}>
      <div className="todos-header">
        <div className="header-content">
          <h1>Yapılacaklar</h1>
          <p>Görevlerinizi organize edin ve takip edin</p>
        </div>
        <button 
          className="btn btn-primary"
          onClick={() => setIsModalOpen(true)}
        >
          <Plus size={20} />
          Yeni Görev
        </button>
      </div>

      {/* Stats */}
      <div className="todos-stats">
        <div className="stat-card">
          <div className="stat-icon total-todos">
            <CheckSquare size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{totalTodos}</div>
            <div className="stat-label">Toplam Görev</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon completed-todos">
            <Check size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{completedTodos}</div>
            <div className="stat-label">Tamamlanan</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon pending-todos">
            <Clock size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{pendingTodos}</div>
            <div className="stat-label">Beklemede</div>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon overdue-todos">
            <AlertCircle size={24} />
          </div>
          <div className="stat-content">
            <div className="stat-value">{overdueTodos}</div>
            <div className="stat-label">Geciken</div>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="filters">
        <div className="search-box">
          <Search size={20} className="search-icon" />
          <input
            type="text"
            placeholder="Görev başlığı, açıklama veya kategori ile ara..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
        <div className="filter-group">
          <Filter size={20} />
          <select
            value={filterPriority}
            onChange={(e) => setFilterPriority(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tüm Öncelikler</option>
            <option value="high">Yüksek</option>
            <option value="medium">Orta</option>
            <option value="low">Düşük</option>
          </select>
        </div>
        <div className="filter-group">
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="filter-select"
          >
            <option value="all">Tüm Durumlar</option>
            <option value="pending">Beklemede</option>
            <option value="completed">Tamamlandı</option>
            <option value="cancelled">İptal</option>
          </select>
        </div>
      </div>

      {/* Todos List */}
      <div className="todos-list">
        {filteredTodos.map((todo) => {
          const priorityConfig = getPriorityConfig(todo.priority);
          const PriorityIcon = priorityConfig.icon;
          const isOverdueItem = isOverdue(todo.dueDate);
          
          return (
            <div 
              key={todo.id} 
              className={`todo-card ${todo.status} ${isOverdueItem ? 'overdue' : ''}`}
            >
              <div className="todo-main">
                <div className="todo-checkbox">
                  <button
                    className={`checkbox ${todo.status === 'completed' ? 'checked' : ''}`}
                    onClick={() => handleToggleComplete(todo.id)}
                  >
                    {todo.status === 'completed' ? <Check size={16} /> : null}
                  </button>
                </div>
                
                <div className="todo-content">
                  <div className="todo-header">
                    <h3 className={`todo-title ${todo.status === 'completed' ? 'completed' : ''}`}>
                      {todo.title}
                    </h3>
                    <div className="todo-meta">
                      <span className={`priority-badge ${priorityConfig.class}`}>
                        <PriorityIcon size={14} />
                        {priorityConfig.text}
                      </span>
                      <span className="category-badge">{todo.category}</span>
                      {getStatusBadge(todo.status)}
                    </div>
                  </div>
                  
                  {todo.description && (
                    <p className="todo-description">{todo.description}</p>
                  )}
                  
                  <div className="todo-details">
                    <div className="todo-dates">
                      <div className="date-item">
                        <Calendar size={14} />
                        <span>Bitiş: {formatDate(todo.dueDate)}</span>
                        {isOverdueItem && todo.status === 'pending' && (
                          <span className="overdue-text">(Gecikti!)</span>
                        )}
                      </div>
                      <div className="date-item">
                        <Clock size={14} />
                        <span>Oluşturuldu: {formatDate(todo.createdAt)}</span>
                      </div>
                      {todo.completedAt && (
                        <div className="date-item">
                          <Check size={14} />
                          <span>Tamamlandı: {formatDate(todo.completedAt)}</span>
                        </div>
                      )}
                    </div>
                    
                    {todo.notes && (
                      <div className="todo-notes">
                        <strong>Notlar:</strong> {todo.notes}
                      </div>
                    )}
                  </div>
                </div>
              </div>
              
              <div className="todo-actions">
                <button
                  className="btn-icon"
                  onClick={() => handleEdit(todo)}
                  title="Düzenle"
                >
                  <Edit size={16} />
                </button>
                <button
                  className="btn-icon danger"
                  onClick={() => handleDelete(todo.id)}
                  title="Sil"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {filteredTodos.length === 0 && (
        <div className="empty-state">
          <CheckSquare size={48} className="empty-icon" />
          <h3>Görev bulunamadı</h3>
          <p>Arama kriterlerinize uygun görev bulunmuyor.</p>
        </div>
      )}

      {/* Modal */}
      {isModalOpen && (
        <div className="modal-overlay">
          <div className="modal">
            <div className="modal-header">
              <h3>{editingTodo ? 'Görevi Düzenle' : 'Yeni Görev Ekle'}</h3>
              <button className="modal-close" onClick={handleCloseModal}>
                ×
              </button>
            </div>
            <form onSubmit={handleSubmit} className="modal-form">
              <div className="form-group">
                <label className="form-label">Görev Başlığı *</label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label className="form-label">Açıklama</label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  className="form-input"
                  rows="3"
                  placeholder="Görev detayları..."
                />
              </div>

              <div className="form-row">
                <div className="form-group">
                  <label className="form-label">Öncelik *</label>
                  <select
                    name="priority"
                    value={formData.priority}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    <option value="low">Düşük</option>
                    <option value="medium">Orta</option>
                    <option value="high">Yüksek</option>
                  </select>
                </div>
                <div className="form-group">
                  <label className="form-label">Kategori *</label>
                  <select
                    name="category"
                    value={formData.category}
                    onChange={handleInputChange}
                    className="form-input"
                    required
                  >
                    {categories.map(category => (
                      <option key={category} value={category}>{category}</option>
                    ))}
                  </select>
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
                    <option value="pending">Beklemede</option>
                    <option value="completed">Tamamlandı</option>
                    <option value="cancelled">İptal</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Bitiş Tarihi</label>
                <input
                  type="date"
                  name="dueDate"
                  value={formData.dueDate}
                  onChange={handleInputChange}
                  className="form-input"
                />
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
                  {isLoading ? 'Kaydediliyor...' : (editingTodo ? 'Güncelle' : 'Kaydet')}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Todos;



