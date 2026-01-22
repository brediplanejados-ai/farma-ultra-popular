
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, Star, Plus, ChevronRight } from 'lucide-react';

const products = [
  { id: 1, name: 'Protetor Solar Facial Anthelios XL FPS 60 50g', price: 89.90, oldPrice: 109.90, image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=300', brand: 'La Roche-Posay' },
  { id: 2, name: 'Shampoo L\'Oréal Paris Elseve Reparação Total 5 400ml', price: 22.50, oldPrice: 28.90, image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=300', brand: 'Elseve' },
  { id: 3, name: 'Desodorante Dove Aero Original 150ml', price: 15.90, oldPrice: 19.90, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=300', brand: 'Dove' },
  { id: 4, name: 'Vitamina C 1g Redoxon 10 Comprimidos Efervescentes', price: 34.90, oldPrice: 42.00, image: 'https://images.unsplash.com/photo-1616671285442-dfdbbc7ec9dd?auto=format&fit=crop&q=80&w=300', brand: 'Redoxon' },
  { id: 5, name: 'Creme Hidratante CeraVe Pele Seca a Extra Seca 454g', price: 99.00, oldPrice: 115.00, image: 'https://images.unsplash.com/photo-1620916566391-e94521408c7c?auto=format&fit=crop&q=80&w=300', brand: 'CeraVe' },
  { id: 6, name: 'Sabonete Líquido Protex Limpeza Profunda 250ml', price: 12.90, oldPrice: 15.90, image: 'https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?auto=format&fit=crop&q=80&w=300', brand: 'Protex' },
];

const CategoryPage: React.FC = () => {
  const { id } = useParams();

  return (
    <div className="bg-white min-h-screen">
      {/* Breadcrumbs */}
      <div className="bg-gray-50 py-3 border-b border-gray-100">
        <div className="container">
          <div className="flex items-center gap-2 text-[10px] text-gray-500 uppercase tracking-widest font-bold">
            <Link to="/" className="hover:text-primary transition-colors">Home</Link>
            <ChevronRight className="w-3 h-3" />
            <span className="text-gray-800">Categorias</span>
            <ChevronRight className="w-3 h-3" />
            <span className="text-primary">Categoria {id}</span>
          </div>
        </div>
      </div>

      <div className="container py-8">
        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters - Desktop */}
          <aside className="hidden lg:block w-64 flex-shrink-0 space-y-8">
            <div>
              <h3 className="text-sm font-black uppercase italic tracking-tighter mb-4 flex items-center gap-2">
                <Filter className="w-4 h-4 text-primary" />
                Filtros
              </h3>

              <div className="space-y-6">
                <div>
                  <p className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wider text-[10px]">Marcas</p>
                  <div className="space-y-2">
                    {['La Roche', 'Elseve', 'Dove', 'CeraVe', 'L\'Oréal'].map(brand => (
                      <label key={brand} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary w-4 h-4" />
                        <span className="text-xs text-gray-600 group-hover:text-primary transition-colors">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-bold text-gray-800 mb-3 uppercase tracking-wider text-[10px]">Faixa de Preço</p>
                  <div className="space-y-2">
                    {['Até R$ 20', 'R$ 20 a R$ 50', 'R$ 50 a R$ 100', 'Acima de R$ 100'].map(range => (
                      <label key={range} className="flex items-center gap-2 cursor-pointer group">
                        <input type="checkbox" className="rounded border-gray-300 text-primary focus:ring-primary w-4 h-4" />
                        <span className="text-xs text-gray-600 group-hover:text-primary transition-colors">{range}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Product Listing */}
          <div className="flex-grow">
            <div className="flex items-center justify-between mb-8 pb-4 border-b border-gray-100">
              <h2 className="text-2xl font-black text-gray-800 uppercase italic tracking-tighter">
                Resultados <span className="text-primary font-bold ml-2">para você</span>
              </h2>
              <div className="flex items-center gap-4">
                <p className="hidden md:block text-xs text-gray-500">6 produtos encontrados</p>
                <select className="text-xs font-bold bg-transparent border-none focus:ring-0 cursor-pointer text-gray-700">
                  <option>Mais Relevantes</option>
                  <option>Menor Preço</option>
                  <option>Maior Preço</option>
                  <option>Mais Vendidos</option>
                </select>
              </div>
            </div>

            {/* Mobile Filter Button */}
            <button className="lg:hidden w-full mb-6 py-3 border border-gray-200 rounded-xl flex-center gap-2 font-bold text-sm text-gray-700 hover:bg-gray-50 active:scale-95 transition-all">
              <Filter className="w-4 h-4 text-primary" />
              Filtrar e Ordenar
            </button>

            <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <Link key={product.id} to={`/product/${product.id}`} className="bg-white rounded-2xl p-4 border border-transparent hover:border-gray-200 hover:shadow-xl transition-all group relative">
                  <div className="absolute top-4 right-4 bg-accent text-white text-[10px] font-bold px-2 py-1 rounded-full z-10">
                    -{Math.round((1 - product.price / product.oldPrice) * 100)}%
                  </div>

                  <div className="aspect-square mb-4 overflow-hidden rounded-lg">
                    <img src={product.image} alt={product.name} className="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" />
                  </div>

                  <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest mb-1">{product.brand}</p>
                  <h3 className="text-sm font-medium text-gray-700 line-clamp-2 h-10 mb-4">{product.name}</h3>

                  <div className="flex items-end gap-2 mb-4">
                    <div className="space-y-0.5">
                      <p className="text-xs text-gray-400 line-through">R$ {product.oldPrice.toFixed(2)}</p>
                      <p className="text-lg font-black text-primary italic">R$ {product.price.toFixed(2)}</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                    ))}
                    <span className="text-[10px] text-gray-400 ml-1">(4.8)</span>
                  </div>

                  <button className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                    <Plus className="w-4 h-4" />
                    Adicionar
                  </button>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
