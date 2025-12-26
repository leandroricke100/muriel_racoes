// Mock Data para Muriel Rações

export const WHATSAPP_NUMBER = "5511999999999";
export const WHATSAPP_MESSAGE = "Olá! Vim pelo site da Muriel Rações e gostaria de mais informações.";

export const getWhatsAppLink = (message = WHATSAPP_MESSAGE) => {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
};

export const categories = [
  {
    id: 1,
    name: "Cachorros",
    icon: "Dog",
    description: "Rações, petiscos, brinquedos e mais",
    image: "https://images.pexels.com/photos/406014/pexels-photo-406014.jpeg?auto=compress&cs=tinysrgb&w=600",
    whatsappMessage: "Olá! Gostaria de ver produtos para cachorros."
  },
  {
    id: 2,
    name: "Gatos",
    icon: "Cat",
    description: "Tudo para o seu felino",
    image: "https://images.pexels.com/photos/416160/pexels-photo-416160.jpeg?auto=compress&cs=tinysrgb&w=600",
    whatsappMessage: "Olá! Gostaria de ver produtos para gatos."
  },
  {
    id: 3,
    name: "Peixes",
    icon: "Fish",
    description: "Aquários, rações e acessórios",
    image: "https://images.pexels.com/photos/2707010/pexels-photo-2707010.jpeg?auto=compress&cs=tinysrgb&w=600",
    whatsappMessage: "Olá! Gostaria de ver produtos para peixes/aquário."
  },
  {
    id: 4,
    name: "Pássaros",
    icon: "Bird",
    description: "Gaiolas, sementes e vitaminas",
    image: "https://images.pexels.com/photos/1661179/pexels-photo-1661179.jpeg?auto=compress&cs=tinysrgb&w=600",
    whatsappMessage: "Olá! Gostaria de ver produtos para pássaros."
  },
  {
    id: 5,
    name: "Roedores",
    icon: "Rabbit",
    description: "Hamsters, coelhos e porquinhos",
    image: "https://images.pexels.com/photos/4588052/pexels-photo-4588052.jpeg?auto=compress&cs=tinysrgb&w=600",
    whatsappMessage: "Olá! Gostaria de ver produtos para roedores."
  },
  {
    id: 6,
    name: "Farmácia",
    icon: "Pill",
    description: "Medicamentos e suplementos",
    image: "https://images.pexels.com/photos/5726794/pexels-photo-5726794.jpeg?auto=compress&cs=tinysrgb&w=600",
    whatsappMessage: "Olá! Gostaria de consultar medicamentos disponíveis."
  }
];

export const needsFilters = {
  idade: [
    { id: "filhote", label: "Filhote", icon: "Baby" },
    { id: "adulto", label: "Adulto", icon: "User" },
    { id: "senior", label: "Sênior", icon: "Heart" }
  ],
  porte: [
    { id: "mini", label: "Mini" },
    { id: "pequeno", label: "Pequeno" },
    { id: "medio", label: "Médio" },
    { id: "grande", label: "Grande" }
  ],
  condicao: [
    { id: "castrado", label: "Castrado" },
    { id: "sensivel", label: "Sensível" },
    { id: "pele-pelo", label: "Pele e Pelo" },
    { id: "controle-peso", label: "Controle de Peso" }
  ],
  tipo: [
    { id: "standard", label: "Standard" },
    { id: "premium", label: "Premium" },
    { id: "super-premium", label: "Super Premium" }
  ]
};

export const featuredProducts = [
  {
    id: 1,
    name: "Golden Formula Adultos",
    brand: "Premier",
    weight: "15kg",
    price: 189.90,
    originalPrice: 219.90,
    image: "https://images.unsplash.com/photo-1568640347023-a616a30bc3bd?auto=format&fit=crop&w=400&q=80",
    category: "cachorro",
    badge: "Mais Vendido"
  },
  {
    id: 2,
    name: "Royal Canin Indoor",
    brand: "Royal Canin",
    weight: "7.5kg",
    price: 249.90,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1589924691995-400dc9ecc119?auto=format&fit=crop&w=400&q=80",
    category: "gato",
    badge: "Premium"
  },
  {
    id: 3,
    name: "Ração Filhotes Premium",
    brand: "GranPlus",
    weight: "10kg",
    price: 149.90,
    originalPrice: 179.90,
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=400&q=80",
    category: "cachorro",
    badge: "Oferta"
  },
  {
    id: 4,
    name: "Whiskas Sachê Adulto",
    brand: "Whiskas",
    weight: "85g (12un)",
    price: 35.90,
    originalPrice: 42.00,
    image: "https://images.unsplash.com/photo-1526336024174-e58f5cdd8e13?auto=format&fit=crop&w=400&q=80",
    category: "gato",
    badge: "Oferta"
  },
  {
    id: 5,
    name: "Ração Tropical Fish",
    brand: "Tetra",
    weight: "100g",
    price: 29.90,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1522069169874-c58ec4b76be5?auto=format&fit=crop&w=400&q=80",
    category: "peixe",
    badge: null
  },
  {
    id: 6,
    name: "Mix Sementes Canário",
    brand: "Zootekna",
    weight: "500g",
    price: 18.90,
    originalPrice: null,
    image: "https://images.unsplash.com/photo-1452570053594-1b985d6ea890?auto=format&fit=crop&w=400&q=80",
    category: "passaro",
    badge: null
  }
];

