import { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const AddProduct = () => {
  const navigate = useNavigate();
  const [familles, setFamilles] = useState([]);
  const [categories, setCategories] = useState([]);
  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    name: '',
    name_ar: '',
    barcode: '',
    price: '',
    purchase_price: '',
    stock: 0,
    status: 'Disponible',
    image_url: '',
    categorie_id: '',
    famille_id: '',
    marque: '',
    unit: 'Piece'
  });

  useEffect(() => {
    api.get('/profile').then(res => setUser(res.data)).catch(() => navigate('/login'));
    api.get('/familles').then(res => setFamilles(res.data)).catch(console.error);
  }, [navigate]);

  useEffect(() => {
    if (formData.famille_id) {
      api.get(`/categories/${formData.famille_id}`).then(res => setCategories(res.data)).catch(console.error);
    } else {
      setCategories([]);
    }
  }, [formData.famille_id]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/products', formData);
      navigate('/dashboard');
    } catch (err) {
      alert('Erreur lors de l\'ajout du produit');
    }
  };

  return (
    <div className="bg-[#f7f9fb] min-h-screen font-sans selection:bg-[#82f5c1]">
      {/* Header */}
      <header className="sticky top-0 w-full flex justify-between items-center px-6 h-16 bg-white border-b border-slate-200 shadow-sm z-40 ml-[288px] w-[calc(100%-288px)]">
        <div className="flex items-center gap-4">
          <span className="text-xl font-black text-slate-900 tracking-tighter uppercase">LHANOUT</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-4">
            <span className="text-sm font-medium text-slate-500 cursor-pointer">Aide</span>
            <button onClick={handleSubmit} className="bg-[#006c4a] text-white px-4 py-2 rounded-lg text-sm font-semibold active:scale-95 transition-all shadow-sm">Enregistrer</button>
          </div>
          <div className="flex items-center gap-3 border-l pl-6 border-slate-200">
            <span className="material-symbols-outlined text-slate-500 p-2 hover:bg-slate-50 rounded-full cursor-pointer">notifications</span>
            <div className="w-8 h-8 rounded-full overflow-hidden border border-slate-200 bg-slate-100 flex items-center justify-center font-bold text-slate-600 text-xs">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      <div className="flex">
        {/* Sidebar */}
        <aside className="fixed left-0 top-0 h-screen w-72 bg-slate-50 border-r border-slate-200 flex flex-col gap-2 p-4 pt-4 z-30 shadow-lg">
          <div className="mb-8 px-4 flex items-center gap-3">
             <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center text-white">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>local_mall</span>
             </div>
             <div>
                <h2 className="text-lg font-bold text-slate-900 leading-tight">LHANOUT</h2>
                <p className="text-xs text-slate-500">Commerce Moderne</p>
             </div>
          </div>
          <nav className="flex-1 space-y-1">
            <Link to="/dashboard" className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:bg-slate-200/50 rounded-lg transition-colors">
              <span className="material-symbols-outlined">dashboard</span>
              <span className="text-sm font-medium">Tableau de bord</span>
            </Link>
            <div className="flex items-center gap-3 bg-emerald-50 text-emerald-700 font-bold rounded-lg px-4 py-3">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>inventory_2</span>
              <span className="text-sm">Inventaire</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:bg-slate-200/50 rounded-lg transition-colors">
              <span className="material-symbols-outlined">point_of_sale</span>
              <span className="text-sm font-medium">Ventes</span>
            </div>
          </nav>
          
          <div className="mt-auto border-t border-slate-200 pt-4">
             <Link to="/login" className="flex items-center gap-3 text-slate-600 px-4 py-3 hover:bg-slate-200/50 rounded-lg transition-colors">
                <span className="material-symbols-outlined">logout</span>
                <span className="text-sm font-medium">Déconnexion</span>
             </Link>
          </div>
        </aside>

        {/* Main Content */}
        <main className="ml-72 flex-1 p-10 max-w-[1440px] mx-auto">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-[36px] font-bold text-slate-900 tracking-tight">Ajouter un nouveau produit | إضافة منتج جديد</h1>
              <p className="text-base text-slate-500 mt-1">Enregistrez un article dans votre base de données d'inventaire.</p>
            </div>
            <div className="flex gap-3">
              <button onClick={() => navigate('/dashboard')} className="px-6 py-2.5 rounded-lg font-semibold text-slate-600 border border-slate-200 hover:bg-slate-50 transition-all">Annuler | إلغاء</button>
              <button onClick={handleSubmit} className="px-6 py-2.5 rounded-lg font-semibold bg-[#006c4a] text-white shadow-md hover:opacity-90 transition-all">Enregistrer | حفظ</button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="grid grid-cols-12 gap-8">
            <div className="col-span-8 space-y-6">
              {/* Classification */}
              <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-[#006c4a]">
                  <span className="material-symbols-outlined">category</span>
                  <h2 className="text-[24px] font-bold">Classification</h2>
                </div>
                <div className="grid grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">FAMILLE</label>
                    <select name="famille_id" value={formData.famille_id} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a] focus:border-[#006c4a]">
                      <option value="">Sélectionner une famille</option>
                      {familles.map(f => (
                        <option key={f.id} value={f.id}>{f.name}</option>
                      ))}
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">CATÉGORIE</label>
                    <select name="categorie_id" value={formData.categorie_id} onChange={handleChange} className="w-full border-emerald-400 bg-emerald-50/30 rounded-lg p-3 focus:ring-[#006c4a] focus:border-[#006c4a]">
                      <option value="">Sélectionner une catégorie</option>
                      {categories.map(c => (
                        <option key={c.id} value={c.id}>{c.name}</option>
                      ))}
                    </select>
                    <span className="text-[11px] text-[#006c4a] font-medium italic">* Basé sur la sélection précédente</span>
                  </div>
                </div>
              </section>

              {/* General Info */}
              <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-[#006c4a]">
                  <span className="material-symbols-outlined">description</span>
                  <h2 className="text-[24px] font-bold">Informations Générales</h2>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">NOM DU PRODUIT (FR)</label>
                      <input name="name" value={formData.name} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a] focus:border-[#006c4a]" placeholder="Ex: Sucre Granulé 1kg" type="text" required />
                    </div>
                    <div className="space-y-2 text-right">
                      <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">اسم المنتج (AR)</label>
                      <input name="name_ar" value={formData.name_ar} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a] focus:border-[#006c4a]" dir="rtl" placeholder="مثال: سكر حبيبات 1 كجم" type="text" />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">MARQUE</label>
                    <input name="marque" value={formData.marque} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a] focus:border-[#006c4a]" placeholder="Ex: COSUMAR" type="text" />
                  </div>
                </div>
              </section>

              {/* Inventory */}
              <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-[#006c4a]">
                  <span className="material-symbols-outlined">inventory</span>
                  <h2 className="text-[24px] font-bold">Identification</h2>
                </div>
                <div className="space-y-2">
                  <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">CODE-BARRES / EAN</label>
                  <div className="relative">
                    <input name="barcode" value={formData.barcode} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 pr-12 font-mono focus:ring-[#006c4a]" placeholder="6111234567890" type="text" />
                    <button type="button" className="absolute right-3 top-1/2 -translate-y-1/2 text-[#006c4a]">
                      <span className="material-symbols-outlined">barcode_scanner</span>
                    </button>
                  </div>
                </div>
              </section>
            </div>

            <div className="col-span-4 space-y-6">
              {/* Pricing & Stock */}
              <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
                <div className="flex items-center gap-2 mb-6 text-[#006c4a]">
                  <span className="material-symbols-outlined">payments</span>
                  <h2 className="text-[24px] font-bold">Prix & Stock</h2>
                </div>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">PRIX D'ACHAT (DH)</label>
                    <input name="purchase_price" value={formData.purchase_price} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a]" placeholder="0.00" step="0.01" type="number" />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">PRIX DE VENTE (DH)</label>
                    <input name="price" value={formData.price} onChange={handleChange} className="w-full border-slate-200 bg-emerald-50/10 rounded-lg p-3 font-bold text-[#006c4a] focus:ring-[#006c4a]" placeholder="0.00" step="0.01" type="number" required />
                  </div>
                  <hr className="border-slate-100 my-4" />
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">STOCK INITIAL</label>
                      <input name="stock" value={formData.stock} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a]" placeholder="0" type="number" />
                    </div>
                    <div className="space-y-2">
                      <label className="block text-[12px] font-bold text-slate-500 uppercase tracking-wider">UNITÉ</label>
                      <select name="unit" value={formData.unit} onChange={handleChange} className="w-full border-slate-200 rounded-lg p-3 focus:ring-[#006c4a]">
                        <option value="Piece">Pièce (Pcs)</option>
                        <option value="Kg">Kilogramme (Kg)</option>
                        <option value="Liter">Litre (L)</option>
                        <option value="Box">Boîte (Box)</option>
                        <option value="Pack">Pack</option>
                        <option value="Gram">Gramme (g)</option>
                      </select>
                    </div>
                  </div>
                </div>
              </section>

              {/* Image Upload */}
              <section className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex flex-col items-center justify-center text-center">
                <div className="w-full aspect-square bg-slate-50 border-2 border-dashed border-slate-200 rounded-lg flex flex-col items-center justify-center gap-4 cursor-pointer hover:bg-slate-100 transition-colors group relative overflow-hidden">
                  {formData.image_url ? (
                    <img src={formData.image_url} alt="Produit" className="w-full h-full object-cover" />
                  ) : (
                    <>
                      <span className="material-symbols-outlined text-4xl text-slate-300 group-hover:text-[#006c4a]">add_a_photo</span>
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Lien de la photo</p>
                        <input name="image_url" value={formData.image_url} onChange={handleChange} className="mt-2 text-xs w-full bg-transparent border-none text-center focus:ring-0" placeholder="Coller l'URL ici..." />
                      </div>
                    </>
                  )}
                </div>
              </section>

              {/* Advice Card */}
              <section className="bg-[#131b2e] text-white rounded-xl p-6 shadow-lg relative overflow-hidden">
                <div className="relative z-10">
                  <h3 className="text-[18px] font-semibold mb-2">Conseil de gestion</h3>
                  <p className="text-xs text-slate-300 leading-relaxed opacity-90">
                    Les produits à forte rotation comme le sucre ou l'huile nécessitent une surveillance accrue. Assurez-vous d'activer les alertes de stock bas une fois enregistré.
                  </p>
                </div>
                <div className="absolute -right-4 -bottom-4 opacity-10">
                  <span className="material-symbols-outlined text-[120px]" style={{ fontVariationSettings: "'FILL' 1" }}>lightbulb</span>
                </div>
              </section>
            </div>
          </form>
        </main>
      </div>
    </div>
  );
};

export default AddProduct;
