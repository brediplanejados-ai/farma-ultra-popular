
import React, { useState, useEffect } from 'react';
import { ChevronLeft, ChevronRight, ShoppingCart, ShoppingBag, Plus, Star, Zap, Activity, Tag, Percent, FlaskConical, Sparkles } from 'lucide-react';
import { Link } from 'react-router-dom';

const categories = [
  { id: 1, name: 'Mais Buscados', icon: 'https://static.rd.com.br/bas-buscados.png', localIcon: 'shopping-cart' },
  { id: 2, name: 'Seus Pontos stix', icon: 'https://static.rd.com.br/stix.png', localIcon: 'star' },
  { id: 3, name: 'Serviços e Vacinas', icon: 'https://static.rd.com.br/servicos.png', localIcon: 'activity' },
  { id: 4, name: 'Suas ofertas', icon: 'https://static.rd.com.br/suas-ofertas.png', localIcon: 'tag' },
  { id: 5, name: 'Ofertas do dia', icon: 'https://static.rd.com.br/ofertas-do-dia.png', localIcon: 'percent' },
  { id: 6, name: 'Manipulação', icon: 'https://static.rd.com.br/manipulacao.png', localIcon: 'flask-conical' },
  { id: 7, name: 'Perfumes', icon: 'https://static.rd.com.br/perfumes.png', localIcon: 'sparkles' },
];

// Fallback category component to handle broken images
const CategoryIcon: React.FC<{ url: string; name: string; localIcon?: string }> = ({ url, name, localIcon }) => {
  const [error, setError] = useState(false);

  const getFallbackIcon = () => {
    switch (localIcon) {
      case 'shopping-cart': return <ShoppingCart className="w-8 h-8 text-primary" />;
      case 'star': return <Star className="w-8 h-8 text-primary" />;
      case 'activity': return <Activity className="w-8 h-8 text-primary" />;
      case 'tag': return <Tag className="w-8 h-8 text-primary" />;
      case 'percent': return <Percent className="w-8 h-8 text-primary" />;
      case 'flask-conical': return <FlaskConical className="w-8 h-8 text-primary" />;
      case 'sparkles': return <Sparkles className="w-8 h-8 text-primary" />;
      default: return <Zap className="w-8 h-8 text-primary" />;
    }
  };

  return (
    <div className="flex flex-col items-center gap-3 group cursor-pointer">
      <div className="w-20 h-20 lg:w-24 lg:h-24 bg-[#FFF8F6] rounded-[2rem] flex items-center justify-center p-4 transition-all duration-300 border border-gray-200 shadow-lg group-hover:shadow-2xl group-hover:-translate-y-2 group-hover:scale-110 ring-1 ring-gray-100/50">
        {error ? (
          getFallbackIcon()
        ) : (
          <img
            src={url}
            alt={name}
            className="w-full h-full object-contain drop-shadow-sm"
            onError={() => setError(true)}
          />
        )}
      </div>
      <span className="text-sm lg:text-base font-bold text-gray-700 text-center leading-tight group-hover:text-primary transition-colors">
        {name}
      </span>
    </div>
  );
};

const banners = [
  {
    id: 1,
    image: 'https://images.unsplash.com/photo-1584308666744-24d5c474f2ae?q=80&w=800&auto=format&fit=crop',
    title: 'Cuide de sua saúde digestiva',
    promo: '30%',
    color: '#F5F5F5',
    tagline: 'Produtos selecionados para seu conforto',
    darkText: true
  },
  {
    id: 2,
    image: 'https://images.unsplash.com/photo-1526947425960-945c6e739cd9?q=80&w=800&auto=format&fit=crop',
    title: 'Ofertas exclusivas de verão',
    promo: '25%',
    color: '#F5F5F5',
    darkText: true
  },
  {
    id: 3,
    image: 'https://product-data.raiadrogasil.io/images/3813533.webp',
    title: 'Aberalgina',
    subtitle: 'ALÍVIO DA DOR E FEBRE',
    promo: 'R$ 4,50',
    color: '#FF0000',
    contact: '15 996141818',
    address: 'Anel viário Mário Covas N 5872, Bairro de cima'
  },
];

