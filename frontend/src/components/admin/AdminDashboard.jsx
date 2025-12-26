import React, { useState, useEffect, useCallback } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  LogOut, Plus, Edit, Trash2, Upload, X, Save, 
  Package, Image as ImageIcon, Search, AlertCircle,
  CheckCircle
} from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { storeInfo, categories as defaultCategories } from '../../data/mock';
import axios from 'axios';

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;

const AdminDashboard = () => {
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [notification, setNotification] = useState(null);
  const [uploadingImage, setUploadingImage] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    brand: '',
    weight: '',
    price: '',
    originalPrice: '',
    category: 'cachorro',
    badge: '',
    image: ''
  });

  // Check auth
  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin');
    }
  }, [navigate]);

  // Fetch products
  const fetchProducts = useCallback(async () => {
    try {
      const response = await axios.get(`${BACKEND_URL}/api/products`);
      setProducts(response.data);
    } catch (err) {
      showNotification('Erro ao carregar produtos', 'error');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminUser');
    navigate('/admin');
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const maxSize = 5 * 1024 * 1024; // 5MB
    if (file.size > maxSize) {
      showNotification('Imagem muito grande. Máximo 5MB.', 'error');
      return;
    }

    setUploadingImage(true);
    const formDataUpload = new FormData();
    formDataUpload.append('file', file);

    try {
      const response = await axios.post(`${BACKEND_URL}/api/upload`, formDataUpload, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      setFormData(prev => ({ ...prev, image: response.data.url }));
      showNotification('Imagem enviada com sucesso!');
    } catch (err) {
      showNotification('Erro ao enviar imagem', 'error');
    } finally {
      setUploadingImage(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const productData = {
      ...formData,
      price: parseFloat(formData.price),
      originalPrice: formData.originalPrice ? parseFloat(formData.originalPrice) : null
    };

    try {
      if (editingProduct) {
        await axios.put(`${BACKEND_URL}/api/products/${editingProduct.id}`, productData);
        showNotification('Produto atualizado com sucesso!');
      } else {
        await axios.post(`${BACKEND_URL}/api/products`, productData);
        showNotification('Produto criado com sucesso!');
      }
      fetchProducts();
      closeModal();
    } catch (err) {
      showNotification('Erro ao salvar produto', 'error');
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Tem certeza que deseja excluir este produto?')) return;

    try {
      await axios.delete(`${BACKEND_URL}/api/products/${id}`);
      showNotification('Produto excluído com sucesso!');
      fetchProducts();
    } catch (err) {
      showNotification('Erro ao excluir produto', 'error');
    }
  };

  const openModal = (product = null) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        brand: product.brand,
        weight: product.weight,
        price: product.price.toString(),
        originalPrice: product.originalPrice?.toString() || '',
        category: product.category,
        badge: product.badge || '',
        image: product.image
      });
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        brand: '',
        weight: '',
        price: '',
        originalPrice: '',
        category: 'cachorro',
        badge: '',
        image: ''
      });
    }
    setShowModal(true);
  };

  const closeModal = () => {
    setShowModal(false);
    setEditingProduct(null);
  };

  const filteredProducts = products.filter(p => 
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const categoryOptions = defaultCategories.map(c => ({
    value: c.name.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''),
    label: c.name
  }));

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--bg-page)' }}>
      {/* Header */}
      <header style={{ backgroundColor: 'var(--brand-dark)' }} className="py-4 sticky top-0 z-40">
        <div className="container-main flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src={storeInfo.logo} 
              alt="Muriel Rações"
              className="w-10 h-10 rounded-full object-cover"
            />
            <div>
              <h1 className="text-white font-bold">Painel Admin</h1>
              <p className="text-white/60 text-xs">Muriel Rações</p>
            </div>
          </div>
          <Button
            onClick={handleLogout}
            variant="outline"
            className="flex items-center gap-2 rounded-full px-4 py-2 text-sm"
            style={{ borderColor: 'rgba(255,255,255,0.3)', color: 'white' }}
          >
            <LogOut className="w-4 h-4" />
            <span className="hidden sm:inline">Sair</span>
          </Button>
        </div>
      </header>

      {/* Notification */}
      {notification && (
        <div 
          className="fixed top-20 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-xl shadow-lg animate-fade-in-up"
          style={{ 
            backgroundColor: notification.type === 'error' ? '#FEE2E2' : '#D1FAE5',
            color: notification.type === 'error' ? '#DC2626' : '#059669'
          }}
        >
          {notification.type === 'error' ? (
            <AlertCircle className="w-5 h-5" />
          ) : (
            <CheckCircle className="w-5 h-5" />
          )}
          <span className="text-sm font-medium">{notification.message}</span>
        </div>
      )}

      {/* Main Content */}
      <main className="container-main py-6">
        {/* Actions Bar */}
        <div className="flex flex-col sm:flex-row gap-4 mb-6">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5" style={{ color: 'var(--text-light)' }} />
            <Input
              type="text"
              placeholder="Buscar produtos..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 py-3 rounded-xl w-full"
            />
          </div>
          <Button
            onClick={() => openModal()}
            className="flex items-center gap-2 rounded-xl px-6 py-3 font-semibold"
            style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--brand-dark)' }}
          >
            <Plus className="w-5 h-5" />
            <span>Novo Produto</span>
          </Button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
          <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)' }}>
            <Package className="w-8 h-8 mb-2" style={{ color: 'var(--brand-hover)' }} />
            <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>{products.length}</p>
            <p className="text-sm" style={{ color: 'var(--text-light)' }}>Total de Produtos</p>
          </div>
          <div className="p-4 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)' }}>
            <ImageIcon className="w-8 h-8 mb-2" style={{ color: 'var(--brand-hover)' }} />
            <p className="text-2xl font-bold" style={{ color: 'var(--text-primary)' }}>
              {products.filter(p => p.image).length}
            </p>
            <p className="text-sm" style={{ color: 'var(--text-light)' }}>Com Imagem</p>
          </div>
        </div>

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin mx-auto" style={{ borderColor: 'var(--brand-dark)', borderTopColor: 'transparent' }}></div>
            <p className="mt-4" style={{ color: 'var(--text-light)' }}>Carregando...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-12 rounded-2xl" style={{ backgroundColor: 'var(--bg-card)' }}>
            <Package className="w-16 h-16 mx-auto mb-4" style={{ color: 'var(--text-light)' }} />
            <p style={{ color: 'var(--text-primary)' }}>Nenhum produto encontrado</p>
            <p className="text-sm mt-2" style={{ color: 'var(--text-light)' }}>
              {searchTerm ? 'Tente uma busca diferente' : 'Clique em "Novo Produto" para adicionar'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="rounded-2xl overflow-hidden"
                style={{ backgroundColor: 'var(--bg-card)' }}
              >
                <div className="aspect-square relative" style={{ backgroundColor: 'var(--bg-subtle)' }}>
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <ImageIcon className="w-12 h-12" style={{ color: 'var(--text-light)' }} />
                    </div>
                  )}
                  {product.badge && (
                    <span 
                      className="absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-semibold"
                      style={{ backgroundColor: 'var(--brand-primary)', color: 'var(--brand-dark)' }}
                    >
                      {product.badge}
                    </span>
                  )}
                </div>
                <div className="p-4">
                  <p className="text-xs uppercase" style={{ color: 'var(--text-light)' }}>{product.brand}</p>
                  <h3 className="font-semibold truncate" style={{ color: 'var(--text-primary)' }}>{product.name}</h3>
                  <p className="text-sm" style={{ color: 'var(--text-light)' }}>{product.weight}</p>
                  <p className="text-lg font-bold mt-2" style={{ color: 'var(--brand-dark)' }}>
                    R$ {product.price.toFixed(2)}
                  </p>
                  <div className="flex gap-2 mt-3">
                    <Button
                      onClick={() => openModal(product)}
                      className="flex-1 flex items-center justify-center gap-1 rounded-lg py-2 text-sm"
                      style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
                    >
                      <Edit className="w-4 h-4" />
                      Editar
                    </Button>
                    <Button
                      onClick={() => handleDelete(product.id)}
                      className="flex items-center justify-center rounded-lg py-2 px-3"
                      style={{ backgroundColor: '#FEE2E2', color: '#DC2626' }}
                    >
                      <Trash2 className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div 
            className="w-full max-w-lg max-h-[90vh] overflow-y-auto rounded-2xl p-6"
            style={{ backgroundColor: 'var(--bg-card)' }}
          >
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold" style={{ color: 'var(--text-primary)' }}>
                {editingProduct ? 'Editar Produto' : 'Novo Produto'}
              </h2>
              <button onClick={closeModal}>
                <X className="w-6 h-6" style={{ color: 'var(--text-light)' }} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Image Upload */}
              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>
                  Imagem do Produto
                </label>
                <div 
                  className="relative aspect-video rounded-xl overflow-hidden cursor-pointer"
                  style={{ backgroundColor: 'var(--bg-subtle)' }}
                >
                  {formData.image ? (
                    <img src={formData.image} alt="Preview" className="w-full h-full object-cover" />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center">
                      <Upload className="w-8 h-8 mb-2" style={{ color: 'var(--text-light)' }} />
                      <p className="text-sm" style={{ color: 'var(--text-light)' }}>Clique para enviar</p>
                    </div>
                  )}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleImageUpload}
                    className="absolute inset-0 opacity-0 cursor-pointer"
                    disabled={uploadingImage}
                  />
                  {uploadingImage && (
                    <div className="absolute inset-0 flex items-center justify-center" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
                      <div className="w-8 h-8 border-4 border-t-transparent rounded-full animate-spin" style={{ borderColor: 'white', borderTopColor: 'transparent' }}></div>
                    </div>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Nome *</label>
                  <Input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value }))}
                    className="rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Marca *</label>
                  <Input
                    type="text"
                    value={formData.brand}
                    onChange={(e) => setFormData(prev => ({ ...prev, brand: e.target.value }))}
                    className="rounded-xl"
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Peso/Qtd *</label>
                  <Input
                    type="text"
                    placeholder="Ex: 15kg"
                    value={formData.weight}
                    onChange={(e) => setFormData(prev => ({ ...prev, weight: e.target.value }))}
                    className="rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Categoria *</label>
                  <select
                    value={formData.category}
                    onChange={(e) => setFormData(prev => ({ ...prev, category: e.target.value }))}
                    className="w-full rounded-xl border px-3 py-2"
                    style={{ borderColor: 'var(--border-medium)' }}
                    required
                  >
                    {categoryOptions.map(opt => (
                      <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Preço (R$) *</label>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    value={formData.price}
                    onChange={(e) => setFormData(prev => ({ ...prev, price: e.target.value }))}
                    className="rounded-xl"
                    required
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Preço Original</label>
                  <Input
                    type="number"
                    step="0.01"
                    min="0"
                    placeholder="Opcional"
                    value={formData.originalPrice}
                    onChange={(e) => setFormData(prev => ({ ...prev, originalPrice: e.target.value }))}
                    className="rounded-xl"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2" style={{ color: 'var(--text-primary)' }}>Selo/Badge</label>
                <Input
                  type="text"
                  placeholder="Ex: Mais Vendido, 20% OFF, Premium"
                  value={formData.badge}
                  onChange={(e) => setFormData(prev => ({ ...prev, badge: e.target.value }))}
                  className="rounded-xl"
                />
              </div>

              <div className="flex gap-3 pt-4">
                <Button
                  type="button"
                  onClick={closeModal}
                  className="flex-1 rounded-xl py-3"
                  style={{ backgroundColor: 'var(--bg-subtle)', color: 'var(--text-primary)' }}
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  className="flex-1 flex items-center justify-center gap-2 rounded-xl py-3 font-semibold"
                  style={{ backgroundColor: 'var(--brand-dark)', color: 'white' }}
                >
                  <Save className="w-4 h-4" />
                  {editingProduct ? 'Salvar' : 'Criar'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default AdminDashboard;
