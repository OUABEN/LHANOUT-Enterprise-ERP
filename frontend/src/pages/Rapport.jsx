import { useEffect, useState } from 'react';
import api from '../services/api';

const Rapport = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchReport = async () => {
      try {
        const res = await api.get('/products/report');
        setData(res.data);
      } catch (err) {
        console.error('Error fetching report', err);
      } finally {
        setLoading(false);
      }
    };
    fetchReport();
  }, []);

  if (loading) return <div className="text-[#006c4a] font-black animate-pulse text-2xl p-10">Génération du Rapport Exécutif...</div>;
  if (!data) return <div className="p-10 text-slate-400 font-medium">Erreur lors du chargement des données du rapport.</div>;

  const totalValuation = data.valuation.reduce((sum, item) => sum + parseFloat(item.total_value || 0), 0);

  return (
    <div className="space-y-12 animate-in fade-in slide-in-from-top-4 duration-700">
      {/* Header Rapport */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 border-b border-slate-200 pb-10">
        <div>
          <h1 className="text-[48px] font-black text-slate-900 tracking-tighter leading-none">RAPPORT D'INVENTAIRE</h1>
          <p className="text-slate-500 mt-3 text-lg font-medium">Analyse consolidée de la valeur et de l'état du stock - {new Date().toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}</p>
        </div>
        <div className="flex gap-3">
          <button onClick={() => window.print()} className="bg-white border-2 border-slate-900 text-slate-900 px-6 py-3 rounded-xl font-black text-sm hover:bg-slate-50 transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">print</span>
            IMPRIMER
          </button>
          <button className="bg-black text-white px-6 py-3 rounded-xl font-black text-sm hover:opacity-90 shadow-xl transition-all flex items-center gap-2">
            <span className="material-symbols-outlined text-[20px]">download</span>
            EXPORTER PDF
          </button>
        </div>
      </div>

      {/* Global Valuation Card */}
      <div className="bg-[#131b2e] rounded-[32px] p-10 text-white shadow-2xl relative overflow-hidden group">
         <div className="relative z-10">
            <span className="text-[12px] font-black text-slate-400 uppercase tracking-[0.3em] mb-4 block">Valeur Totale du Magasin</span>
            <div className="flex items-baseline gap-3">
               <span className="text-[64px] font-black tracking-tighter leading-none">{totalValuation.toLocaleString('fr-FR', { minimumFractionDigits: 2 })}</span>
               <span className="text-2xl font-bold text-[#82f5c1]">DH</span>
            </div>
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-white/10 pt-8">
               <div>
                  <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest mb-1">Articles Actifs</p>
                  <p className="text-xl font-bold">542 Unités</p>
               </div>
               <div>
                  <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest mb-1">Marge Est. Moyenne</p>
                  <p className="text-xl font-bold text-[#82f5c1]">24.5%</p>
               </div>
               <div>
                  <p className="text-slate-500 text-[11px] font-black uppercase tracking-widest mb-1">Rotation de Stock</p>
                  <p className="text-xl font-bold">12.2x / an</p>
               </div>
            </div>
         </div>
         <div className="absolute -right-20 -bottom-20 opacity-5 pointer-events-none transition-transform duration-1000 group-hover:scale-110">
            <span className="material-symbols-outlined text-[400px]">finance</span>
         </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
         {/* Valuation by Famille Table */}
         <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Valorisation par Famille</h3>
               <span className="material-symbols-outlined text-slate-300">bar_chart</span>
            </div>
            <div className="space-y-6">
               {data.valuation.map((v, i) => (
                  <div key={i} className="space-y-2">
                     <div className="flex justify-between items-end">
                        <span className="text-sm font-bold text-slate-700 uppercase tracking-wide">{v.name}</span>
                        <span className="text-sm font-black text-slate-900">{parseFloat(v.total_value).toLocaleString('fr-FR')} DH</span>
                     </div>
                     <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
                        <div 
                          className="h-full bg-black rounded-full transition-all duration-1000" 
                          style={{ width: `${(parseFloat(v.total_value) / totalValuation) * 100}%` }}
                        ></div>
                     </div>
                  </div>
               ))}
            </div>
         </div>

         {/* Stock Volume Table */}
         <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
            <div className="flex items-center justify-between mb-8">
               <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Top Volumes Stock</h3>
               <span className="material-symbols-outlined text-slate-300">inventory</span>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left">
                  <thead className="border-b border-slate-100">
                     <tr>
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Produit</th>
                        <th className="pb-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Quantité</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50">
                     {data.stock.map((s, i) => (
                        <tr key={i}>
                           <td className="py-4 text-sm font-bold text-slate-800">{s.name}</td>
                           <td className="py-4 text-right">
                              <span className="text-sm font-black text-black">{s.stock}</span>
                              <span className="text-[10px] text-slate-400 font-bold ml-1 uppercase">{s.unit}</span>
                           </td>
                        </tr>
                     ))}
                  </tbody>
               </table>
            </div>
         </div>
      </div>

      {/* Expensive Products Section */}
      <div className="bg-white border border-slate-200 rounded-[32px] p-8 shadow-sm">
         <div className="flex items-center justify-between mb-8">
            <h3 className="text-xl font-black text-slate-900 uppercase tracking-tight">Articles Haute Valeur Unitaire</h3>
            <span className="material-symbols-outlined text-slate-300">diamond</span>
         </div>
         <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {data.expensive.map((e, i) => (
               <div key={i} className="p-6 bg-slate-50 rounded-2xl border border-slate-100 hover:border-black transition-all group">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-2 block">Premium Item</span>
                  <h4 className="font-bold text-slate-900 text-sm truncate mb-4">{e.name}</h4>
                  <div className="flex flex-col">
                     <span className="text-xl font-black text-black">{parseFloat(e.price).toLocaleString()} DH</span>
                     <span className="text-[11px] text-slate-500 font-medium">Stock: {e.stock} {e.unit}</span>
                  </div>
               </div>
            ))}
         </div>
      </div>

      {/* Report Footer */}
      <div className="py-10 text-center border-t border-slate-100">
         <p className="text-[11px] font-black text-slate-400 uppercase tracking-[0.4em]">Système LHANOUT © 2026 - Rapport de Performance Automatisé</p>
      </div>
    </div>
  );
};

export default Rapport;