export const weeklyOffers = [
  {
    id: 7,
    name: "Pedigree Adulto Carne",
    brand: "Pedigree",
    weight: "20kg",
    price: 139.90,
    originalPrice: 169.90,
    image: "https://images.unsplash.com/photo-1601758228041-f3b2795255f1?auto=format&fit=crop&w=400&q=80",
    category: "cachorro",
    badge: "17% OFF"
  },
  {
    id: 8,
    name: "Friskies Gatos Mix",
    brand: "Friskies",
    weight: "3kg",
    price: 49.90,
    originalPrice: 62.00,
    image: "https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=400&q=80",
    category: "gato",
    badge: "20% OFF"
  },
  {
    id: 9,
    name: "Antipulgas Frontline",
    brand: "Frontline",
    weight: "1 pipeta",
    price: 89.90,
    originalPrice: 109.90,
    image: "https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=400&q=80",
    category: "farmacia",
    badge: "18% OFF"
  },
  {
    id: 10,
    name: "Coleira Antipulgas",
    brand: "Seresto",
    weight: "Até 8kg",
    price: 179.90,
    originalPrice: 219.90,
    image: "https://images.unsplash.com/photo-1587300003388-59208cc962cb?auto=format&fit=crop&w=400&q=80",
    category: "farmacia",
    badge: "18% OFF"
  }
];

export const benefits = [
  {
    id: 1,
    icon: "MessageCircle",
    title: "Atendimento Rápido",
    description: "Resposta imediata pelo WhatsApp"
  },
  {
    id: 2,
    icon: "HelpCircle",
    title: "Ajuda na Escolha",
    description: "Orientação para a ração ideal do seu pet"
  },
  {
    id: 3,
    icon: "Heart",
    title: "Todas as Fases",
    description: "Produtos para filhotes, adultos e sêniores"
  },
  {
    id: 4,
    icon: "MapPin",
    title: "Loja Física",
    description: "Visite nossa loja na cidade"
  }
];

export const testimonials = [
  {
    id: 1,
    name: "Maria Clara S.",
    pet: "Tutora do Thor (Golden Retriever)",
    text: "Atendimento maravilhoso! Me ajudaram a escolher a ração perfeita para o meu cachorro. Entrega super rápida!",
    rating: 5
  },
  {
    id: 2,
    name: "João Pedro M.",
    pet: "Tutor da Luna (Gata Persa)",
    text: "Sempre compro a ração da Luna aqui. Preços justos e produtos de qualidade. Recomendo demais!",
    rating: 5
  },
  {
    id: 3,
    name: "Ana Beatriz L.",
    pet: "Tutora de 3 gatos e 1 cachorro",
    text: "Com tantos pets, preciso de uma loja de confiança. A Muriel Rações nunca me decepcionou!",
    rating: 5
  }
];

export const educationalContent = [
  {
    id: 1,
    title: "Como escolher a ração ideal para seu pet",
    description: "Dicas essenciais para a nutrição do seu amigo",
    icon: "BookOpen"
  },
  {
    id: 2,
    title: "Cuidados básicos com cães e gatos",
    description: "Guia completo de cuidados diários",
    icon: "Heart"
  },
  {
    id: 3,
    title: "Guia básico para aquários",
    description: "Tudo sobre manutenção e alimentação",
    icon: "Fish"
  }
];

export const storeInfo = {
  name: "Muriel Rações",
  logo: "https://customer-assets.emergentagent.com/job_murielracoes/artifacts/py5a89id_101038971_1184774685193543_409340259101310976_n.jpg",
  address: "Av. Principal, 1234 - Centro",
  city: "Cidade - Estado",
  phone: "(11) 99999-9999",
  whatsapp: "(11) 99999-9999",
  hours: {
    weekdays: "Segunda a Sexta: 8h às 18h",
    saturday: "Sábado: 8h às 14h",
    sunday: "Domingo: Fechado"
  },
  social: {
    instagram: "@murielracoes",
    facebook: "/murielracoes"
  }
};

export const trustBadges = [
  { icon: "MessageCircle", text: "Atendimento rápido no WhatsApp" },
  { icon: "MapPin", text: "Loja da cidade" },
  { icon: "ShieldCheck", text: "Produtos de qualidade" },
  { icon: "CheckCircle", text: "Compra fácil e segura" }
];
