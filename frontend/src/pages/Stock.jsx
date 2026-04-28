import { useEffect, useState } from 'react';
import api from '../services/api';

const Stock = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');

  useEffect(() => {
    const fetchAllProducts = async () => {
      try {
        const res = await api.get('/products/all');
        setProducts(res.data);
      } catch (err) {
        console.error('Error fetching stock data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchAllProducts();
  }, []);

  const handleStockUpdate = async (id, newStock) => {
    try {
      const product = products.find(p => p.id === id);
      let newStatus = 'Disponible';
      if (newStock === 0) newStatus = 'Rupture';
      else if (newStock < 5) newStatus = 'Faible';

      const res = await api.put(`/products/${id}`, {
        ...product,
        stock: newStock,
        status: newStatus
      });
      
      setProducts(products.map(p => p.id === id ? res.data : p));
    } catch (err) {
      alert('Erreur lors de la mise à jour du stock');
    }
  };

  const filteredProducts = products.filter(p => {
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.barcode?.includes(searchTerm);
    const matchesStatus = statusFilter === 'All' || p.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  if (loading) return <div className="text-emerald-600 font-bold animate-pulse">Chargement de l'inventaire...</div>;

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Header Stock */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h1 className="text-4xl font-black text-slate-900 tracking-tighter">Gestion du Stock</h1>
          <p className="text-slate-500 mt-1">Supervisez et ajustez vos niveaux d'inventaire en temps réel.</p>
        </div>
        <div className="flex gap-3">
          <div className="relative">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm">search</span>
            <input 
              className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg focus:ring-2 focus:ring-emerald-500 transition-all text-sm w-64" 
              placeholder="Rechercher un produit..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <select 
            className="bg-white border border-slate-200 rounded-lg px-4 py-2 text-sm font-medium focus:ring-2 focus:ring-emerald-500"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="All">Tous les statuts</option>
            <option value="Disponible">Disponible</option>
            <option value="Faible">Stock Faible</option>
            <option value="Rupture">Rupture</option>
          </select>
        </div>
      </div>

      {/* Stock Table */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 border-b border-slate-200">
                <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Produit</th>
                <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">Niveau Actuel</th>
                <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">Statut</th>
                <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-center">Ajustement rapide</th>
                <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Dernier Prix</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filteredProducts.map(p => (
                <tr key={p.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 overflow-hidden border border-slate-200">
                        <img src={p.image_url || 'https://via.placeholder.com/40'} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex flex-col">
                        <span className="text-sm font-bold text-slate-900">{p.name}</span>
                        <span className="text-[11px] text-slate-400 font-mono">#{p.barcode}</span>
                      </div>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className={`text-lg font-black ${p.stock < 5 ? 'text-red-500' : 'text-slate-900'}`}>{p.stock}</span>
                      <span className="text-[10px] text-slate-400 font-bold uppercase">{p.unit || 'Piece'}</span>
                    </div>
                  </td>
                  <td className="p-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-black uppercase ${p.status === 'Disponible' ? 'bg-emerald-50 text-emerald-600' : p.status === 'Faible' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'}`}>
                      {p.status}
                    </span>
                  </td>
                  <td className="p-4 text-center">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => handleStockUpdate(p.id, Math.max(0, p.stock - 1))}
                        className="w-8 h-8 rounded bg-slate-100 text-slate-600 hover:bg-slate-200 transition-all font-bold"
                      >-</button>
                      <button 
                        onClick={() => handleStockUpdate(p.id, p.stock + 1)}
                        className="w-8 h-8 rounded bg-emerald-50 text-emerald-600 hover:bg-emerald-100 transition-all font-bold"
                      >+</button>
                    </div>
                  </td>
                  <td className="p-4 text-right">
                    <span className="text-sm font-bold text-slate-900">{parseFloat(p.price).toFixed(2)} MAD</span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredProducts.length === 0 && (
            <div className="p-20 text-center text-slate-400 font-medium italic">
              Aucun produit ne correspond à votre recherche.
            </div>
          )}
        </div>
      </div>

      {/* Stock Insights */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6">
         <div className="bg-[#131b2e] rounded-xl p-6 text-white shadow-lg relative overflow-hidden">
            <div className="relative z-10">
               <h3 className="text-lg font-bold mb-2">Alerte Réapprovisionnement</h3>
               <p className="text-sm opacity-80 leading-relaxed">
                  Vous avez {products.filter(p => p.status !== 'Disponible').length} articles nécessitant une attention immédiate. Un stock optimisé réduit vos pertes de 15%.
               </p>
            </div>
            <div className="absolute -right-4 -top-4 opacity-10">
               <span className="material-symbols-outlined text-[100px]">inventory</span>
            </div>
         </div>
         <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
               <span className="material-symbols-outlined text-2xl">verified</span>
            </div>
            <div>
               <h3 className="text-sm font-bold text-slate-900">Intégrité du Stock</h3>
               <p className="text-xs text-slate-500">Dernière synchronisation effectuée il y a 5 minutes.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default Stock;
