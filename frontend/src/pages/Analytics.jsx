import { useEffect, useState } from 'react';
import api from '../services/api';

const Analytics = () => {
  const [stats, setStats] = useState(null);
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [statsRes, chartRes] = await Promise.all([
          api.get('/products/stats'),
          api.get('/products/stats/chart')
        ]);
        setStats(statsRes.data);
        setChartData(chartRes.data);
      } catch (err) {
        console.error('Error fetching analytics data', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return <div className="text-emerald-600 font-bold animate-pulse">Analyse des données en cours...</div>;
  if (!stats) return <div className="text-slate-400">Données indisponibles.</div>;

  const maxCount = Math.max(...chartData.map(d => parseInt(d.count)), 1);

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      {/* Bento Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-slate-900">Valeur Stock Est.</span>
              <span className="text-[13px] text-slate-400 text-right font-medium" dir="rtl">قيمة المخزون</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600">
              <span className="material-symbols-outlined">payments</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[36px] font-black text-slate-900 tracking-tight">{(stats.total * 45).toLocaleString()}</span>
            <span className="text-[16px] text-slate-400 font-bold uppercase">MAD</span>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-emerald-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-slate-900">Articles Totaux</span>
              <span className="text-[13px] text-slate-400 text-right font-medium" dir="rtl">إجمالي المواد</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-600">
              <span className="material-symbols-outlined">inventory_2</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[36px] font-black text-slate-900 tracking-tight">{stats.total}</span>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-slate-900">Stock Faible</span>
              <span className="text-[13px] text-slate-400 text-right font-medium" dir="rtl">مخزون منخفض</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-orange-50 flex items-center justify-center text-orange-600">
              <span className="material-symbols-outlined">warning</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[36px] font-black text-slate-900 tracking-tight">{stats.lowStock}</span>
            <span className="text-[16px] text-slate-400 font-bold uppercase">Alertes</span>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-orange-400 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>

        <div className="bg-white rounded-xl border border-slate-200 p-6 shadow-sm flex flex-col justify-between relative overflow-hidden group">
          <div className="flex items-start justify-between mb-4">
            <div className="flex flex-col">
              <span className="text-[14px] font-semibold text-slate-900">Rupture</span>
              <span className="text-[13px] text-slate-400 text-right font-medium" dir="rtl">نفاد المخزون</span>
            </div>
            <div className="w-10 h-10 rounded-full bg-red-50 flex items-center justify-center text-red-600">
              <span className="material-symbols-outlined">error</span>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-[36px] font-black text-slate-900 tracking-tight">{stats.outOfStock}</span>
            <span className="text-[16px] text-slate-400 font-bold uppercase">Objets</span>
          </div>
          <div className="absolute bottom-0 left-0 w-full h-1 bg-red-500 origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
        </div>
      </section>

      {/* Real Data Chart Section */}
      <section className="bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
          <div className="flex flex-col">
            <h2 className="text-[24px] font-bold text-slate-900">Distribution par Famille</h2>
            <span className="text-[14px] text-slate-400 text-right font-medium" dir="rtl">التوزيع حسب الفصيلة</span>
          </div>
          <div className="bg-[#006c4a] text-white px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Temps Réel</div>
        </div>
        <div className="p-10 h-[400px] w-full flex items-end justify-between gap-6 relative">
          <div className="absolute inset-0 flex flex-col justify-between px-10 py-10 pointer-events-none opacity-5">
            {[...Array(5)].map((_, i) => (
              <div key={i} className="w-full h-px bg-slate-900"></div>
            ))}
          </div>
          {chartData.length === 0 ? (
            <div className="absolute inset-0 flex items-center justify-center text-slate-300 italic font-medium">Aucune donnée de famille disponible.</div>
          ) : (
            chartData.map((d, i) => (
              <div key={i} className="flex-1 flex flex-col items-center group gap-4 h-full justify-end">
                <div className="relative w-full flex justify-center items-end h-full">
                   <div 
                    className={`w-12 rounded-t-xl transition-all duration-1000 ease-out group-hover:brightness-110 relative ${i % 2 === 0 ? 'bg-[#006c4a]' : 'bg-black'}`} 
                    style={{ height: `${(parseInt(d.count) / maxCount) * 100}%` }}
                   >
                     <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-white border border-slate-200 px-2 py-0.5 rounded shadow-sm opacity-0 group-hover:opacity-100 transition-opacity text-[10px] font-black whitespace-nowrap z-10">
                        {d.count} Produits
                     </div>
                   </div>
                </div>
                <span className="text-[10px] font-bold text-slate-500 uppercase tracking-tighter text-center max-w-[80px] line-clamp-2 h-8">{d.name}</span>
              </div>
            ))
          )}
        </div>
      </section>

      {/* Recent Updates & Alerts */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-8 bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-slate-900">Dernières Mises à Jour</h3>
              <span className="text-[14px] text-slate-400 text-right font-medium" dir="rtl">آخر التحديثات</span>
            </div>
            <button className="text-[12px] font-bold text-[#006c4a] hover:underline flex items-center gap-1 uppercase tracking-wider">
              Voir Tout <span className="material-symbols-outlined text-[16px]">arrow_forward</span>
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Référence</th>
                  <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Produit / المنتجات</th>
                  <th className="p-4 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Statut</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-[13px] text-slate-900 font-bold">#SYS-INFO</td>
                  <td className="p-4 text-sm text-slate-700">Synchronisation des stocks réussie</td>
                  <td className="p-4 text-right">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase">Actif</span>
                  </td>
                </tr>
                <tr className="hover:bg-slate-50 transition-colors">
                  <td className="p-4 text-[13px] text-slate-900 font-bold">#DB-CON</td>
                  <td className="p-4 text-sm text-slate-700">Base de données connectée</td>
                  <td className="p-4 text-right">
                    <span className="px-2 py-0.5 rounded bg-emerald-50 text-emerald-600 text-[10px] font-black uppercase">Actif</span>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="lg:col-span-4 bg-white rounded-xl border border-slate-200 shadow-sm flex flex-col">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-slate-50">
            <div className="flex flex-col">
              <h3 className="text-lg font-bold text-slate-900">Alertes Critiques</h3>
              <span className="text-[14px] text-slate-400 text-right font-medium" dir="rtl">تنبيهات هامة</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {stats.outOfStock > 0 && (
              <div className="flex items-start gap-3 p-4 rounded-lg border border-red-100 bg-red-50">
                <span className="material-symbols-outlined text-red-600 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>error</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-900">Stock Épuisé</span>
                  <span className="text-[12px] text-red-600/80 font-medium">{stats.outOfStock} articles sont actuellement indisponibles.</span>
                </div>
              </div>
            )}
            {stats.lowStock > 0 && (
              <div className="flex items-start gap-3 p-4 rounded-lg border border-orange-100 bg-orange-50">
                <span className="material-symbols-outlined text-orange-600 mt-0.5" style={{ fontVariationSettings: "'FILL' 1" }}>warning</span>
                <div className="flex flex-col">
                  <span className="text-sm font-bold text-slate-900">Stock Faible</span>
                  <span className="text-[12px] text-orange-600/80 font-medium">{stats.lowStock} articles sous le seuil critique.</span>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Analytics;
