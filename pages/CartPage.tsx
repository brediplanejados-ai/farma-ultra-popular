
import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, ArrowLeft, Trash2, Plus, Minus, ShieldCheck, Truck, ChevronRight } from 'lucide-react';

const CartPage: React.FC = () => {
  // Static state for demonstration since we are focusing on UI replication
  const cartItems = [
    { id: 1, name: 'Protetor Solar Facial Anthelios XL FPS 60 50g', price: 89.90, image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=200', quantity: 1, brand: 'La Roche-Posay' },
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const deliveryFee = 0; // Grátis para o exemplo

  if (cartItems.length === 0) {
    return (
      <div className="container py-20 flex-center flex-col text-center space-y-8">
        <div className="w-32 h-32 bg-gray-50 rounded-full flex-center text-gray-200">
          <ShoppingBag className="w-16 h-16" />
        </div>
        <div className="space-y-2">
          <h2 className="text-3xl font-black text-gray-800 uppercase italic tracking-tighter">Sua cesta está vazia</h2>
          <p className="text-gray-500 max-w-sm mx-auto">Navegue pelas nossas categorias e encontre o que há de melhor em saúde e beleza.</p>
        </div>
        <Link to="/" className="bg-primary hover:bg-primary-hover text-white px-12 py-4 rounded-full font-black uppercase italic tracking-tighter shadow-xl shadow-red-200 transition-all hover:scale-105 active:scale-95">
          Ver Produtos
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen pb-20">
      {/* Header Cart Section */}
      <div className="bg-white py-8 border-b border-gray-100 mb-8">
        <div className="container">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-black text-gray-800 uppercase italic tracking-tighter">
              Minha <span className="text-primary italic">Cesta</span>
            </h1>
            <Link to="/" className="flex items-center gap-2 text-primary font-bold hover:underline transition-all">
              <ArrowLeft className="w-4 h-4" />
              Continuar comprando
            </Link>
          </div>
        </div>
      </div>

      <div className="container">
        <div className="flex flex-col xl:flex-row gap-12">
          {/* Items List */}
          <div className="flex-grow space-y-6">
            {cartItems.map((item) => (
              <div key={item.id} className="bg-white rounded-3xl p-6 lg:p-8 border border-gray-100 shadow-sm flex flex-col md:flex-row gap-8 relative items-center">
                <div className="w-32 h-32 flex-shrink-0 flex-center bg-gray-50 rounded-2xl p-4">
                  <img src={item.image} alt={item.name} className="w-full h-full object-contain" />
                </div>

                <div className="flex-grow space-y-2 text-center md:text-left">
                  <p className="text-[10px] font-black text-primary uppercase tracking-widest italic">{item.brand}</p>
                  <h3 className="text-lg font-bold text-gray-800 leading-tight">{item.name}</h3>
                  <p className="text-xs text-green-600 font-bold flex items-center justify-center md:justify-start gap-1">
                    <Truck className="w-3.5 h-3.5" />
                    Entrega super rápida disponível
                  </p>
                </div>

                <div className="flex items-center border border-gray-200 rounded-full px-3 py-1.5 gap-4 bg-white">
                  <button className="text-gray-400 hover:text-primary"><Minus className="w-4 h-4" /></button>
                  <span className="font-bold w-4 text-center">{item.quantity}</span>
                  <button className="text-gray-400 hover:text-primary"><Plus className="w-4 h-4" /></button>
                </div>

                <div className="text-center md:text-right min-w-[120px]">
                  <p className="text-xl font-black text-primary italic">R$ {(item.price * item.quantity).toFixed(2)}</p>
                  <p className="text-[10px] text-gray-400">R$ {item.price.toFixed(2)} / unidade</p>
                </div>

                <button className="absolute top-4 right-4 text-gray-300 hover:text-red-500 transition-colors">
                  <Trash2 className="w-5 h-5" />
                </button>
              </div>
            ))}

            {/* Security Notice */}
            <div className="flex items-center justify-center gap-8 py-8 opacity-50 grayscale">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Site Seguro</span>
              </div>
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5" />
                <span className="text-[10px] font-bold uppercase tracking-widest">Entrega Garantida</span>
              </div>
            </div>
          </div>

          {/* Checkout Sidebar */}
          <div className="xl:w-96 space-y-6">
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-xl space-y-8 sticky top-32">
              <h2 className="text-xl font-black text-gray-800 uppercase italic tracking-tighter pb-4 border-b border-gray-100">Resumo do Pedido</h2>

              <div className="space-y-4">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Subtotal</span>
                  <span className="font-bold text-gray-700">R$ {subtotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-500">Frete</span>
                  <span className="font-bold text-green-600">GRÁTIS</span>
                </div>
                <div className="flex justify-between items-center bg-gray-50 p-4 rounded-2xl mt-4">
                  <span className="font-bold text-gray-800">Total</span>
                  <span className="text-2xl font-black text-primary italic">R$ {subtotal.toFixed(2)}</span>
                </div>
              </div>

              <div className="space-y-4">
                <button className="w-full bg-primary hover:bg-primary-hover text-white py-5 rounded-2xl font-black uppercase italic tracking-tighter shadow-xl shadow-red-200 transition-all hover:-translate-y-1 active:scale-95 flex items-center justify-center gap-2">
                  Finalizar Compra
                  <ChevronRight className="w-5 h-5" />
                </button>
                <div className="flex items-center justify-center gap-2 py-4 border-t border-gray-100 group cursor-pointer">
                  <span className="text-xs font-bold text-gray-400 group-hover:text-primary transition-colors uppercase tracking-widest">Cupom de Desconto?</span>
                  <Plus className="w-3.5 h-3.5 text-gray-400 group-hover:text-primary transition-colors" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