const products = [
  { id: 1, name: 'Protetor Solar Facial Anthelios XL FPS 60 50g', price: 89.90, oldPrice: 109.90, image: 'https://images.unsplash.com/photo-1598440947619-2c35fc9aa908?auto=format&fit=crop&q=80&w=300', brand: 'La Roche-Posay' },
  { id: 2, name: 'Shampoo L\'Oréal Paris Elseve Reparação Total 5 400ml', price: 22.50, oldPrice: 28.90, image: 'https://images.unsplash.com/photo-1535585209827-a15fcdbc4c2d?auto=format&fit=crop&q=80&w=300', brand: 'Elseve' },
  { id: 3, name: 'Desodorante Dove Aero Original 150ml', price: 15.90, oldPrice: 19.90, image: 'https://images.unsplash.com/photo-1556228720-195a672e8a03?auto=format&fit=crop&q=80&w=300', brand: 'Dove' },
  { id: 4, name: 'Vitamina C 1g Redoxon 10 Comprimidos Efervescentes', price: 34.90, oldPrice: 42.00, image: 'https://images.unsplash.com/photo-1616671285442-dfdbbc7ec9dd?auto=format&fit=crop&q=80&w=300', brand: 'Redoxon' },
  { id: 5, name: 'Creme Hidratante CeraVe Pele Seca a Extra Seca 454g', price: 99.00, oldPrice: 115.00, image: 'https://images.unsplash.com/photo-1620916566391-e94521408c7c?auto=format&fit=crop&q=80&w=300', brand: 'CeraVe' },
];

