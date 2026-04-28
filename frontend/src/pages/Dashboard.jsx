import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import Analytics from './Analytics';
import Stock from './Stock';
import Promotions from './Promotions';
import Rapport from './Rapport';
import Profile from './Profile';

const Dashboard = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  
  const [currentFamille, setCurrentFamille] = useState(null);
  const [currentCategorie, setCurrentCategorie] = useState(null);
  
  const [familles, setFamilles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [products, setProducts] = useState([]);
  
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  // CRUD State
  const [showModal, setShowModal] = useState(false);
  const [modalType, setModalType] = useState('famille');
  const [editItem, setEditItem] = useState(null);
  const [formData, setFormData] = useState({});

  const navigate = useNavigate();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const userRes = await api.get('/profile');
        setUser(userRes.data);
      } catch (err) {
        localStorage.removeItem('token');
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    fetchUser();
  }, [navigate]);

  const loadFamilles = () => api.get('/familles').then(res => setFamilles(res.data)).catch(console.error);
  const loadCategories = (id) => api.get(`/categories/${id}`).then(res => setCategories(res.data)).catch(console.error);
  const loadProducts = (id) => api.get(`/products/${id}`).then(res => setProducts(res.data)).catch(console.error);

  useEffect(() => {
    if (activeTab === 'catalogue' || activeTab === 'dashboard') loadFamilles();
  }, [activeTab]);

  useEffect(() => {
    if (currentFamille) loadCategories(currentFamille.id);
  }, [currentFamille]);

  useEffect(() => {
    if (currentCategorie) loadProducts(currentCategorie.id);
  }, [currentCategorie]);

  const onLogout = () => {
    localStorage.removeItem('token');
    navigate('/login');
  };

  const openModal = (type, item = null) => {
    setModalType(type);
    setEditItem(item);
    setFormData(item || (type === 'product' ? { status: 'Disponible', stock: 0 } : { status: 'Actif' }));
    setShowModal(true);
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    try {
      if (modalType === 'famille') {
        editItem ? await api.put(`/familles/${editItem.id}`, formData) : await api.post('/familles', formData);
        loadFamilles();
      } else if (modalType === 'categorie') {
        const data = { ...formData, famille_id: currentFamille.id };
        editItem ? await api.put(`/categories/${editItem.id}`, data) : await api.post('/categories', data);
        loadCategories(currentFamille.id);
      } else if (modalType === 'product') {
        const data = { ...formData, categorie_id: currentCategorie.id };
        editItem ? await api.put(`/products/${editItem.id}`, data) : await api.post('/products', data);
        loadProducts(currentCategorie.id);
      }
      setShowModal(false);
    } catch (err) {
      alert('Operation failed');
    }
  };

  const handleDelete = async (type, id) => {
    if (window.confirm('Are you sure?')) {
      try {
        if (type === 'famille') { await api.delete(`/familles/${id}`); loadFamilles(); }
        else if (type === 'categorie') { await api.delete(`/categories/${id}`); loadCategories(currentFamille.id); }
        else if (type === 'product') { await api.delete(`/products/${id}`); loadProducts(currentCategorie.id); }
      } catch (err) { alert('Delete failed'); }
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.barcode?.includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <div className="min-h-screen bg-[#f7f9fb] flex items-center justify-center text-black font-black text-3xl tracking-tighter">LHANOUT...</div>;

  return (
    <div className="bg-[#f7f9fb] min-h-screen selection:bg-[#82f5c1]">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-[280px] border-r z-50 border-slate-200 shadow-lg bg-white flex flex-col py-4 px-3">
        <div className="flex items-center gap-3 px-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center text-white font-bold text-lg overflow-hidden">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>local_mall</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-slate-900 tracking-tight leading-tight">LHANOUT Management</span>
            <span className="text-xs text-slate-500 font-normal">Epicerie Moderne</span>
          </div>
        </div>

        <div className="px-2 mb-6">
          <button 
            onClick={() => navigate('/add-product')}
            className="w-full bg-[#006c4a] text-white rounded-lg py-2.5 px-4 text-[14px] font-semibold flex items-center justify-center gap-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.2)] hover:opacity-90 transition-all"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>add</span>
            Nouvelle Vente
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-1">
          <div className="px-3 mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Menu principal</span>
          </div>
          
          <div 
            onClick={() => { setActiveTab('dashboard'); setCurrentFamille(null); setCurrentCategorie(null); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${activeTab === 'dashboard' ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'dashboard' ? 'icon-fill' : ''}`}>dashboard</span>
            Tableau de bord
          </div>

          <div 
            onClick={() => { setActiveTab('catalogue'); setCurrentFamille(null); setCurrentCategorie(null); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${activeTab === 'catalogue' ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'catalogue' ? 'icon-fill' : ''}`}>inventory_2</span>
            Catalogue
          </div>

          <div 
            onClick={() => { setActiveTab('stock'); setCurrentFamille(null); setCurrentCategorie(null); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${activeTab === 'stock' ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'stock' ? 'icon-fill' : ''}`}>inventory</span>
            Stock
          </div>

          <div 
            onClick={() => navigate('/entrepot')}
            className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer transition-all"
          >
            <span className="material-symbols-outlined">warehouse</span>
            Entrepôt
          </div>

          <div 
            onClick={() => { setActiveTab('promotions'); setCurrentFamille(null); setCurrentCategorie(null); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${activeTab === 'promotions' ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'promotions' ? 'icon-fill' : ''}`}>sell</span>
            Promotions
          </div>

          <div 
            onClick={() => { setActiveTab('rapport'); setCurrentFamille(null); setCurrentCategorie(null); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${activeTab === 'rapport' ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'rapport' ? 'icon-fill' : ''}`}>description</span>
            Rapports
          </div>

          <div 
            onClick={() => { setActiveTab('profile'); setCurrentFamille(null); setCurrentCategorie(null); }}
            className={`flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer transition-all duration-200 ${activeTab === 'profile' ? 'bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-semibold' : 'text-slate-600 hover:text-slate-900 hover:bg-slate-50'}`}
          >
            <span className={`material-symbols-outlined ${activeTab === 'profile' ? 'icon-fill' : ''}`}>person</span>
            Mon Profil
          </div>

          <div className="px-3 mt-6 mb-2">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider">Gestion avancée</span>
          </div>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer">
            <span className="material-symbols-outlined">assessment</span>
            Rapports
          </div>
        </nav>

        <div className="mt-auto border-t border-slate-200 pt-4 space-y-1">
          <div onClick={onLogout} className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 cursor-pointer">
            <span className="material-symbols-outlined">logout</span>
            Déconnexion
          </div>
        </div>
      </aside>

      {/* Header */}
      <header className="fixed top-0 right-0 left-0 h-16 flex items-center justify-between px-6 z-40 bg-white border-b border-slate-200 shadow-sm ml-[280px]">
        <div className="flex items-center gap-4 flex-1">
          <span className="text-xl font-black text-slate-900 tracking-tighter uppercase">LHANOUT</span>
          <div className="relative w-96 hidden md:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-slate-500" 
              placeholder="Rechercher..." 
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-bold text-slate-500 bg-slate-100 px-2 py-1 rounded">FR/AR</span>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors relative">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>
          </div>
          <div className="h-6 w-px bg-slate-200 mx-2"></div>
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{user?.name}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Administrateur</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      <main className="ml-[280px] pt-16 min-h-screen">
        <div className="max-w-[1440px] mx-auto p-10 space-y-10 custom-scrollbar">
          {activeTab === 'dashboard' ? (
            <Analytics />
          ) : activeTab === 'stock' ? (
            <Stock />
          ) : activeTab === 'promotions' ? (
            <Promotions />
          ) : activeTab === 'rapport' ? (
            <Rapport />
          ) : activeTab === 'profile' ? (
            <Profile />
          ) : (
            <div className="space-y-6">
              {/* Catalogue Header */}
              <div className="flex justify-between items-center bg-white p-4 rounded-xl border border-slate-200 shadow-sm">
                <div className="flex items-center gap-2 text-slate-400 text-sm font-semibold">
                  <span onClick={() => { setCurrentFamille(null); setCurrentCategorie(null); }} className="hover:text-[#006c4a] cursor-pointer">Familles</span>
                  {currentFamille && (
                    <>
                      <span className="material-symbols-outlined text-xs">chevron_right</span>
                      <span onClick={() => setCurrentCategorie(null)} className="hover:text-[#006c4a] cursor-pointer text-slate-900">{currentFamille.name}</span>
                    </>
                  )}
                  {currentCategorie && (
                    <>
                      <span className="material-symbols-outlined text-xs">chevron_right</span>
                      <span className="text-[#006c4a]">{currentCategorie.name}</span>
                    </>
                  )}
                </div>
                <button 
                  onClick={() => {
                    if (currentFamille && currentCategorie) {
                      navigate('/add-product');
                    } else {
                      openModal(!currentFamille ? 'famille' : 'categorie');
                    }
                  }}
                  className="bg-black text-white px-4 py-2 rounded-lg text-sm font-bold flex items-center gap-2 hover:opacity-90"
                >
                  <span className="material-symbols-outlined text-sm">add</span>
                  Nouveau {!currentFamille ? 'Famille' : !currentCategorie ? 'Catégorie' : 'Produit'}
                </button>
              </div>

              {/* Grid Views */}
              {!currentFamille ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {familles.map(f => (
                    <div key={f.id} className="bg-white rounded-xl border border-slate-200 p-4 shadow-sm group relative hover:shadow-md transition-all">
                      <div onClick={() => setCurrentFamille(f)} className="cursor-pointer">
                        <div className="h-40 rounded-lg overflow-hidden mb-4 bg-slate-50">
                          <img src={f.image || 'https://via.placeholder.com/200'} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{f.name}</h3>
                        <p className={`text-[10px] mt-2 inline-block px-2 py-0.5 rounded font-bold uppercase tracking-widest ${f.status === 'Actif' ? 'bg-emerald-50 text-emerald-600' : 'bg-red-50 text-red-600'}`}>{f.status}</p>
                      </div>
                      <div className="absolute top-6 right-6 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => openModal('famille', f)} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-black"><span className="material-symbols-outlined text-xs">edit</span></button>
                         <button onClick={() => handleDelete('famille', f.id)} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-red-600"><span className="material-symbols-outlined text-xs">delete</span></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : !currentCategorie ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                  {categories.map(c => (
                    <div key={c.id} className="bg-white rounded-xl border border-slate-200 p-8 group relative flex flex-col items-center justify-center text-center hover:shadow-md hover:border-[#006c4a] transition-all">
                      <div onClick={() => setCurrentCategorie(c)} className="cursor-pointer">
                        <div className="w-16 h-16 rounded-full bg-slate-50 flex items-center justify-center text-[#006c4a] mb-4 group-hover:bg-emerald-50">
                          <span className="material-symbols-outlined text-3xl">inventory</span>
                        </div>
                        <h3 className="text-lg font-bold text-slate-900">{c.name}</h3>
                      </div>
                      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                         <button onClick={() => openModal('categorie', c)} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-black"><span className="material-symbols-outlined text-xs">edit</span></button>
                         <button onClick={() => handleDelete('categorie', c.id)} className="p-2 bg-white border border-slate-200 rounded-lg text-slate-600 hover:text-red-600"><span className="material-symbols-outlined text-xs">delete</span></button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="space-y-6">
                   <div className="flex gap-2">
                    {['All', 'Disponible', 'Faible', 'Rupture'].map(s => (
                      <button key={s} onClick={() => setStatusFilter(s)} className={`px-4 py-2 rounded-lg text-[13px] font-bold transition-all ${statusFilter === s ? 'bg-[#006c4a] text-white' : 'bg-white border border-slate-200 text-slate-500'}`}>{s}</button>
                    ))}
                   </div>
                   <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {filteredProducts.map(p => (
                      <div key={p.id} className="bg-white rounded-xl border border-slate-200 overflow-hidden group hover:shadow-md transition-all">
                        <div className="h-48 overflow-hidden bg-slate-50 relative">
                           <img src={p.image_url || 'https://via.placeholder.com/300'} className="w-full h-full object-cover transition-transform group-hover:scale-105" />
                           <span className={`absolute top-4 right-4 text-[10px] font-black uppercase px-2 py-0.5 rounded ${p.status === 'Disponible' ? 'bg-emerald-100 text-emerald-700' : p.status === 'Faible' ? 'bg-orange-100 text-orange-700' : 'bg-red-100 text-red-700'}`}>{p.status}</span>
                        </div>
                        <div className="p-4">
                          <h3 className="text-base font-bold text-slate-900 truncate">{p.name}</h3>
                          <p className="text-[11px] text-slate-400 font-mono mt-1">#{p.barcode}</p>
                          <div className="flex justify-between items-end mt-4">
                             <div>
                               <p className="text-[11px] text-slate-500 uppercase tracking-widest font-bold">Stock: <span className="text-slate-900">{p.stock} {p.unit || 'Pcs'}</span></p>
                               <p className="text-xl font-black text-black">{parseFloat(p.price).toFixed(2)} <span className="text-[12px] font-medium">DH</span></p>
                             </div>
                             <div className="flex gap-2">
                               <button onClick={() => openModal('product', p)} className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:text-black hover:border-black transition-all"><span className="material-symbols-outlined text-[18px]">edit</span></button>
                               <button onClick={() => handleDelete('product', p.id)} className="w-8 h-8 rounded-lg border border-slate-200 text-slate-400 hover:text-red-600 hover:border-red-600 transition-all"><span className="material-symbols-outlined text-[18px]">delete</span></button>
                             </div>
                          </div>
                        </div>
                      </div>
                    ))}
                   </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Generic Modal */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-xl p-8 shadow-2xl border border-slate-200">
            <h2 className="text-2xl font-black text-black mb-6 uppercase tracking-tight">{editItem ? 'Modifier' : 'Nouveau'} {modalType}</h2>
            <form onSubmit={handleFormSubmit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Nom</label>
                <input className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none" value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} required />
              </div>
              
              {modalType === 'famille' && (
                <>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Lien Image</label>
                    <input className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none" value={formData.image || ''} onChange={e => setFormData({...formData, image: e.target.value})} />
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Statut</label>
                    <select className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4 text-slate-900 focus:ring-2 focus:ring-emerald-500 focus:outline-none" value={formData.status || 'Actif'} onChange={e => setFormData({...formData, status: e.target.value})}>
                      <option value="Actif">Actif</option>
                      <option value="Inactif">Inactif</option>
                    </select>
                  </div>
                </>
              )}

              {modalType === 'product' && (
                <>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Prix (DH)</label>
                      <input className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4" type="number" step="0.01" value={formData.price || ''} onChange={e => setFormData({...formData, price: e.target.value})} required />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Stock</label>
                      <input className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4" type="number" value={formData.stock || 0} onChange={e => setFormData({...formData, stock: e.target.value})} required />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Unité</label>
                      <select className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4" value={formData.unit || 'Piece'} onChange={e => setFormData({...formData, unit: e.target.value})}>
                        <option value="Piece">Pièce (Pcs)</option>
                        <option value="Kg">Kg</option>
                        <option value="Liter">Litre</option>
                        <option value="Box">Boîte</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Statut</label>
                    <select className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4" value={formData.status || 'Disponible'} onChange={e => setFormData({...formData, status: e.target.value})}>
                      <option value="Disponible">Disponible</option>
                      <option value="Faible">Faible</option>
                      <option value="Rupture">Rupture</option>
                    </select>
                  </div>
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Lien Image</label>
                    <input className="w-full h-12 bg-slate-50 border border-slate-200 rounded-lg px-4" value={formData.image_url || ''} onChange={e => setFormData({...formData, image_url: e.target.value})} />
                  </div>
                </>
              )}

              <div className="flex gap-3 pt-6">
                <button type="submit" className="flex-1 h-12 bg-black text-white rounded-lg font-bold hover:opacity-90">Enregistrer</button>
                <button type="button" onClick={() => setShowModal(false)} className="flex-1 h-12 bg-slate-100 text-slate-600 rounded-lg font-bold hover:bg-slate-200">Annuler</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
