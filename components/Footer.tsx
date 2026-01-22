
import React from 'react';
import { Facebook, Instagram, Youtube, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-white border-t border-gray-200 pt-12 pb-8">
            <div className="container">
                {/* Main Footer Links */}
                <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider">Institucional</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-primary">Sobre o Grupo</a></li>
                            <li><a href="#" className="hover:text-primary">Nossas Farmácias</a></li>
                            <li><a href="#" className="hover:text-primary">Trabalhe Conosco</a></li>
                            <li><a href="#" className="hover:text-primary">Blog</a></li>
                            <li><a href="#" className="hover:text-primary">Investidores</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider">Ajuda</h3>
                        <ul className="space-y-2 text-sm text-gray-600">
                            <li><a href="#" className="hover:text-primary">Central de Atendimento</a></li>
                            <li><a href="#" className="hover:text-primary">Trocas e Devoluções</a></li>
                            <li><a href="#" className="hover:text-primary">Como Comprar</a></li>
                            <li><a href="#" className="hover:text-primary">Prazo de Entrega</a></li>
                            <li><a href="#" className="hover:text-primary">Pagamentos</a></li>
                        </ul>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider">Nossos Apps</h3>
                        <p className="text-xs text-gray-500 mb-4">Baixe agora e ganhe descontos exclusivos!</p>
                        <div className="flex gap-2">
                            <div className="w-24 h-8 bg-black rounded flex items-center justify-center text-white text-[10px] font-bold">App Store</div>
                            <div className="w-24 h-8 bg-black rounded flex items-center justify-center text-white text-[10px] font-bold">Google Play</div>
                        </div>
                    </div>
                    <div>
                        <h3 className="font-bold text-gray-800 mb-4 text-sm uppercase tracking-wider">Redes Sociais</h3>
                        <div className="flex gap-4">
                            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                                <Facebook className="w-5 h-5 text-gray-600" />
                            </a>
                            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                                <Instagram className="w-5 h-5 text-gray-600" />
                            </a>
                            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                                <Youtube className="w-5 h-5 text-gray-600" />
                            </a>
                            <a href="#" className="p-2 bg-gray-100 rounded-full hover:bg-gray-200 transition-colors">
                                <Twitter className="w-5 h-5 text-gray-600" />
                            </a>
                        </div>
                    </div>
                </div>

                {/* Brand Bar */}
                <div className="flex flex-col lg:flex-row items-center justify-between border-t border-gray-100 py-8 gap-4">
                    <h1 className="text-primary text-2xl font-black tracking-tighter uppercase italic opacity-50">
                        Farma<span className="text-slate-800">Ultra</span>
                    </h1>
                    <div className="text-[10px] text-gray-400 text-center lg:text-right max-w-2xl">
                        Farma Ultra Popular LTDA | CNPJ: 00.000.000/0000-00 | Rua Exemplo, 123 - Centro - São Paulo/SP - CEP: 01234-567 | Farmacêutico Responsável: Dr. Exemplo - CRF: 12345
                    </div>
                </div>

                {/* Legal */}
                <div className="bg-gray-50 -mx-4 px-4 py-6 text-[10px] text-gray-500 text-center">
                    <p>Preços e condições de pagamento exclusivos para compras via internet. Os preços anunciados neste site ou via e-mail marketing podem sofrer alterações sem prévio aviso. A Drogaria se reserva o direito de corrigir eventuais erros de digitação.</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
