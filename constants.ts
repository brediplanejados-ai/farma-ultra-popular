
import { Product, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'remedios', name: 'Remédios', icon: 'medication' },
  { id: 'beleza', name: 'Beleza', icon: 'face' },
  { id: 'infantil', name: 'Infantil', icon: 'child_care' },
  { id: 'bem-estar', name: 'Bem-estar', icon: 'fitness_center' },
  { id: 'higiene', name: 'Higiene', icon: 'sanitizer' },
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Dipirona Monoidratada 500mg 10 Comprimidos',
    brand: 'LABORATÓRIO EMS',
    price: 11.18,
    originalPrice: 14.90,
    discount: 25,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuD_Ssie-OEBeGzHaFN-kacGvm8o2sVmNwP9ZeR2T10hTYw6mUB19UyLie4ioTD4UUF4vFZl7FuGe8xK1GOKUhJlIrVh672zB9U499LvkgIUn_W04eAh9NIx9C63RTLjLgSlFli0LNPALtjxcZSuPXO5HBiQ8iZ9Vje02Bs-AoAueOP0XJ4St3E1t6WkatoAeeT-Fi90loHUJPu8Iopr4BMsKsLftWfMuJ_bilqyq0bVyCWJSWFZ01gJyFJ4zRcWIE-cGotOtB1unA0',
    category: 'remedios',
    description: 'A dipirona monoidratada é indicada como analgésico e antitérmico.',
    rating: 4.5,
    reviewsCount: 42
  },
  {
    id: '2',
    name: 'Analgésico Neosaldina 30 Drágeas',
    brand: 'NEOSALDINA',
    price: 29.90,
    originalPrice: 38.50,
    discount: 22,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB6Czux-pcgmzKDMFPtgWPxpae88WGX8EJ4hARhdTTtFWfnbzsOyR6-OhHDafkcwD1Sev4mG403MQL2-KjbXD17v0C3fADwxLnOms3Sjz3kMlZXvaExGxjMGQrvX3FhGmQSATkV1bjKuQUFTicJXAPOF8jsB7cd4TmHL1W3s9ewjcHBRnHhyBuvvdYyguB6Hnz9XAbGKy4OIYamFpssg_YQpcjsWzsHrDT3apGfLSB7ZU9W5OKqSvjSvfKSewHN9P_iasz_ZTSYwiY',
    category: 'remedios',
    description: 'Neosaldina é um medicamento com atividade analgésica e antiespasmódica.',
    rating: 4.8,
    reviewsCount: 89
  },
  {
    id: '3',
    name: 'Amoxicilina + Clavulanato de Potássio 875mg + 125mg - 14 Comprimidos',
    brand: 'EUROFARMA',
    price: 74.90,
    originalPrice: 112.90,
    discount: 34,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBmGwCkyR3d-nqi_Da6DCfuH9NGZhxYWOWw94svfabQUrjzWNimUtjnXV_hEWgWHm7rx-_n-eamukAovIRNnmxl-EH7meHTFaqelTgHH54jxPxxZ5-BgMOqL6ZtxFQYZf4bXx6boU3bvZUifs9Uozj9h8dm4X7xgwKdQfJ6ocl3uvyYydPMvwW1ND9T2qzRPuiDYOJgD75tvU33jNyPYrqqEpPnKXlektP9qg8o16XAZr7-_3ZTOBIBkNIrKQgqtLC1m4GD2ftOacY',
    category: 'remedios',
    description: 'A amoxicilina + clavulanato de potássio é um antibiótico que age eliminando as bactérias que causam infecções.',
    rating: 4.8,
    reviewsCount: 124
  },
  {
    id: '4',
    name: 'Centrum Vitaminas A a Z 60 Comprimidos',
    brand: 'CENTRUM',
    price: 89.90,
    originalPrice: 104.00,
    discount: 13,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuB20l_ogPkJhyt6sO-0_hnJaIKng5OU2W8TQVtErknqy6E_ndBgcfZsiY6uyVDKYotuWcfDVQjuwJWg3G96j9qMKup8CBhxvBtK-iLhJbtQqMqj331nQ6k4Wwn2IEcuNO0J23jud8vy53lSudOgfDdthLlb78vkw41M-yB2i956fHNaCCMkQajdqFG-1783cyu7DXe3prLq-ZHhSh1TvZCqO45UATgo9_Ui9eG5sz6LGJK4qsWxe-4mnFKzIqaITIyrBAM3ZkTHhWM',
    category: 'bem-estar',
    description: 'Complemento nutricional completo de vitaminas e minerais de A a Z.',
    rating: 4.9,
    reviewsCount: 210
  },
  {
    id: '5',
    name: 'Vitamina C 1g - 10 Comprimidos Efervescentes',
    brand: 'ULTRA POPULAR',
    price: 16.91,
    originalPrice: 19.90,
    discount: 15,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYC3t8LhUHARXN0urHEtsi3Wu-01QROzTIwoou6QBoLuKKYt76LrlyT2F60fIpgoIcRJEXPRTn-40GHNxzOCZ8BUvafao5pTRNgk9D5CltzPM4rvMdFvzotR-oePNBjBRpbewGYKmxlJV6OZ43fpwwE1TBNFlH0HnjVLAyc0wDGyPkZdn-ZyOYO1mofZw6lEo1ozqghjJnYKVCspG-csxovOWutRmfNNsKdQ8QrcFb5OMgLOp9TccYUWz0gAgx8kme5eCsULNZvOw',
    category: 'bem-estar',
    description: 'Auxilia no sistema imunológico e na absorção de ferro.',
    rating: 4.7,
    reviewsCount: 56
  },
  {
    id: '6',
    name: 'Creme Hidratante Facial Noturno 50g Renovador',
    brand: 'LINHA BEM-ESTAR',
    price: 49.90,
    originalPrice: 65.90,
    discount: 24,
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCNOM8QDI-LAMlvZm8_A-leGgCwKV53EqItvktUOQSK2CMrWARZlyXkJY0irVMVSjm38yoJgbPf81QILi3AsozsK4ZYrMPdFkL77aliVZEEOdGsDXuxbQAVmEjGKFE6unQ59D-tMIRO82y1vO8HqmfSS_38QfggzLL_qe7S7zAFtcYLKPNaAC8o-89jwjOFxl2Pefo01sEMouKsHVph2Naj6_j6UuLXcFEI52W-lcFojY2xafgqFSCvqGOEXf047UFNqjeUHlIbk7c',
    category: 'beleza',
    description: 'Renovação celular e hidratação profunda durante a noite.',
    rating: 4.6,
    reviewsCount: 34
  }
];
