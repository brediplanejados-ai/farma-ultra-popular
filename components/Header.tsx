import React, { useState } from 'react';
import { Search, ShoppingCart, ShoppingBag, User, Menu, MapPin, ChevronDown, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Header: React.FC = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    React.useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <header className="w-full bg-white sticky top-0 z-50 shadow-sm">
            {/* Top Bar - Desktop Only */}
            <div className="hidden lg:block bg-white py-6">
                <div className="container flex items-center justify-between gap-12 px-4">
                    {/* Logo */}
                    <Link to="/" className="flex items-center">
                        <img
                            src="/logo.png"
                            alt="Farma Ultra Popular"
                            className="h-10 lg:h-12 w-auto object-contain"
                            onError={(e) => {
                                // If local logo fails, try the Drogasil one as fallback or show text
                                e.currentTarget.src = "https://static.drogasil.com.br/static-rd/logo-drogasil-red.svg";
                            }}
                        />
                    </Link>

                    {/* Search Bar - Wider and gray background */}
                    <div className="flex-grow max-w-[50%] relative">
                        <div className="flex items-center bg-[#EDEDED] rounded-full px-6 py-3 transition-all focus-within:bg-white border border-transparent focus-within:border-gray-200">
                            <input
                                type="text"
                                placeholder="Buscar na Drogasil"
                                className="bg-transparent w-full outline-none text-sm text-gray-700 placeholder-gray-500"
                            />
                            <Search className="text-gray-900 w-5 h-5 cursor-pointer" strokeWidth={3} />
                        </div>
                    </div>

                    {/* User, Orders & Cart */}
                    <div className="flex items-center gap-10">
                        <div className="flex items-center gap-3 cursor-pointer group">
                            <User className="w-6 h-6 text-primary" strokeWidth={1.5} />
                            <div className="text-[11px] leading-tight">
                                <p className="text-gray-500">Boas-vindas!</p>
                                <p className="font-bold text-gray-800">Entrar ou cadastrar</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 cursor-pointer group">
                            <ShoppingBag className="w-6 h-6 text-primary" strokeWidth={1.5} />
                            <div className="text-[11px] leading-tight">
                                <p className="text-gray-500 font-medium">Acompanhar</p>
                                <p className="font-bold text-gray-800">pedidos</p>
                            </div>
                        </div>

                        <Link to="/cart" className="flex items-center gap-3 group border-l pl-10 border-gray-100">
                            <div className="relative">
                                <ShoppingCart className="w-7 h-7 text-primary" strokeWidth={1.5} />
                            </div>
                            <div className="text-[11px] leading-tight">
                                <p className="text-gray-500">Cesta</p>
                                <p className="font-bold text-gray-800 text-sm">R$ 0,00</p>
                            </div>
                        </Link>
                    </div>
                </div>
            </div>

            {/* Nav Bar - Desktop only */}
            <div className={`hidden lg:block bg-white transition-all duration-500 ease-in-out origin-top overflow-hidden border-t border-gray-50 ${isScrolled ? 'max-h-0 py-0 opacity-0 -translate-y-full border-t-0' : 'max-h-20 py-3 opacity-100 translate-y-0'}`}>
                <div className="container flex items-center px-4">
                    <button className="flex items-center gap-2 text-xs font-bold text-gray-800 hover:text-primary mr-10">
                        <MapPin className="w-4 h-4 text-gray-400 font-normal" />
                        Insira seu CEP
                    </button>

                    <div className="h-6 w-px bg-gray-200 mr-10"></div>

                    <div className="flex items-center gap-10 flex-grow">
                        <button className="flex items-center gap-2 text-[11px] font-bold text-gray-800 hover:text-primary uppercase tracking-tight">
                            <Menu className="w-5 h-5" />
                            Todas as categorias
                        </button>
                        <nav className="flex items-center gap-10">
                            {['Farmácias', 'Blog', 'Serviços de saúde', 'Descontos e benefícios', 'Lojas parceiras'].map((item) => (
                                <Link key={item} to="#" className="text-[11px] font-bold text-gray-500 hover:text-primary transition-colors tracking-tight">
                                    {item}
                                </Link>
                            ))}
                        </nav>
                    </div>

                    <button className="bg-primary hover:bg-primary-hover text-white text-[11px] font-black italic uppercase tracking-tighter px-8 py-3 rounded-full shadow-lg shadow-red-100">
                        Exibir descontos Univers
                    </button>
                </div>
            </div>

            {/* Mobile Header */}
            <div className="lg:hidden container py-3 flex items-center justify-between gap-4 px-4">
                <button onClick={() => setIsMenuOpen(true)}>
                    <Menu className="w-6 h-6 text-gray-700" />
                </button>

                <Link to="/" className="flex items-center">
                    <img src="/logo.png" alt="Farma Ultra Popular" className="h-8" />
                </Link>

                <div className="flex items-center gap-4">
                    <Search className="w-6 h-6 text-gray-700" />
                    <Link to="/cart" className="relative">
                        <ShoppingCart className="w-6 h-6 text-primary" />
                    </Link>
                </div>
            </div>

            {/* Mobile Menu Drawer Overlay */}
            {isMenuOpen && (
                <div className="fixed inset-0 bg-black/50 z-[100] lg:hidden">
                    <div className="w-4/5 max-sm h-full bg-white flex flex-col animate-slide-in">
                        <div className="p-4 border-b flex justify-between items-center">
                            <h2 className="font-bold">Menu</h2>
                            <button onClick={() => setIsMenuOpen(false)}>
                                <X className="w-6 h-6" />
                            </button>
                        </div>
                        <div className="flex-grow overflow-y-auto p-4 space-y-4">
                            <div className="bg-gray-50 p-4 rounded-lg text-xs">
                                <p className="text-gray-500">Olá, bem-vindo!</p>
                                <p className="font-bold text-primary text-sm">Entrar ou criar conta</p>
                            </div>
                            <nav className="space-y-4">
                                {['Categorias', 'Ofertas', 'Nossas Lojas', 'Meus Pedidos', 'Atendimento'].map((item) => (
                                    <Link key={item} to="#" className="block py-2 border-b border-gray-100 text-gray-700 font-medium">
                                        {item}
                                    </Link>
                                ))}
                            </nav>
                        </div>
                    </div>
                </div>
            )}

            {/* Mobile CEP Bar Overlay */}
            <div className="lg:hidden bg-gray-50 py-2 border-t">
                <div className="container flex items-center gap-2 text-xs text-gray-600 px-4">
                    <MapPin className="w-3.5 h-3.5 text-primary" />
                    <span className="font-bold">Insira seu CEP</span>
                    <ChevronDown className="w-3.5 h-3.5 ml-auto" />
                </div>
            </div>

            <style>{`
        @keyframes slide-in {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-in {
          animation: slide-in 0.3s ease-out;
        }
      `}</style>
        </header>
    );
};

export default Header;
