import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import api from '../services/api';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
  });
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const { name, email, password } = formData;

  const onChange = (e) =>
    setFormData({ ...formData, [e.target.name]: e.target.value });

  const onSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post('/register', formData);
      navigate('/login');
    } catch (err) {
      setError(err.response?.data?.message || 'Erreur lors de l\'inscription');
    }
  };

  return (
    <div className="min-h-screen flex flex-col relative antialiased bg-[#f7f9fb] overflow-hidden selection:bg-[#82f5c1]">
      {/* Background Pattern */}
      <div className="moroccan-bg"></div>

      <main className="relative z-10 flex-1 flex flex-col items-center justify-center p-6 w-full max-w-[1440px] mx-auto">
        <div className="w-full max-w-[440px] lhanout-card rounded-xl p-10 sm:p-12 flex flex-col">
          {/* Header Brand */}
          <div className="flex flex-col items-center mb-10">
            <div className="w-16 h-16 bg-black rounded-xl flex items-center justify-center mb-3 shadow-sm border border-gray-200">
              <span className="material-symbols-outlined text-white text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>local_mall</span>
            </div>
            <h1 className="text-[36px] font-black text-black tracking-tighter">LHANOUT</h1>
            <p className="text-sm text-gray-500 mt-1 text-center">
              Créer votre compte commerçant<br/>
              <span className="text-[13px] opacity-80 mt-1 block" dir="rtl">إنشاء حساب التاجر الخاص بك</span>
            </p>
          </div>

          {error && <div className="bg-red-50 text-red-600 p-3 rounded border border-red-100 mb-6 text-sm text-center">{error}</div>}

          {/* Register Form */}
          <form onSubmit={onSubmit} className="flex flex-col gap-6">
            <div>
              <div className="flex justify-between items-end mb-1">
                <label className="text-[14px] font-semibold text-black" htmlFor="name">Nom complet</label>
                <span className="text-[13px] text-gray-500" dir="rtl">الاسم الكامل</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-gray-400 text-[20px]">person</span>
                </div>
                <input
                  className="lhanout-input w-full pl-10 pr-3 font-medium"
                  id="name"
                  name="name"
                  placeholder="Votre nom"
                  value={name}
                  onChange={onChange}
                  required
                  type="text"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-1">
                <label className="text-[14px] font-semibold text-black" htmlFor="email">Adresse e-mail</label>
                <span className="text-[13px] text-gray-500" dir="rtl">البريد الإلكتروني</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-gray-400 text-[20px]">mail</span>
                </div>
                <input
                  className="lhanout-input w-full pl-10 pr-3 font-medium"
                  id="email"
                  name="email"
                  placeholder="contact@lhanout.ma"
                  value={email}
                  onChange={onChange}
                  required
                  type="email"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-end mb-1">
                <label className="text-[14px] font-semibold text-black" htmlFor="password">Mot de passe</label>
                <span className="text-[13px] text-gray-500" dir="rtl">كلمة المرور</span>
              </div>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-gray-400 text-[20px]">lock</span>
                </div>
                <input
                  className="lhanout-input w-full pl-10 pr-3 font-medium"
                  id="password"
                  name="password"
                  placeholder="••••••••"
                  value={password}
                  onChange={onChange}
                  required
                  type="password"
                />
              </div>
            </div>

            <button className="lhanout-btn w-full flex items-center justify-center gap-2" type="submit">
              <span>S'inscrire</span>
              <span className="w-px h-4 bg-white/30 mx-1"></span>
              <span className="text-[14px]" dir="rtl">إنشاء حساب</span>
              <span className="material-symbols-outlined text-[18px]">person_add</span>
            </button>
          </form>

          <div className="mt-8 text-center pt-6 border-t border-gray-100">
            <p className="text-sm text-gray-500">
              Déjà un compte ? 
              <Link className="text-[#006c4a] font-bold hover:underline ml-1" to="/login">Se connecter</Link>
            </p>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="relative z-10 w-full py-6 text-center flex flex-col items-center justify-center gap-1">
        <p className="text-[13px] text-gray-500">© 2024 LHANOUT Management. Tous droits réservés.</p>
        <span className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Version 2.4.1</span>
      </footer>
    </div>
  );
};

export default Register;
