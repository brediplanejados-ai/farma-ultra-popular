
import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Star, Truck, ShieldCheck, MapPin, Plus, Minus, Heart, Share2, ChevronRight } from 'lucide-react';

const ProductDetail: React.FC = () => {
  const { id } = useParams();
  const [quantity, setQuantity] = useState(1);

  const product = {
    id,
    name: 'Protetor Solar Facial Anthelios XL FPS 60 50g',
    brand: 'La Roche-Posay',
    price: 89.90,
    oldPrice: 109.90,
    image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=600',
    description: 'O Protetor Solar Facial Anthelios XL FPS 60 da La Roche-Posay oferece uma proteção muito alta contra queimaduras solares e contra os raios UVA e UVB. Sua fórmula é enriquecida com Água Termal de La Roche-Posay, que possui propriedades calmantes e antioxidantes.',
    benefits: [
      'Textura leve e de rápida absorção',
      'Proteção UVA/UVB muito alta',
      'Ideal para peles mistas a oleosas',
      'Resistente à água'
    ]
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 py-3 border-b border-gray-100">
        <div className="container">
          <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <Link to="/category/1" className="hover:text-primary transition-colors">Dermocosméticos</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">{product.name}</span>
          </div>
        </div>
      </div>

      <div className="container py-12">
        <div className="flex flex-col lg:flex-row gap-16">
          {/* Product Gallery */}
          <div className="lg:w-1/2">
            <div className="relative aspect-square rounded-3xl overflow-hidden border border-gray-100 p-8 flex-center group">
              <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-700" />
              <div className="absolute top-6 right-6 flex flex-col gap-3">
                <button className="p-3 bg-white shadow-lg rounded-full text-gray-400 hover:text-red-500 transition-colors">
                  <Heart className="w-6 h-6" />
                </button>
                <button className="p-3 bg-white shadow-lg rounded-full text-gray-400 hover:text-blue-500 transition-colors">
                  <Share2 className="w-6 h-6" />
                </button>
              </div>
              <div className="absolute top-6 left-6 bg-accent text-white px-3 py-1 rounded-full text-xs font-bold">
                -{Math.round((1 - product.price / product.oldPrice) * 100)}% de desconto
              </div>
            </div>
          </div>

          {/* Product Info & Purchase Card */}
          <div className="lg:w-1/2 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-black text-primary uppercase tracking-widest italic">{product.brand}</p>
              <h1 className="text-3xl font-black text-gray-800 uppercase italic tracking-tighter leading-tight">{product.name}</h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-sm font-bold text-gray-700 ml-2">4.9</span>
                </div>
                <span className="text-xs text-gray-400">(248 avaliações)</span>
              </div>
            </div>

            <div className="bg-gray-50 rounded-3xl p-8 border border-gray-100 shadow-sm space-y-6">
              <div className="flex items-end gap-3">
                <div className="space-y-1">
                  <p className="text-xs text-gray-400 line-through">R$ {product.oldPrice.toFixed(2)}</p>
                  <p className="text-4xl font-black text-primary italic">R$ {product.price.toFixed(2)}</p>
                  <p className="text-sm text-gray-600">em até 3x de R$ {(product.price / 3).toFixed(2)} sem juros</p>
                </div>
              </div>

              <div className="flex items-center gap-4 py-6 border-y border-gray-200">
                <div className="flex items-center border border-gray-300 rounded-full px-4 py-2 gap-6 bg-white shadow-sm">
                  <button onClick={() => setQuantity(Math.max(1, quantity - 1))} className="text-gray-400 hover:text-primary transition-colors">
                    <Minus className="w-5 h-5" />
                  </button>
                  <span className="font-black text-lg w-4 text-center">{quantity}</span>
                  <button onClick={() => setQuantity(quantity + 1)} className="text-gray-400 hover:text-primary transition-colors">
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <button className="flex-grow bg-primary hover:bg-primary-hover text-white py-4 rounded-full font-black uppercase italic tracking-tighter shadow-xl shadow-red-200 transition-all hover:-translate-y-1 active:scale-95">
                  Comprar Agora
                </button>
              </div>

              <div className="space-y-4 pt-2">
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <Truck className="w-5 h-5 text-accent" />
                  <div>
                    <p className="font-bold">Entrega ultra rápida</p>
                    <p className="text-xs">Chega hoje se pedir até as 14h</p>
                  </div>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <ShieldCheck className="w-5 h-5 text-accent" />
                  <div>
                    <p className="font-bold">Compra segura</p>
                    <p className="text-xs">Produto original e lacrado</p>
                  </div>
                </div>
              </div>
            </div>

            {/* CEP Selector Placeholder */}
            <div className="flex items-center gap-4 p-5 bg-blue-50/50 rounded-2xl border border-blue-100">
              <MapPin className="w-6 h-6 text-blue-600" />
              <div className="flex-grow">
                <p className="text-xs font-bold text-gray-800 uppercase tracking-wider">Calcular Frete e Prazo</p>
                <div className="flex gap-2 mt-2">
                  <input type="text" placeholder="Digite seu CEP" className="bg-white border text-sm rounded-lg px-3 py-1.5 w-full outline-none focus:ring-1 focus:ring-blue-500" />
                  <button className="bg-blue-600 text-white px-4 rounded-lg text-xs font-bold">OK</button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Detailed Info */}
        <div className="mt-20 space-y-12">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-black text-gray-800 uppercase italic tracking-tighter mb-6 border-b-2 border-primary inline-block">Sobre o Produto</h2>
            <p className="text-gray-600 leading-relaxed text-lg">{product.description}</p>
          </div>

          <div className="bg-gray-50 rounded-3xl p-10">
            <h2 className="text-2xl font-black text-gray-800 uppercase italic tracking-tighter mb-8">Benefícios Principais</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {product.benefits.map((benefit, i) => (
                <div key={i} className="flex items-center gap-4 bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex-center text-accent">
                    <ChevronRight className="w-6 h-6" />
                  </div>
                  <span className="font-bold text-gray-700">{benefit}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
