import { useEffect, useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const Entrepot = () => {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [user, setUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const init = async () => {
      try {
        const [userRes, entrepotRes] = await Promise.all([
          api.get('/profile'),
          api.get('/entrepot')
        ]);
        setUser(userRes.data);
        setData(entrepotRes.data);
      } catch (err) {
        navigate('/login');
      } finally {
        setLoading(false);
      }
    };
    init();
  }, [navigate]);

  const filteredData = data.map(famille => ({
    ...famille,
    categories: famille.categories.map(cat => ({
      ...cat,
      products: cat.products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.id.toString().includes(searchTerm)
      )
    })).filter(cat => cat.products.length > 0)
  })).filter(famille => famille.categories.length > 0);

  if (loading) return <div className="min-h-screen bg-[#f7f9fb] flex items-center justify-center text-black font-black text-3xl tracking-tighter">LHANOUT...</div>;

  return (
    <div className="bg-[#f7f9fb] min-h-screen selection:bg-[#82f5c1] font-sans">
      {/* Header */}
      <header className="fixed top-0 right-0 left-0 h-16 flex items-center justify-between px-6 z-40 bg-white border-b border-slate-200 shadow-sm ml-[280px]">
        <div className="flex items-center gap-4 flex-1">
          <span className="text-xl font-black text-slate-900 tracking-tighter uppercase">LHANOUT</span>
          <div className="relative w-96 hidden md:block">
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
            <input 
              className="w-full pl-10 pr-4 py-2 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all placeholder:text-slate-500" 
              placeholder="Rechercher dans tout l'entrepôt..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <Link to="/dashboard" className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors mr-2">
            <span className="material-symbols-outlined">dashboard</span>
          </Link>
          <div className="flex items-center gap-3 pl-2">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-slate-900">{user?.name}</p>
              <p className="text-[10px] text-slate-500 uppercase tracking-wider">Chef d'Entrepôt</p>
            </div>
            <div className="w-10 h-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-bold text-slate-600">
              {user?.name?.charAt(0)}
            </div>
          </div>
        </div>
      </header>

      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-[280px] border-r z-50 border-slate-200 shadow-lg bg-white flex flex-col py-4 px-3">
        <div className="flex items-center gap-3 px-3 mb-8">
          <div className="w-10 h-10 rounded-lg bg-black flex items-center justify-center text-white font-bold text-lg overflow-hidden">
            <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>local_mall</span>
          </div>
          <div className="flex flex-col">
            <span className="text-lg font-bold text-slate-900 tracking-tight leading-tight">LHANOUT Entrepôt</span>
            <span className="text-xs text-slate-500 font-normal">Vue d'ensemble</span>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto space-y-1">
          <Link to="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all">
            <span className="material-symbols-outlined">dashboard</span>
            Tableau de bord
          </Link>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-emerald-50 text-emerald-700 border-r-4 border-emerald-600 font-bold">
            <span className="material-symbols-outlined icon-fill" style={{ fontVariationSettings: "'FILL' 1" }}>warehouse</span>
            Entrepôt
          </div>
          <Link to="/add-product" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-600 hover:text-slate-900 hover:bg-slate-50 transition-all">
            <span className="material-symbols-outlined">add_circle</span>
            Ajouter Produit
          </Link>
        </nav>

        <div className="mt-auto pt-4 border-t border-slate-100">
          <Link to="/login" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-slate-400 hover:text-slate-900 transition-all">
            <span className="material-symbols-outlined">logout</span>
            Déconnexion
          </Link>
        </div>
      </aside>

      {/* Main Content */}
      <main className="ml-[280px] pt-16 min-h-screen">
        <div className="max-w-[1440px] mx-auto p-10 space-y-12">
          {/* Page Intro */}
          <div className="flex justify-between items-end border-b border-slate-200 pb-8">
            <div>
              <h1 className="text-[42px] font-black text-slate-900 tracking-tighter leading-none">VUE GÉNÉRALE STOCK</h1>
              <p className="text-slate-500 mt-2 text-lg">Consultez l'intégralité de votre catalogue structuré en temps réel.</p>
            </div>
            <div className="text-right">
               <span className="text-[11px] font-black text-slate-400 uppercase tracking-[0.2em]">Localisation</span>
               <p className="text-sm font-bold text-slate-900">Magasin Central, Casablanca</p>
            </div>
          </div>

          {filteredData.length === 0 ? (
            <div className="py-40 text-center">
              <span className="material-symbols-outlined text-6xl text-slate-200 mb-4">search_off</span>
              <p className="text-slate-400 text-xl font-medium italic">Aucun article ne correspond à votre recherche.</p>
            </div>
          ) : (
            <div className="space-y-20">
              {filteredData.map(famille => (
                <section key={famille.id} className="space-y-10 animate-in slide-in-from-bottom-4 duration-700">
                  {/* Famille Header */}
                  <div className="flex items-center gap-6 group">
                    <div className="w-24 h-24 rounded-[32px] overflow-hidden border-4 border-white shadow-2xl rotate-3 group-hover:rotate-0 transition-transform duration-500 bg-slate-100">
                       <img src={famille.image || 'https://via.placeholder.com/150'} className="w-full h-full object-cover" alt={famille.name} />
                    </div>
                    <div>
                       <div className="flex items-center gap-3">
                         <h2 className="text-[32px] font-black text-slate-900 uppercase tracking-tight">{famille.name}</h2>
                         <span className="text-[13px] text-slate-400 font-medium" dir="rtl">فصيلة</span>
                       </div>
                       <div className="h-1.5 w-16 bg-black mt-2 rounded-full"></div>
                    </div>
                  </div>

                  {/* Categories Loop */}
                  <div className="grid gap-12 pl-6 border-l-2 border-slate-100 ml-12">
                    {famille.categories.map(category => (
                      <div key={category.id} className="space-y-6">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-full border border-slate-200 shadow-sm">
                             <span className="material-symbols-outlined text-[#006c4a] text-lg">category</span>
                             <h3 className="text-[15px] font-black text-slate-900 uppercase tracking-wider">{category.name}</h3>
                             <span className="w-1.5 h-1.5 rounded-full bg-slate-300 mx-2"></span>
                             <span className="text-[12px] text-slate-500 font-bold">{category.products.length} ARTICLES</span>
                          </div>
                          <div className="h-px flex-1 bg-slate-100 mx-6"></div>
                          <span className="text-[12px] text-slate-400 font-medium uppercase" dir="rtl">الفئة: {category.name}</span>
                        </div>

                        {/* Products Grid */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-6">
                          {category.products.map(product => (
                            <div key={product.id} className="bg-white border border-slate-200 rounded-[24px] p-2 hover:shadow-2xl hover:border-[#006c4a] transition-all group/card relative">
                              <div className="aspect-[4/5] rounded-[20px] overflow-hidden relative bg-slate-50">
                                 <img src={product.image_url || 'https://via.placeholder.com/300'} className="w-full h-full object-cover group-hover/card:scale-110 transition-transform duration-700" alt={product.name} />
                                 <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity duration-300"></div>
                                 <div className="absolute bottom-4 left-4 right-4 translate-y-4 opacity-0 group-hover/card:translate-y-0 group-hover/card:opacity-100 transition-all duration-300">
                                    <button className="w-full bg-white text-black py-2 rounded-xl font-bold text-sm shadow-xl">Voir Détails</button>
                                 </div>
                                 <div className="absolute top-4 right-4">
                                   <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg shadow-lg border-2 ${
                                     product.status === 'Disponible' ? 'bg-white text-emerald-600 border-emerald-500/20' : 
                                     product.status === 'Faible' ? 'bg-white text-orange-600 border-orange-500/20' : 
                                     'bg-white text-red-600 border-red-500/20'
                                   }`}>
                                     {product.status}
                                   </span>
                                 </div>
                              </div>
                              <div className="p-4 space-y-2">
                                 <h4 className="text-slate-900 font-bold text-base truncate">{product.name}</h4>
                                 <div className="flex justify-between items-end">
                                    <div className="flex flex-col">
                                       <span className="text-[11px] font-bold text-slate-400 uppercase tracking-widest">STOCK: {product.stock} {product.unit || 'Pcs'}</span>
                                       <p className="text-xl font-black text-black">{parseFloat(product.price).toFixed(2)} <span className="text-[10px] font-bold">DH</span></p>
                                    </div>
                                    <div className="w-10 h-10 rounded-xl bg-slate-50 flex items-center justify-center text-slate-300 group-hover/card:bg-[#006c4a] group-hover/card:text-white transition-all">
                                       <span className="material-symbols-outlined text-[20px]">inventory</span>
                                    </div>
                                 </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Entrepot;
