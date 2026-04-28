import { useEffect, useState } from 'react';
import api from '../services/api';

const Promotions = () => {
  const [promotions, setPromotions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState({
    product_id: '',
    promo_price: '',
    start_date: '',
    end_date: ''
  });

  const fetchData = async () => {
    try {
      const [promoRes, prodRes] = await Promise.all([
        api.get('/promotions'),
        api.get('/products/all')
      ]);
      setPromotions(promoRes.data);
      setProducts(prodRes.data);
    } catch (err) {
      console.error('Error fetching data', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/promotions', formData);
      setShowModal(false);
      fetchData();
    } catch (err) {
      alert('Error creating promotion');
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Supprimer cette promotion ?')) {
      try {
        await api.delete(`/promotions/${id}`);
        fetchData();
      } catch (err) {
        alert('Error deleting promotion');
      }
    }
  };

  // Group promotions by Famille
  const groupedPromotions = promotions.reduce((acc, promo) => {
    if (!acc[promo.famille_name]) acc[promo.famille_name] = [];
    acc[promo.famille_name].push(promo);
    return acc;
  }, {});

  if (loading) return <div className="text-[#006c4a] font-bold animate-pulse">Chargement des offres...</div>;

  return (
    <div className="space-y-10 animate-in fade-in duration-700">
      {/* Header */}
      <div className="flex justify-between items-end border-b border-slate-200 pb-8">
        <div>
          <h1 className="text-[42px] font-black text-slate-900 tracking-tighter leading-none">OFFRES & PROMOTIONS</h1>
          <p className="text-slate-500 mt-2 text-lg">Gérez vos campagnes de réduction par famille de produits.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          className="bg-black text-white px-6 py-3 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 shadow-lg active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined">add_circle</span>
          Nouvelle Promotion
        </button>
      </div>

      {Object.keys(groupedPromotions).length === 0 ? (
        <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
           <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">sell</span>
           <p className="text-slate-400 text-lg font-medium">Aucune promotion active pour le moment.</p>
        </div>
      ) : (
        <div className="space-y-16">
          {Object.entries(groupedPromotions).map(([famille, promos]) => (
            <section key={famille} className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="h-px flex-1 bg-slate-100"></div>
                <h2 className="text-[18px] font-black text-slate-900 uppercase tracking-[0.2em]">{famille}</h2>
                <div className="h-px flex-1 bg-slate-100"></div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                {promos.map(promo => (
                  <div key={promo.id} className="bg-white border border-slate-200 rounded-[24px] p-6 shadow-sm hover:shadow-xl transition-all relative group overflow-hidden">
                    {/* Discount Badge */}
                    <div className="absolute top-0 right-0 bg-red-500 text-white px-4 py-2 rounded-bl-2xl font-black text-sm shadow-lg z-10">
                      -{Math.round((1 - promo.promo_price / promo.original_price) * 100)}%
                    </div>

                    <div className="flex gap-4">
                      <div className="w-24 h-24 rounded-2xl overflow-hidden bg-slate-50 border border-slate-100 shrink-0">
                         <img src={promo.image_url || 'https://via.placeholder.com/100'} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 space-y-1">
                        <h3 className="font-bold text-slate-900 text-lg truncate pr-10">{promo.product_name}</h3>
                        <p className="text-[11px] text-slate-400 font-bold uppercase tracking-wider">{promo.category_name}</p>
                        
                        <div className="flex flex-col pt-2">
                           <div className="flex items-center gap-3">
                              <span className="text-2xl font-black text-red-600">{parseFloat(promo.promo_price).toFixed(2)} DH</span>
                              <span className="text-sm text-slate-400 line-through font-medium">{parseFloat(promo.original_price).toFixed(2)} DH</span>
                           </div>
                           <p className="text-[10px] font-bold text-slate-400 mt-1 uppercase tracking-wider">Achat: {parseFloat(promo.purchase_price).toFixed(2)} DH</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 pt-4 border-t border-slate-50 grid grid-cols-2 gap-4">
                       <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Début</span>
                          <p className="text-[13px] font-bold text-slate-700 flex items-center gap-2">
                            <span className="material-symbols-outlined text-[16px] text-emerald-500">calendar_today</span>
                            {new Date(promo.start_date).toLocaleDateString()}
                          </p>
                       </div>
                       <div className="space-y-1">
                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Date Fin</span>
                          <p className="text-[13px] font-bold text-slate-700 flex items-center gap-2">
                            <span className="material-symbols-outlined text-[16px] text-red-500">event_busy</span>
                            {new Date(promo.end_date).toLocaleDateString()}
                          </p>
                       </div>
                    </div>

                    <button 
                      onClick={() => handleDelete(promo.id)}
                      className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity text-slate-300 hover:text-red-500"
                    >
                      <span className="material-symbols-outlined">delete</span>
                    </button>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}

      {/* Modal Add Promotion */}
      {showModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm">
          <div className="bg-white w-full max-w-lg rounded-[24px] p-8 shadow-2xl animate-in zoom-in-95 duration-200">
             <h2 className="text-2xl font-black text-black mb-6 uppercase tracking-tight">Nouvelle Campagne</h2>
             <form onSubmit={handleSubmit} className="space-y-5">
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Produit</label>
                  <select 
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    value={formData.product_id}
                    onChange={e => setFormData({...formData, product_id: e.target.value})}
                    required
                  >
                    <option value="">Sélectionner un article</option>
                    {products.map(p => (
                      <option key={p.id} value={p.id}>{p.name} ({parseFloat(p.price).toFixed(2)} DH)</option>
                    ))}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Prix Promo (DH)</label>
                  <input 
                    type="number" step="0.01"
                    className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4 text-slate-900 focus:ring-2 focus:ring-emerald-500"
                    value={formData.promo_price}
                    onChange={e => setFormData({...formData, promo_price: e.target.value})}
                    required
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                   <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Date Début</label>
                      <input 
                        type="date"
                        className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4"
                        value={formData.start_date}
                        onChange={e => setFormData({...formData, start_date: e.target.value})}
                        required
                      />
                   </div>
                   <div className="space-y-1">
                      <label className="text-xs font-bold text-slate-500 uppercase tracking-wider ml-1">Date Fin</label>
                      <input 
                        type="date"
                        className="w-full h-12 bg-slate-50 border border-slate-200 rounded-xl px-4"
                        value={formData.end_date}
                        onChange={e => setFormData({...formData, end_date: e.target.value})}
                        required
                      />
                   </div>
                </div>
                <div className="flex gap-3 pt-6">
                  <button type="submit" className="flex-1 h-12 bg-black text-white rounded-xl font-bold hover:opacity-90 transition-all">Lancer l'offre</button>
                  <button type="button" onClick={() => setShowModal(false)} className="flex-1 h-12 bg-slate-100 text-slate-600 rounded-xl font-bold hover:bg-slate-200 transition-all">Annuler</button>
                </div>
             </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Promotions;
