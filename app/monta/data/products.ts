export type ProductCategory = "crampones" | "piolets" | "chaquetas" | "arneses" | "mochilas";
export type ProductBrand = "Black Diamond" | "Patagonia" | "Mountain Hardwear" | "REI Co-op";
export type AffiliatePlatform = "Backcountry" | "Patagonia" | "REI" | "Mountain Hardwear";

export interface Product {
  id: string;
  name: string;
  shortName: string;
  brand: ProductBrand;
  category: ProductCategory;
  price: number;
  currency: "EUR";
  rating: number;
  reviewCount: number;
  summary: string;
  badge?: string;
  pros: string[];
  cons: string[];
  specs: Record<string, string>;
  affiliateLink: string;
  platform: AffiliatePlatform;
  commission: string;
  featured: boolean;
  reviewSlug?: string;
}

export const products: Product[] = [
  {
    id: "bd-solution-guide",
    name: "Black Diamond Solution Guide Harness",
    shortName: "Solution Guide",
    brand: "Black Diamond",
    category: "arneses",
    price: 109,
    currency: "EUR",
    rating: 4.9,
    reviewCount: 312,
    summary:
      "El arnés más versátil del mercado para alpinismo técnico y escalada de roca. Cómodo en bigwall, ágil en aristas nevadas.",
    badge: "Mejor valorado",
    pros: [
      "Soporte de cadera excepcional en largos de vivac",
      "4 seguros de pierna con cierre automático",
      "Anillo de hebilla dorsal para cuerdas dobles y simples",
      "Resistente al desgaste en roca abrasiva",
    ],
    cons: [
      "525 g — no es el más ligero para alpinismo puro",
      "Precio elevado respecto a arneses de iniciación",
    ],
    specs: {
      Peso: "525 g (talla M)",
      Material: "Nylon 6.6 + tiras Dyneema",
      "Seguros de pierna": "4 × cierre automático",
      "Porta-expresas": "4 grandes + 2 pequeños",
      Tallas: "XS / S / M / L / XL",
      Certificación: "CE EN 12277 tipo C",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_SOLUTION_GUIDE}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: true,
    reviewSlug: "arneses-black-diamond-solution",
  },
  {
    id: "bd-zone",
    name: "Black Diamond Zone Harness",
    shortName: "Zone",
    brand: "Black Diamond",
    category: "arneses",
    price: 65,
    currency: "EUR",
    rating: 4.5,
    reviewCount: 478,
    summary:
      "El arnés de iniciación más vendido en España. Sencillo, cómodo y a un precio que no duele cuando empiezas.",
    badge: "Mejor relación calidad-precio",
    pros: [
      "Precio muy accesible para iniciarse",
      "Cómodo para jornadas largas en vía ferrata o escalada clásica",
      "Fácil de poner sin experiencia previa",
    ],
    cons: [
      "Sin anillo dorsal para cuerdas dobles",
      "Sólo 2 porta-expresas",
      "No apto para alpinismo técnico avanzado",
    ],
    specs: {
      Peso: "390 g (talla M)",
      Material: "Nylon 6.6",
      "Seguros de pierna": "2 × cierre manual",
      "Porta-expresas": "2 grandes + 1 pequeño",
      Tallas: "XS / S / M / L / XL",
      Certificación: "CE EN 12277 tipo C",
    },
    affiliateLink: "{{AFFILIATE_REI_BD_ZONE}}",
    platform: "REI",
    commission: "5%",
    featured: false,
  },
  {
    id: "bd-sabretooth-pro",
    name: "Black Diamond Sabretooth Pro Crampons",
    shortName: "Sabretooth Pro",
    brand: "Black Diamond",
    category: "crampones",
    price: 210,
    currency: "EUR",
    rating: 4.8,
    reviewCount: 189,
    summary:
      "Crampones de 12 puntas para alpinismo técnico y escalada en hielo moderada. El equilibrio exacto entre peso, rigidez y precio.",
    badge: "Elección del editor",
    pros: [
      "Compatibles con botas B1, B2 y B3",
      "Puntas frontales intercambiables (2 o 4 puntas)",
      "Sistema ProFrame para ajuste rápido en campo",
      "Acero inoxidable resistente al hielo y la corrosión",
    ],
    cons: [
      "1.150 g/par — no son los más ligeros del mercado",
      "El ajuste ProFrame requiere algo de práctica la primera vez",
    ],
    specs: {
      Peso: "1.150 g/par (talla 42–44)",
      Puntas: "12 × acero inoxidable",
      Compatibilidad: "Botas B1, B2, B3",
      Delanteros: "2 o 4 puntas (intercambiables)",
      Tallas: "37–50",
      Certificación: "CE EN 893",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_SABRETOOTH_PRO}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: true,
    reviewSlug: "crampones-black-diamond-sabretooth",
  },
  {
    id: "bd-contact-strap",
    name: "Black Diamond Contact Strap Crampons",
    shortName: "Contact Strap",
    brand: "Black Diamond",
    category: "crampones",
    price: 160,
    currency: "EUR",
    rating: 4.4,
    reviewCount: 203,
    summary:
      "Crampones universales de 12 puntas con correa de ajuste. Los más versátiles para botas de trekking y montaña.",
    pros: [
      "Compatibles con casi cualquier bota (correas universales)",
      "Precio más asequible dentro de la gama BD",
      "Ligeros para su categoría (1.050 g/par)",
    ],
    cons: [
      "Las correas pueden aflojar en frío extremo (-20°C)",
      "Menor rigidez que el Sabretooth Pro en hielo vertical",
    ],
    specs: {
      Peso: "1.050 g/par (talla 42–44)",
      Puntas: "12 × acero",
      Compatibilidad: "Botas B1, B2 (correa universal)",
      Delanteros: "2 puntas",
      Tallas: "37–50",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_CONTACT_STRAP}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: false,
  },
  {
    id: "bd-snaggletooth",
    name: "Black Diamond Snaggletooth Pro Crampons",
    shortName: "Snaggletooth Pro",
    brand: "Black Diamond",
    category: "crampones",
    price: 230,
    currency: "EUR",
    rating: 4.6,
    reviewCount: 78,
    summary:
      "Crampones de 14 puntas para escalada en hielo técnica y mixta. Los favoritos de los guías de alta montaña.",
    pros: [
      "14 puntas para máximo agarre en hielo vertical WI4+",
      "Monopunta y bipunta intercambiable",
      "Extremadamente rígidos — precisión quirúrgica",
    ],
    cons: ["El más caro de la gama BD", "Solo para botas B3 de suela rígida"],
    specs: {
      Peso: "1.280 g/par",
      Puntas: "14 × acero inox",
      Compatibilidad: "Solo botas B3",
      Uso: "Hielo técnico, mixto WI4+",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_SNAGGLETOOTH}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: false,
  },
  {
    id: "bd-raven-pro",
    name: "Black Diamond Raven Pro Ice Axe",
    shortName: "Raven Pro",
    brand: "Black Diamond",
    category: "piolets",
    price: 130,
    currency: "EUR",
    rating: 4.7,
    reviewCount: 156,
    summary:
      "El piolet de alpinismo clásico perfecto. Mango curvado, pico de acero y peso equilibrado para rutas de alta montaña.",
    badge: "Mejor valorado",
    pros: [
      "Cabeza de aluminio 6061 T6 (muy ligera)",
      "Pico de acero inox para hielo y terreno mixto",
      "Mango curvado para mayor agarre en pendiente",
      "Mosquetón de anclaje integrado en la cabeza",
    ],
    cons: [
      "No apto para escalada en hielo técnica (WI3+)",
      "El protector de pico se pierde con facilidad en campo",
    ],
    specs: {
      Peso: "305 g (55 cm)",
      Longitudes: "50, 55, 60, 65, 70 cm",
      "Material cabeza": "Aluminio 6061 T6",
      "Material pico": "Acero inox 420",
      Uso: "Alpinismo clásico, esquí de montaña",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_RAVEN_PRO}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: true,
  },
  {
    id: "bd-raven",
    name: "Black Diamond Raven Ice Axe",
    shortName: "Raven",
    brand: "Black Diamond",
    category: "piolets",
    price: 90,
    currency: "EUR",
    rating: 4.3,
    reviewCount: 287,
    summary:
      "El piolet de iniciación al alpinismo. Simple, robusto y a un precio que cabe en casi cualquier presupuesto.",
    pros: [
      "Precio accesible para principiantes",
      "Cabeza de acero extremadamente resistente",
      "Buen agarre en terreno mixto",
    ],
    cons: [
      "Más pesado que los modelos de aluminio (490 g)",
      "Mango recto — menos cómodo en pendiente severa",
    ],
    specs: {
      Peso: "490 g (55 cm)",
      Longitudes: "55, 60, 65, 70 cm",
      "Material cabeza": "Acero",
      Mango: "Aluminio 7075 T6",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_RAVEN}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: false,
  },
  {
    id: "patagonia-m10-storm",
    name: "Patagonia M10 Storm Jacket",
    shortName: "M10 Storm",
    brand: "Patagonia",
    category: "chaquetas",
    price: 649,
    currency: "EUR",
    rating: 4.7,
    reviewCount: 94,
    summary:
      "La hardshell definitiva para alpinismo en condiciones extremas. Gore-Tex Pro 3 capas, minimalista, indestructible.",
    badge: "Elección del editor",
    pros: [
      "Gore-Tex Pro 3L de máxima transpirabilidad activa",
      "Capucha con un solo ajuste, compatible con casco",
      "Costuras soldadas — impermeabilidad total garantizada",
      "Fair Trade Certified — producción ética",
    ],
    cons: [
      "Precio alto, especialmente para uso ocasional",
      "Sin forro — necesitas capa intermedia en frío extremo",
    ],
    specs: {
      Peso: "368 g (talla M)",
      Material: "Gore-Tex Pro 3 capas",
      Capucha: "Compatible con casco, ajuste 1 mano",
      Cremallera: "YKK AquaGuard",
      Empaque: "Bolsillo interior",
      Uso: "Alpinismo técnico, escalada de roca y hielo",
    },
    affiliateLink: "{{AFFILIATE_PATAGONIA_M10_STORM}}",
    platform: "Patagonia",
    commission: "hasta 8%",
    featured: true,
    reviewSlug: "chaquetas-patagonia-m10",
  },
  {
    id: "mh-high-exposure",
    name: "Mountain Hardwear High Exposure Gore-Tex Pro Jacket",
    shortName: "High Exposure GTX",
    brand: "Mountain Hardwear",
    category: "chaquetas",
    price: 750,
    currency: "EUR",
    rating: 4.8,
    reviewCount: 67,
    summary:
      "La elección de los alpinistas de élite. Hardshell Gore-Tex Pro 3L para condiciones extremas de alta montaña.",
    pros: [
      "Gore-Tex Pro 40D resistente a la abrasión en roca",
      "Capucha ajustable con una sola mano guanteada",
      "Diseño específico para escalada: sin rozadura bajo mochila",
      "Bolsillos de pecho accesibles con arnés puesto",
    ],
    cons: [
      "El más caro de esta comparativa",
      "Disponibilidad limitada en tiendas físicas españolas",
    ],
    specs: {
      Peso: "381 g (talla M)",
      Material: "Gore-Tex Pro 40D",
      Capucha: "1 sola mano, compatible con casco",
      Cremallera: "YKK AquaGuard doble",
      Bolsillos: "2 pecho + 1 interior",
    },
    affiliateLink: "{{AFFILIATE_MH_HIGH_EXPOSURE_GTX}}",
    platform: "Mountain Hardwear",
    commission: "hasta 10%",
    featured: true,
  },
  {
    id: "patagonia-nano-puff",
    name: "Patagonia Nano Puff Jacket",
    shortName: "Nano Puff",
    brand: "Patagonia",
    category: "chaquetas",
    price: 299,
    currency: "EUR",
    rating: 4.8,
    reviewCount: 543,
    summary:
      "La chaqueta de plumón sintético más vendida del mundo. Ligera, caliente y se comprime como un puño.",
    pros: [
      "PrimaLoft® Gold — mantiene el calor incluso húmedo",
      "Se mete en su propio bolsillo (empaque ultracompacto)",
      "Fair Trade Certified — compromiso social real",
      "Versátil: desde ciudad hasta campo base",
    ],
    cons: [
      "No es transpirable para actividad de alta intensidad",
      "El velcro del cuello engancha fácil con arneses",
    ],
    specs: {
      Peso: "312 g (talla M)",
      Relleno: "PrimaLoft® Gold 60 g/m²",
      Exterior: "10-denier ripstop nylon",
      DWR: "Acabado DWR Bluesign®",
    },
    affiliateLink: "{{AFFILIATE_PATAGONIA_NANO_PUFF}}",
    platform: "Patagonia",
    commission: "hasta 8%",
    featured: false,
  },
  {
    id: "bd-distance-15",
    name: "Black Diamond Distance 15 Pack",
    shortName: "Distance 15",
    brand: "Black Diamond",
    category: "mochilas",
    price: 120,
    currency: "EUR",
    rating: 4.6,
    reviewCount: 228,
    summary:
      "El chaleco de trail running y alpinismo rápido más popular del mercado. 15 litros, 230 gramos, compatible con piolet.",
    badge: "Nuevo 2026",
    pros: [
      "Solo 230 g — increíblemente ligero",
      "Porta-piolet integrado (delantero)",
      "Bolsillos frontales ergonómicos para barritas y phone",
      "Se adapta perfectamente a la forma del torso",
    ],
    cons: [
      "15 L — capacidad mínima para rutas de más de un día",
      "Sin soporte lumbar ni cadera (no apto para cargas pesadas)",
    ],
    specs: {
      Peso: "230 g",
      Capacidad: "15 litros",
      "Porta-piolet": "Sí (delantero, incluido)",
      Bolsillos: "2 frontales + 1 tapa + 2 laterales",
      Tallas: "S/M y L/XL",
    },
    affiliateLink: "{{AFFILIATE_BACKCOUNTRY_BD_DISTANCE_15}}",
    platform: "Backcountry",
    commission: "8–12%",
    featured: true,
  },
  {
    id: "mh-premonition-ul",
    name: "Mountain Hardwear Premonition UL Suit",
    shortName: "Premonition UL",
    brand: "Mountain Hardwear",
    category: "chaquetas",
    price: 550,
    currency: "EUR",
    rating: 4.6,
    reviewCount: 38,
    summary:
      "Traje integral ultraligero para alpinismo de alta montaña. Un único sistema que combina la protección del frío y el viento.",
    pros: [
      "Sistema todo-en-uno (elimina capas múltiples)",
      "Shell Gore-Tex Paclite para el viento y la lluvia",
      "Forro Polartec® en zonas de mayor pérdida de calor",
    ],
    cons: ["Curva de aprendizaje en el ajuste inicial", "Difícil de lavar correctamente"],
    specs: {
      Peso: "750 g (talla M)",
      Shell: "Gore-Tex Paclite 2,5L",
      Forro: "Polartec® Power Stretch® Pro",
      Uso: "Alpinismo >6.000 m, expediciones",
    },
    affiliateLink: "{{AFFILIATE_MH_PREMONITION_UL}}",
    platform: "Mountain Hardwear",
    commission: "hasta 10%",
    featured: false,
  },
];

export function getProductsByCategory(cat: ProductCategory): Product[] {
  return products.filter((p) => p.category === cat);
}

export function getFeaturedProducts(): Product[] {
  return products.filter((p) => p.featured);
}

export function getProductById(id: string): Product | undefined {
  return products.find((p) => p.id === id);
}