const Home: React.FC = () => {
  const [currentBanner, setCurrentBanner] = useState(0);
  const [timeLeft, setTimeLeft] = useState({ hours: 0, minutes: 59, seconds: 0 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        let { hours, minutes, seconds } = prev;
        if (seconds > 0) {
          seconds--;
        } else if (minutes > 0) {
          minutes--;
          seconds = 59;
        } else if (hours > 0) {
          hours--;
          minutes = 59;
          seconds = 59;
        }
        return { hours, minutes, seconds };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const bannerTimer = setInterval(() => {
      setCurrentBanner(prev => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(bannerTimer);
  }, []);

  const formatTime = (num: number) => num.toString().padStart(2, '0');

  return (
    <div className="bg-white pb-12">
      {/* Top Section: Flash Offer and Categories */}
      <div className="container py-8">
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Oferta Relâmpago */}
          <div className="lg:w-1/4 bg-[#FFF5E5] rounded-3xl p-6 relative overflow-hidden flex flex-col justify-center gap-4">
            <div className="flex items-center gap-3">
              <div className="bg-primary p-2 rounded-lg">
                <Zap className="w-5 h-5 text-white fill-white" />
              </div>
              <div>
                <h3 className="text-secondary font-black italic uppercase tracking-tighter leading-tight text-lg">Oferta Relâmpago</h3>
                <p className="text-[10px] text-gray-600 font-bold uppercase tracking-wider">Aproveite <span className="text-primary italic">agora!</span></p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              <div className="bg-primary text-white px-2 py-1.5 rounded-lg font-black italic text-sm">{formatTime(timeLeft.hours)}h</div>
              <div className="bg-primary text-white px-2 py-1.5 rounded-lg font-black italic text-sm">{formatTime(timeLeft.minutes)}m</div>
              <div className="bg-primary text-white px-2 py-1.5 rounded-lg font-black italic text-sm">{formatTime(timeLeft.seconds)}s</div>
              <ChevronRight className="w-5 h-5 text-gray-400 ml-auto" />
            </div>
          </div>

          {/* Categories Bar */}
          <div className="lg:w-3/4 flex items-center justify-between overflow-x-auto no-scrollbar gap-2">
            {categories.map((cat) => (
              <Link key={cat.id} to={`/category/${cat.id}`} className="flex flex-col items-center gap-3 min-w-[100px] group">
                <CategoryIcon key={cat.id} url={cat.icon} name={cat.name} localIcon={cat.localIcon} />
              </Link>
            ))}
          </div>
        </div>
      </div>


      {/* Hero Banner Section */}
      <section className="container mb-8">
        <div className="relative w-full aspect-[1180/360] rounded-[1.5rem] lg:rounded-[2rem] overflow-hidden group shadow-md border border-gray-100">
          {banners.map((banner, idx) => (
            <div
              key={banner.id}
              className={`absolute inset-0 flex items-center transition-all duration-[2000ms] ease-in-out ${idx === currentBanner ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10 pointer-events-none'}`}
              style={{ backgroundColor: banner.color }}
            >
              {/* Curved Red Accents (Wings) */}
              <div className="absolute left-0 top-1/2 -translate-y-1/2 w-16 lg:w-20 h-full bg-primary rounded-r-3xl -ml-6 opacity-95"></div>
              <div className="absolute right-0 top-1/2 -translate-y-1/2 w-16 lg:w-20 h-full bg-primary rounded-l-3xl -mr-6 opacity-95"></div>

              <div className="flex w-full h-full px-12 lg:px-24 items-center z-10 relative">
                {/* Section 1: Heading */}
                <div className="w-[40%] flex flex-col justify-center">
                  <h2 className={`text-3xl lg:text-5xl font-black uppercase italic tracking-tighter leading-[0.9] drop-shadow-sm ${(banner as any).darkText ? 'text-primary' : 'text-white'}`}>
                    {(banner as any).title.split(' ').map((word: string, i: number) => (i === 2 || i === 3) ? <><br />{word} </> : word + ' ')}
                  </h2>
                  {(banner as any).subtitle && (
                    <p className="text-white font-bold text-sm lg:text-lg mt-2 uppercase tracking-wide opacity-90">
                      {(banner as any).subtitle}
                    </p>
                  )}
                </div>

                {/* Section 2: Product Image */}
                <div className="w-[30%] h-full flex items-center justify-center p-4">
                  <div className="relative w-full h-[120%] flex items-center justify-center">
                    <img
                      src={banner.image}
                      alt={banner.title}
                      className="h-full object-contain drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)] hover:scale-110 transition-transform duration-500 z-20"
                    />
                    <div className="absolute inset-0 bg-yellow-400/20 blur-3xl rounded-full scale-150 -z-10 animate-pulse"></div>
                  </div>
                </div>

                {/* Section 3: Discount & CTA */}
                <div className="w-[30%] flex flex-col items-center justify-center text-center space-y-3 lg:space-y-6">
                  <div className="flex flex-col items-center">
                    <p className={`font-black text-xl lg:text-4xl tracking-tighter uppercase leading-none mb-2 ${(banner as any).darkText ? 'text-gray-900' : 'text-white'}`}>
                      {(banner as any).id === 3 ? 'APENAS' : 'com até'}
                    </p>
                    <div className="flex items-center gap-1">
                      <span className={`text-7xl lg:text-9xl font-black tracking-tighter leading-none ${(banner as any).darkText ? 'text-secondary' : 'text-white'}`}>{banner.promo}</span>
                    </div>
                    {(banner as any).id !== 3 && (
                      <p className={`font-bold text-base lg:text-2xl tracking-tighter uppercase leading-none mt-1 ${(banner as any).darkText ? 'text-gray-900' : 'text-white'}`}>de desconto</p>
                    )}
                  </div>
                  <button className={`${(banner as any).darkText ? 'bg-primary text-white hover:bg-primary-hover' : 'bg-white text-primary hover:bg-gray-100'} px-8 py-2.5 lg:px-12 lg:py-4 rounded-3xl font-black uppercase italic tracking-tighter text-xl lg:text-3xl shadow-xl transition-all hover:scale-105 active:scale-95`}>
                    confira
                  </button>
                </div>
              </div>

              {/* Bottom Info Bar for Special Banners */}
              {(banner as any).contact && (
                <div className="absolute bottom-4 left-0 right-0 z-20 px-12 lg:px-24 flex justify-between items-end">
                  <div className="flex items-center gap-4 text-white">
                    <div className="bg-white p-2 rounded-full">
                      <Zap className="w-4 h-4 text-primary fill-primary" />
                    </div>
                    <div className="text-[10px] lg:text-xs">
                      <p className="font-bold uppercase tracking-wider">Entre em contato</p>
                      <p className="text-lg lg:text-2xl font-black">{(banner as any).contact}</p>
                    </div>
                  </div>
                  <div className="text-[10px] lg:text-xs text-white text-right font-medium opacity-80 max-w-[200px]">
                    {(banner as any).address}
                  </div>
                </div>
              )}
            </div>
          ))}

          {/* Navigation Arrows */}
          <button
            onClick={() => setCurrentBanner(prev => (prev - 1 + banners.length) % banners.length)}
            className="absolute left-10 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-20"
          >
            <ChevronLeft className="w-6 h-6 text-primary" />
          </button>
          <button
            onClick={() => setCurrentBanner(prev => (prev + 1) % banners.length)}
            className="absolute right-10 top-1/2 -translate-y-1/2 bg-white/80 p-3 rounded-full shadow-lg opacity-0 group-hover:opacity-100 transition-opacity z-20"
          >
            <ChevronRight className="w-6 h-6 text-primary" />
          </button>
        </div>

        {/* Banner dots and disclaimer */}
        <div className="flex flex-col items-center gap-4 mt-6">
          <div className="flex gap-2">
            {banners.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentBanner(i)}
                className={`w-1.5 h-1.5 rounded-full transition-all ${i === currentBanner ? 'bg-primary w-4' : 'bg-gray-300'}`}
              />
            ))}
          </div>
          <p className="text-[9px] text-gray-400 text-center max-w-4xl px-4 leading-relaxed uppercase tracking-tight font-medium">
            Promoção válida de 19/01 a 25/01/2026 ou enquanto durarem os estoques. SONRISAL. Carbonato de sódio, ácido acetilsalicílico, bicarbonato de sódio e ácido cítrico. MS: 1010701410021. NÃO USE ESTE MEDICAMENTO EM CASO DE GRAVIDEZ, GASTRITE OU ÚLCERA DO ESTÔMAGO E SUSPEITA DE DENGUE OU CATAPORA. NÃO USE ESTE MEDICAMENTO SE VOCÊ TEM RESTRIÇÃO AO CONSUMO DE SAL, INSUFICIÊNCIA DOS RINS, DO CORAÇÃO OU DO FÍGADO. TAMARINE. Senna alexandrina Miller, Cassia fistula L. MS: 1781700230048. NÃO UTILIZE ESTE MEDICAMENTO EM CASO DE DOENÇAS INFLAMATÓRIAS INTESTINAIS, DOR ABDOMINAL AGUDA OU DIARREIA. O USO PROLONGADO PODE CAUSAR DEPENDÊNCIA PARA EVACUAR. EPOCLER. Citrato de colina, betaína, racemationina. MS: 1781700790043. O USO DO MEDICAMENTO PODE TRAZER ALGUNS RISCOS. LEIA A BULA. SE PERSISTIREM OS SINTOMAS, O MÉDICO DEVERÁ SER CONSULTADO.
          </p>
        </div>
      </section>

      {/* Products Slider - Ofertas do Dia */}
      <section className="py-12 bg-gray-50">
        <div className="container">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-2xl font-black text-gray-800 uppercase italic tracking-tighter">
              Ofertas Imperdíveis <span className="text-primary font-bold ml-2">de Verão</span>
            </h2>
            <Link to="#" className="text-sm font-bold text-primary hover:underline">Ver todas</Link>
          </div>

          <div className="flex gap-6 overflow-x-auto no-scrollbar pb-6 -mx-4 px-4">
            {products.map((product) => (
              <div key={product.id} className="min-w-[240px] lg:min-w-[280px] bg-white rounded-2xl p-4 border border-transparent hover:border-gray-200 hover:shadow-xl transition-all group relative">
                {/* Discount Badge */}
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
                    <p className="text-lg lg:text-xl font-black text-primary italic">R$ {product.price.toFixed(2)}</p>
                  </div>
                </div>

                <div className="flex items-center gap-1 mb-6">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                  ))}
                  <span className="text-[10px] text-gray-400 ml-1">(4.5)</span>
                </div>

                <button className="w-full bg-primary hover:bg-primary-hover text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 transition-transform active:scale-95">
                  <Plus className="w-4 h-4" />
                  Adicionar
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Promotion Banners Grid */}
      <section className="py-12">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="h-48 lg:h-64 rounded-3xl bg-gradient-to-br from-red-600 to-red-800 p-8 text-white relative overflow-hidden group">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter">Higiene <br />Pessoal</h3>
                  <p className="font-light">Leve 3, Pague 2</p>
                </div>
                <button className="w-fit text-sm font-bold border-b-2 border-white">Ver ofertas</button>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            </div>

            <div className="h-48 lg:h-64 rounded-3xl bg-gradient-to-br from-teal-600 to-teal-800 p-8 text-white relative overflow-hidden group">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter">Vitaminas <br />& Saúde</h3>
                  <p className="font-light">Ganhe brindes exclusivos</p>
                </div>
                <button className="w-fit text-sm font-bold border-b-2 border-white">Ver ofertas</button>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            </div>

            <div className="h-48 lg:h-64 rounded-3xl bg-gradient-to-br from-blue-600 to-blue-800 p-8 text-white relative overflow-hidden group">
              <div className="relative z-10 h-full flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-black uppercase italic tracking-tighter">Beleza <br />& Dermocosmeticos</h3>
                  <p className="font-light">Marcas famosas com desconto</p>
                </div>
                <button className="w-fit text-sm font-bold border-b-2 border-white">Ver ofertas</button>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-white/10 rounded-full group-hover:scale-150 transition-transform duration-700"></div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
