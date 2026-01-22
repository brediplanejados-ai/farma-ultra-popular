
import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useGlobalCart } from '../App';

const Navigation: React.FC = () => {
  const location = useLocation();
  const { totalItems } = useGlobalCart();

  const navItems = [
    { path: '/', label: 'Início', icon: 'home' },
    { path: '/category/remedios', label: 'Remédios', icon: 'medical_services' },
    { path: '/cart', label: 'Cesta', icon: 'shopping_cart', badge: totalItems },
    { path: '#', label: 'Favoritos', icon: 'favorite_border' },
    { path: '#', label: 'Perfil', icon: 'person_outline' },
  ];

  return (
    <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800 px-6 py-3 flex justify-between items-center z-50 pb-8 rounded-t-3xl shadow-[0_-8px_30px_rgb(0,0,0,0.06)]">
      {navItems.map((item, idx) => {
        const isActive = location.pathname === item.path;
        const isCart = item.label === 'Cesta';

        if (isCart) {
          return (
            <Link key={idx} to={item.path} className="relative -top-4 flex flex-col items-center">
              <div className="bg-primary p-4 rounded-full shadow-lg border-4 border-white dark:border-slate-900 text-white transition-transform active:scale-90">
                <span className="material-icons-round">{item.icon}</span>
                {item.badge > 0 && (
                  <span className="absolute top-0 right-0 bg-secondary text-primary text-[10px] font-black w-5 h-5 flex items-center justify-center rounded-full border-2 border-primary">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className={`text-[10px] font-bold uppercase mt-1 ${isActive ? 'text-primary' : 'text-slate-400'}`}>
                {item.label}
              </span>
            </Link>
          );
        }

        return (
          <Link
            key={idx}
            to={item.path}
            className={`flex flex-col items-center gap-1 transition-colors ${isActive ? 'text-primary' : 'text-slate-400 dark:text-slate-600'}`}
          >
            <span className="material-icons-round">{item.icon}</span>
            <span className="text-[10px] font-bold uppercase">{item.label}</span>
          </Link>
        );
      })}
      {/* iOS indicator bar */}
      <div className="fixed bottom-1 left-1/2 -translate-x-1/2 w-32 h-1 bg-slate-300 dark:bg-slate-700 rounded-full z-50 pointer-events-none"></div>
    </nav>
  );
};

export default Navigation;
