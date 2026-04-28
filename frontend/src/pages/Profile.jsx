import { useEffect, useState } from 'react';
import api from '../services/api';

const Profile = () => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '' });
  const [message, setMessage] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const res = await api.get('/profile');
        setUser(res.data);
        setFormData({ name: res.data.name, email: res.data.email });
      } catch (err) {
        console.error('Error fetching profile', err);
      } finally {
        setLoading(false);
      }
    };
    fetchProfile();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.put('/profile', formData);
      setUser(res.data);
      setMessage('Profil mis à jour avec succès !');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      alert('Erreur lors de la mise à jour du profil');
    }
  };

  if (loading) return <div className="text-emerald-600 font-bold animate-pulse p-10 text-xl">Accès sécurisé au profil...</div>;

  return (
    <div className="max-w-2xl mx-auto space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="flex items-center gap-8 border-b border-slate-200 pb-10">
         <div className="w-24 h-24 rounded-full bg-black flex items-center justify-center text-white text-4xl font-black shadow-2xl">
            {user?.name?.charAt(0)}
         </div>
         <div>
            <h1 className="text-[36px] font-black text-slate-900 tracking-tighter leading-tight uppercase">{user?.name}</h1>
            <p className="text-slate-500 font-medium italic">Administrateur du système LHANOUT</p>
         </div>
      </div>

      <div className="bg-white rounded-[32px] border border-slate-200 p-10 shadow-sm relative overflow-hidden">
         <h2 className="text-xl font-black text-slate-900 uppercase tracking-tight mb-8">Informations de Compte</h2>
         
         <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="space-y-2">
               <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Nom Complet</label>
               <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">person</span>
                  <input 
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:ring-2 focus:ring-[#006c4a] transition-all" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    required
                  />
               </div>
            </div>

            <div className="space-y-2">
               <label className="text-[11px] font-black text-slate-400 uppercase tracking-widest ml-1">Adresse Email</label>
               <div className="relative">
                  <span className="material-symbols-outlined absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">mail</span>
                  <input 
                    type="email"
                    className="w-full bg-slate-50 border border-slate-200 rounded-2xl py-4 pl-12 pr-4 text-slate-900 focus:ring-2 focus:ring-[#006c4a] transition-all" 
                    value={formData.email}
                    onChange={e => setFormData({...formData, email: e.target.value})}
                    required
                  />
               </div>
            </div>

            {message && (
               <div className="bg-emerald-50 text-emerald-600 px-4 py-3 rounded-xl text-sm font-bold animate-in fade-in zoom-in-95">
                  {message}
               </div>
            )}

            <button type="submit" className="w-full bg-black text-white py-4 rounded-2xl font-black uppercase tracking-widest hover:opacity-90 shadow-xl active:scale-[0.98] transition-all mt-4">
               Mettre à jour mon profil
            </button>
         </form>

         <div className="absolute -right-10 -top-10 opacity-5 pointer-events-none">
            <span className="material-symbols-outlined text-[200px]">verified_user</span>
         </div>
      </div>

      <div className="p-8 bg-slate-50 border border-slate-200 rounded-[32px] flex items-center justify-between">
         <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-white border border-slate-200 flex items-center justify-center text-slate-400">
               <span className="material-symbols-outlined">shield</span>
            </div>
            <div>
               <p className="text-sm font-bold text-slate-900">Sécurité du Compte</p>
               <p className="text-xs text-slate-500 font-medium">Votre mot de passe est crypté en AES-256.</p>
            </div>
         </div>
         <button className="text-sm font-black text-[#006c4a] hover:underline uppercase tracking-wider">Changer le mot de passe</button>
      </div>
    </div>
  );
};

export default Profile;
