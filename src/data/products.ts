export type ProductCategory =
  | 'Entrenamiento'
  | 'Balones'
  | 'Ropa y Uniformes'
  | 'Accesorios';

export type AudienceGroup = 'Niños' | 'Jóvenes' | 'Adultos';

export type SvgVisualVariant =
  // Ropa y Uniformes - Clubes
  | 'club-realmadrid-kids'
  | 'club-barcelona-kids'
  | 'club-alianza-kids'
  | 'club-mancity-youth'
  | 'club-psg-youth'
  | 'club-universitario-youth'
  | 'club-realmadrid-adult'
  | 'club-boca-adult'
  | 'club-river-adult'
  | 'club-liverpool-adult'
  // Entrenamiento
  | 'train-ladder-kids'
  | 'train-hurdles-kids'
  | 'train-cones-kids'
  | 'train-parachute-kids'
  | 'train-hurdles-youth'
  | 'train-vest-youth'
  | 'train-bands-youth'
  | 'train-rebounder-youth'
  | 'train-pro-set-adult'
  | 'train-kettlebell-adult'
  | 'train-sled-adult'
  | 'train-abwheel-adult'
  // Balones
  | 'ball-n3-kids'
  | 'ball-futsal-kids'
  | 'ball-mini-kids'
  | 'ball-n4-youth'
  | 'ball-futsal-youth'
  | 'ball-multisport-youth'
  | 'ball-n5-match-adult'
  | 'ball-n5-turf-adult'
  | 'ball-futsal-adult'
  // Accesorios
  | 'acc-shinguard-kids'
  | 'acc-gloves-kids'
  | 'acc-bottle-kids'
  | 'acc-backpack-kids'
  | 'acc-gripsocks-youth'
  | 'acc-duffel-youth'
  | 'acc-gloves-youth'
  | 'acc-ktape-youth'
  | 'acc-tactical-xl-adult'
  | 'acc-gloves-adult'
  | 'acc-carbon-shinguard-adult'
  | 'acc-pump-timer-adult';

export interface SizeGuideRow {
  size: string;
  specA: string;
  specB: string;
  recommended: string;
}

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  audiences: AudienceGroup[];
  sport: string;
  clubOrLine?: string;
  price: number;
  sizes: string[];
  shortSpec: string;
  description: string;
  materials: string[];
  careInstructions: string;
  imageUrl?: string;
  svgVariant: SvgVisualVariant;
  sizeGuideTitle: string;
  sizeGuideHeaders: [string, string, string, string];
  sizeGuideRows: SizeGuideRow[];
}

export const CATEGORIES: ProductCategory[] = [
  'Entrenamiento',
  'Balones',
  'Ropa y Uniformes',
  'Accesorios',
];

export const AUDIENCES: AudienceGroup[] = ['Niños', 'Jóvenes', 'Adultos'];

export const PRODUCTS: Product[] = [
  // ==========================================
  // ROPA Y UNIFORMES — NIÑOS (3 clubes)
  // ==========================================
  {
    id: 'kry-rop-n1',
    name: 'Kit Completo Real Madrid Infantil',
    category: 'Ropa y Uniformes',
    audiences: ['Niños'],
    sport: 'Fútbol',
    clubOrLine: 'Real Madrid · Niño',
    price: 89.9,
    sizes: ['6A', '8A', '10A', '12A'],
    shortSpec: 'Camiseta + short blanco clásico con detalles dorados y azul marino',
    description:
      'Equipación infantil inspirada en el conjunto blanco merengue. Tejido ligero Dry-Flow respirable diseñado para el movimiento constante en academias y partidos escolares.',
    materials: [
      '100% poliéster microperforado 140 g/m² de secado rápido',
      'Cintura elástica suave con cordón interno ajustable',
      'Costuras planas antirozaduras en cuello y mangas',
    ],
    careInstructions: 'Lavar a máquina en agua fría (30 °C) del revés; no usar secadora.',
    svgVariant: 'club-realmadrid-kids',
    sizeGuideTitle: 'Guía de tallas infantiles (Camiseta + Short)',
    sizeGuideHeaders: ['Talla', 'Edad aprox.', 'Pecho (cm)', 'Estatura'],
    sizeGuideRows: [
      { size: '6A', specA: '5 – 6 años', specB: '62 – 66 cm', recommended: '110 – 118 cm' },
      { size: '8A', specA: '7 – 8 años', specB: '67 – 71 cm', recommended: '119 – 130 cm' },
      { size: '10A', specA: '9 – 10 años', specB: '72 – 77 cm', recommended: '131 – 142 cm' },
      { size: '12A', specA: '11 – 12 años', specB: '78 – 83 cm', recommended: '143 – 153 cm' },
    ],
  },
  {
    id: 'kry-rop-n2',
    name: 'Kit Completo FC Barcelona Infantil',
    category: 'Ropa y Uniformes',
    audiences: ['Niños'],
    sport: 'Fútbol',
    clubOrLine: 'FC Barcelona · Niño',
    price: 89.9,
    sizes: ['6A', '8A', '10A', '12A'],
    shortSpec: 'Camiseta + short franjas azulgrana con cuello ribeteado dorado',
    description:
      'Conjunto de dos piezas en franjas verticales azul intenso y grana, confeccionado en tela suave anti-enganche para soportar entrenamientos semanales en césped.',
    materials: [
      'Poliéster interlock transpirable con control de humedad',
      'Short deportivo azul marino con ajuste elástico cómodo',
      'Estampado sublimado resistente a lavados frecuentes',
    ],
    careInstructions: 'Lavar con colores similares en ciclo suave; secar a la sombra.',
    svgVariant: 'club-barcelona-kids',
    sizeGuideTitle: 'Guía de tallas infantiles (Camiseta + Short)',
    sizeGuideHeaders: ['Talla', 'Edad aprox.', 'Pecho (cm)', 'Estatura'],
    sizeGuideRows: [
      { size: '6A', specA: '5 – 6 años', specB: '62 – 66 cm', recommended: '110 – 118 cm' },
      { size: '8A', specA: '7 – 8 años', specB: '67 – 71 cm', recommended: '119 – 130 cm' },
      { size: '10A', specA: '9 – 10 años', specB: '72 – 77 cm', recommended: '131 – 142 cm' },
      { size: '12A', specA: '11 – 12 años', specB: '78 – 83 cm', recommended: '143 – 153 cm' },
    ],
  },
  {
    id: 'kry-rop-n3',
    name: 'Kit Completo Alianza Lima Infantil',
    category: 'Ropa y Uniformes',
    audiences: ['Niños'],
    sport: 'Fútbol',
    clubOrLine: 'Alianza Lima · Niño',
    price: 84.9,
    sizes: ['6A', '8A', '10A', '12A'],
    shortSpec: 'Camiseta + short bastones azul marino y blanco blanquiazul',
    description:
      'Kit completo blanquiazul para los más pequeños de la casa. Combina elegancia tradicional con paneles de ventilación lateral ideales para torneos infantiles.',
    materials: [
      'Tejido deportivo KRYRON Air-Mesh de peso pluma',
      'Bastones nítidos de alta definición sin peso extra',
      'Short azul marino con pretina anatómica',
    ],
    careInstructions: 'Lavar a 30 °C sin blanqueadores ni suavizantes.',
    svgVariant: 'club-alianza-kids',
    sizeGuideTitle: 'Guía de tallas infantiles (Camiseta + Short)',
    sizeGuideHeaders: ['Talla', 'Edad aprox.', 'Pecho (cm)', 'Estatura'],
    sizeGuideRows: [
      { size: '6A', specA: '5 – 6 años', specB: '62 – 66 cm', recommended: '110 – 118 cm' },
      { size: '8A', specA: '7 – 8 años', specB: '67 – 71 cm', recommended: '119 – 130 cm' },
      { size: '10A', specA: '9 – 10 años', specB: '72 – 77 cm', recommended: '131 – 142 cm' },
      { size: '12A', specA: '11 – 12 años', specB: '78 – 83 cm', recommended: '143 – 153 cm' },
    ],
  },

  // ==========================================
  // ROPA Y UNIFORMES — JÓVENES (3 clubes)
  // ==========================================
  {
    id: 'kry-rop-j1',
    name: 'Conjunto Deportivo Manchester City Juvenil',
    category: 'Ropa y Uniformes',
    audiences: ['Jóvenes'],
    sport: 'Fútbol',
    clubOrLine: 'Manchester City · Juvenil',
    price: 99.0,
    sizes: ['14A', '16A', 'XS', 'S'],
    shortSpec: 'Camiseta + short celeste cielo con vivos blancos y azul marino',
    description:
      'Conjunto juvenil de corte atlético entallado en tono celeste cielo, pensado para futbolistas adolescentes que buscan frescura y agilidad en entrenamientos intensos.',
    materials: [
      'Poliéster técnico elástico 4-Way en espalda y hombros',
      'Cuello en V reforzado con cinta interna de sudor',
      'Short con aberturas laterales de zancada amplia',
    ],
    careInstructions: 'Lavar en frío y secar colgado lejos de calor directo.',
    svgVariant: 'club-mancity-youth',
    sizeGuideTitle: 'Guía de tallas juveniles',
    sizeGuideHeaders: ['Talla', 'Edad aprox.', 'Pecho (cm)', 'Estatura'],
    sizeGuideRows: [
      { size: '14A', specA: '13 – 14 años', specB: '82 – 86 cm', recommended: '154 – 162 cm' },
      { size: '16A', specA: '14 – 15 años', specB: '86 – 90 cm', recommended: '162 – 168 cm' },
      { size: 'XS', specA: '15 – 16 años', specB: '88 – 92 cm', recommended: '165 – 172 cm' },
      { size: 'S', specA: '16 – 18 años', specB: '92 – 96 cm', recommended: '170 – 176 cm' },
    ],
  },
  {
    id: 'kry-rop-j2',
    name: 'Equipación PSG Edición Nocturna Juvenil',
    category: 'Ropa y Uniformes',
    audiences: ['Jóvenes'],
    sport: 'Fútbol',
    clubOrLine: 'PSG · Juvenil',
    price: 104.0,
    sizes: ['14A', '16A', 'XS', 'S', 'M'],
    shortSpec: 'Azul noche profundo con franja central roja y ribetes blancos',
    description:
      'Diseño urbano-deportivo de estética parisina nocturna con franja central contrastante. Ideal tanto para partidos juveniles como para uso diario.',
    materials: [
      'Microfibra deportiva de alta transpirabilidad',
      'Zonas laterales de malla láser refrigerante',
      'Short oscuro a juego con detalle en contraste',
    ],
    careInstructions: 'Lavar al revés con agua fría; no planchar estampados.',
    svgVariant: 'club-psg-youth',
    sizeGuideTitle: 'Guía de tallas juveniles',
    sizeGuideHeaders: ['Talla', 'Edad aprox.', 'Pecho (cm)', 'Estatura'],
    sizeGuideRows: [
      { size: '14A', specA: '13 – 14 años', specB: '82 – 86 cm', recommended: '154 – 162 cm' },
      { size: '16A', specA: '14 – 15 años', specB: '86 – 90 cm', recommended: '162 – 168 cm' },
      { size: 'XS', specA: '15 – 16 años', specB: '88 – 92 cm', recommended: '165 – 172 cm' },
      { size: 'S / M', specA: '16 – 18 años', specB: '92 – 100 cm', recommended: '170 – 178 cm' },
    ],
  },
  {
    id: 'kry-rop-j3',
    name: 'Camiseta & Short Universitario Juvenil',
    category: 'Ropa y Uniformes',
    audiences: ['Jóvenes'],
    sport: 'Fútbol',
    clubOrLine: 'Universitario · Juvenil',
    price: 94.0,
    sizes: ['14A', '16A', 'XS', 'S'],
    shortSpec: 'Tono crema clásico con cuello y puños en guinda intenso',
    description:
      'Equipación juvenil en color crema tradicional con detalles guinda de contraste. Tela resistente a tirones y lavados continuos de liga escolar o academia.',
    materials: [
      'Poliéster Piqué deportivo de textura suave',
      'Cuello tipo polo atlético con acabado limpio',
      'Short crema o guinda con ajuste ergonómico',
    ],
    careInstructions: 'Lavar separado de prendas oscuras a 30 °C.',
    svgVariant: 'club-universitario-youth',
    sizeGuideTitle: 'Guía de tallas juveniles',
    sizeGuideHeaders: ['Talla', 'Edad aprox.', 'Pecho (cm)', 'Estatura'],
    sizeGuideRows: [
      { size: '14A', specA: '13 – 14 años', specB: '82 – 86 cm', recommended: '154 – 162 cm' },
      { size: '16A', specA: '14 – 15 años', specB: '86 – 90 cm', recommended: '162 – 168 cm' },
      { size: 'XS', specA: '15 – 16 años', specB: '88 – 92 cm', recommended: '165 – 172 cm' },
      { size: 'S', specA: '16 – 18 años', specB: '92 – 96 cm', recommended: '170 – 176 cm' },
    ],
  },

  // ==========================================
  // ROPA Y UNIFORMES — ADULTOS (4 clubes)
  // ==========================================
  {
    id: 'kry-rop-a1',
    name: 'Camiseta Oficial Real Madrid Adulto',
    category: 'Ropa y Uniformes',
    audiences: ['Adultos'],
    sport: 'Fútbol',
    clubOrLine: 'Real Madrid · Adulto',
    price: 119.0,
    sizes: ['S', 'M', 'L', 'XL'],
    shortSpec: 'Blanco perla con cuello en V dorado/negro y corte Pro Fit',
    description:
      'Camiseta de alto rendimiento para adulto con patrón anatómico, paneles ventilados bajo los brazos y acabado sobrio en blanco, negro y dorado.',
    materials: [
      'Tejido Jacquard técnico ultra ligero 135 g/m²',
      'Paneles laterales de malla transpirable',
      'Dobladillo posterior curvo para mayor cobertura',
    ],
    careInstructions: 'Lavar a máquina en frío; secar a la sombra sin retorcer.',
    svgVariant: 'club-realmadrid-adult',
    sizeGuideTitle: 'Guía de tallas Adulto (Corte Atlético)',
    sizeGuideHeaders: ['Talla', 'Pecho (cm)', 'Cintura (cm)', 'Estatura aprox.'],
    sizeGuideRows: [
      { size: 'S', specA: '90 – 96 cm', specB: '76 – 82 cm', recommended: '166 – 174 cm' },
      { size: 'M', specA: '97 – 103 cm', specB: '83 – 89 cm', recommended: '174 – 180 cm' },
      { size: 'L', specA: '104 – 111 cm', specB: '90 – 97 cm', recommended: '180 – 187 cm' },
      { size: 'XL', specA: '112 – 120 cm', specB: '98 – 106 cm', recommended: '187 – 195 cm' },
    ],
  },
  {
    id: 'kry-rop-a2',
    name: 'Equipación Boca Juniors Adulto',
    category: 'Ropa y Uniformes',
    audiences: ['Adultos'],
    sport: 'Fútbol',
    clubOrLine: 'Boca Juniors · Adulto',
    price: 124.0,
    sizes: ['S', 'M', 'L', 'XL'],
    shortSpec: 'Azul rey profundo con icónica franja horizontal oro',
    description:
      'Equipación completa xeneize para adulto (camiseta + short) en azul intenso con banda central dorada y tejido de rápida evacuación del sudor.',
    materials: [
      'Poliéster técnico Dry-Flow antitranspirante',
      'Cuello redondo acanalado de alta retención de forma',
      'Short azul con cintura elástica y cordón',
    ],
    careInstructions: 'Lavar a 30 °C del revés sin suavizante.',
    svgVariant: 'club-boca-adult',
    sizeGuideTitle: 'Guía de tallas Adulto',
    sizeGuideHeaders: ['Talla', 'Pecho (cm)', 'Cintura (cm)', 'Estatura aprox.'],
    sizeGuideRows: [
      { size: 'S', specA: '90 – 96 cm', specB: '76 – 82 cm', recommended: '166 – 174 cm' },
      { size: 'M', specA: '97 – 103 cm', specB: '83 – 89 cm', recommended: '174 – 180 cm' },
      { size: 'L', specA: '104 – 111 cm', specB: '90 – 97 cm', recommended: '180 – 187 cm' },
      { size: 'XL', specA: '112 – 120 cm', specB: '98 – 106 cm', recommended: '187 – 195 cm' },
    ],
  },
  {
    id: 'kry-rop-a3',
    name: 'Camiseta River Plate Adulto',
    category: 'Ropa y Uniformes',
    audiences: ['Adultos'],
    sport: 'Fútbol',
    clubOrLine: 'River Plate · Adulto',
    price: 115.0,
    sizes: ['S', 'M', 'L', 'XL'],
    shortSpec: 'Blanco nítido con banda diagonal roja carmesí y cuello negro',
    description:
      'Camiseta emblemática de banda roja cruzada en diagonal sobre base blanca respirable. Confección ligera para máximo confort en cancha de fútbol 7 o 11.',
    materials: [
      'Fibra sintética ultraligera micro-ventilada',
      'Costuras reforzadas en hombros y sisas',
      'Acabado mate profesional de secado instantáneo',
    ],
    careInstructions: 'Lavar en agua fría con prendas blancas o claras.',
    svgVariant: 'club-river-adult',
    sizeGuideTitle: 'Guía de tallas Adulto',
    sizeGuideHeaders: ['Talla', 'Pecho (cm)', 'Cintura (cm)', 'Estatura aprox.'],
    sizeGuideRows: [
      { size: 'S', specA: '90 – 96 cm', specB: '76 – 82 cm', recommended: '166 – 174 cm' },
      { size: 'M', specA: '97 – 103 cm', specB: '83 – 89 cm', recommended: '174 – 180 cm' },
      { size: 'L', specA: '104 – 111 cm', specB: '90 – 97 cm', recommended: '180 – 187 cm' },
      { size: 'XL', specA: '112 – 120 cm', specB: '98 – 106 cm', recommended: '187 – 195 cm' },
    ],
  },
  {
    id: 'kry-rop-a4',
    name: 'Camiseta Liverpool FC Adulto',
    category: 'Ropa y Uniformes',
    audiences: ['Adultos'],
    sport: 'Fútbol',
    clubOrLine: 'Liverpool FC · Adulto',
    price: 119.0,
    sizes: ['S', 'M', 'L', 'XL'],
    shortSpec: 'Rojo carmesí intenso con finos vivos blancos y corte ergonómico',
    description:
      'Camiseta de estética inglesa en rojo profundo con sutil trama geométrica y puños blancos limpios. Lista para partidos competitivos o entrenamiento nocturno.',
    materials: [
      '100% poliéster reciclado de alto rendimiento',
      'Tecnología de ventilación dorsal con micro-poros',
      'Textura suave interna anti-irritación',
    ],
    careInstructions: 'Lavar a máquina en ciclo frío; no usar plancha sobre logos.',
    svgVariant: 'club-liverpool-adult',
    sizeGuideTitle: 'Guía de tallas Adulto',
    sizeGuideHeaders: ['Talla', 'Pecho (cm)', 'Cintura (cm)', 'Estatura aprox.'],
    sizeGuideRows: [
      { size: 'S', specA: '90 – 96 cm', specB: '76 – 82 cm', recommended: '166 – 174 cm' },
      { size: 'M', specA: '97 – 103 cm', specB: '83 – 89 cm', recommended: '174 – 180 cm' },
      { size: 'L', specA: '104 – 111 cm', specB: '90 – 97 cm', recommended: '180 – 187 cm' },
      { size: 'XL', specA: '112 – 120 cm', specB: '98 – 106 cm', recommended: '187 – 195 cm' },
    ],
  },

  // ==========================================
  // ENTRENAMIENTO — NIÑOS (4 productos)
  // ==========================================
  {
    id: 'kry-ent-n1',
    name: 'Escalera de Agilidad Infantil 4 m',
    category: 'Entrenamiento',
    audiences: ['Niños'],
    sport: 'Coordinación y Fútbol Formativo',
    price: 49.0,
    sizes: ['4 m (8 peldaños)'],
    shortSpec: 'Peldaños planos seguros anti-tropiezos + bolsa de transporte',
    description:
      'Diseñada específicamente para pies pequeños y sesiones lúdicas de psicomotricidad. Sus peldaños planos de PVC blando evitan tropiezos en césped, patio o losa.',
    materials: [
      'Peldaños planos flexibles de polipropileno suave',
      'Cintas de nailon ajustables con seguro rápido',
      'Funda compacta con cierre incluida',
    ],
    careInstructions: 'Sacudir arena o pasto y guardar enrollada en su bolsa.',
    svgVariant: 'train-ladder-kids',
    sizeGuideTitle: 'Especificaciones de medida infantil',
    sizeGuideHeaders: ['Modelo', 'Largo total', 'Peldaños', 'Edad sugerida'],
    sizeGuideRows: [
      { size: '4 m (8 peldaños)', specA: '4.0 metros', specB: '8 peldaños planos', recommended: 'Niños 5 a 12 años' },
    ],
  },
  {
    id: 'kry-ent-n2',
    name: 'Mini Vallas de Coordinación Kids (Set ×4)',
    category: 'Entrenamiento',
    audiences: ['Niños'],
    sport: 'Atletismo y Fútbol Infantil',
    price: 58.0,
    sizes: ['15 cm (Set ×4)'],
    shortSpec: 'Altura segura de 15 cm · PVC flexible que cede al contacto',
    description:
      'Set de 4 mini vallas de color azul neón de alta visibilidad para enseñar zancada, saltos bilaterales y elevación de rodillas sin riesgo de golpes.',
    materials: [
      'Tubos de PVC ultraligero de retorno elástico',
      'Bases anchas antideslizantes para interior y exterior',
    ],
    careInstructions: 'Limpiar con paño húmedo después de entrenar en campo.',
    svgVariant: 'train-hurdles-kids',
    sizeGuideTitle: 'Dimensiones de seguridad infantil',
    sizeGuideHeaders: ['Set', 'Altura', 'Ancho', 'Uso recomendado'],
    sizeGuideRows: [
      { size: '15 cm (Set ×4)', specA: '15 cm', specB: '45 cm', recommended: 'Niños 5 a 11 años' },
    ],
  },
  {
    id: 'kry-ent-n3',
    name: 'Conos Bajos Flexibles Infantil (Set ×12)',
    category: 'Entrenamiento',
    audiences: ['Niños'],
    sport: 'Multideporte Formativo',
    price: 34.0,
    sizes: ['Set ×12 + Porta-conos'],
    shortSpec: 'Platos suaves anti-aplastamiento · Alta visibilidad bicolor',
    description:
      'Juego de 12 platos demarcadores flexibles que recuperan su forma al ser pisados. Ideales para circuitos de slalom, juegos de reacción y mini arcos.',
    materials: [
      'Polietileno blando LDPE anti-grietas',
      'Soporte plástico central para apilado rápido',
    ],
    careInstructions: 'Guardar apilados en el soporte evitando exposición continua al sol.',
    svgVariant: 'train-cones-kids',
    sizeGuideTitle: 'Detalle del set',
    sizeGuideHeaders: ['Presentación', 'Diámetro', 'Altura', 'Incluye'],
    sizeGuideRows: [
      { size: 'Set ×12', specA: '19 cm', specB: '5 cm', recommended: '12 platos + porta-conos' },
    ],
  },
  {
    id: 'kry-ent-n4',
    name: 'Paracaídas de Resistencia Ligero Kids',
    category: 'Entrenamiento',
    audiences: ['Niños'],
    sport: 'Velocidad y Sprint Infantil',
    price: 54.0,
    sizes: ['Junior 42"'],
    shortSpec: 'Cinturón regulable 55–85 cm · Resistencia suave progresiva',
    description:
      'Paracaídas de entrenamiento aerodinámico calibrado con apertura reducida para niños de 7 a 12 años, ayudando a mejorar postura de carrera y arranque explosivo.',
    materials: [
      'Tela Tafetán impermeable con paneles estabilizadores de malla',
      'Cinturón acolchado con hebilla de liberación rápida 360°',
    ],
    careInstructions: 'Secar antes de doblar en su estuche si se usó en césped húmedo.',
    svgVariant: 'train-parachute-kids',
    sizeGuideTitle: 'Especificaciones Junior',
    sizeGuideHeaders: ['Talla', 'Diámetro copa', 'Resistencia', 'Edad sugerida'],
    sizeGuideRows: [
      { size: 'Junior 42"', specA: '106 cm (42")', specB: '4 – 6 kg suaves', recommended: 'Niños 7 a 12 años' },
    ],
  },

  // ==========================================
  // ENTRENAMIENTO — JÓVENES (4 productos)
  // ==========================================
  {
    id: 'kry-ent-j1',
    name: 'Vallas de Salto Regulables Pro (Set ×4)',
    category: 'Entrenamiento',
    audiences: ['Jóvenes'],
    sport: 'Pliometría y Velocidad',
    price: 89.0,
    sizes: ['Regulable 20–40 cm'],
    shortSpec: '3 alturas ajustables (20 / 30 / 40 cm) · Plegables',
    description:
      'Vallas telescópicas para categorías sub-13 a sub-18. Permite progresar desde frecuencia rápida a saltos pliométricos de potencia sin cambiar de equipo.',
    materials: [
      'Estructura ABS de alto impacto con giro de seguridad',
      'Sistema de clic rápido para ajuste de altura sin herramientas',
    ],
    careInstructions: 'Plegar tras finalizar la sesión y guardar en bolso deportivo.',
    svgVariant: 'train-hurdles-youth',
    sizeGuideTitle: 'Niveles de ajuste',
    sizeGuideHeaders: ['Set', 'Alturas', 'Ancho barra', 'Público'],
    sizeGuideRows: [
      { size: 'Regulable', specA: '20 / 30 / 40 cm', specB: '46 cm', recommended: 'Jóvenes 12 a 18 años' },
    ],
  },
  {
    id: 'kry-ent-j2',
    name: 'Chaleco Lastrado Ligero 5 kg',
    category: 'Entrenamiento',
    audiences: ['Jóvenes'],
    sport: 'Fútbol, Básquet y Funcional',
    price: 129.0,
    sizes: ['XS–M (5 kg)'],
    shortSpec: 'Peso distribuido en microarena · Correas dobles sin rebote',
    description:
      'Chaleco anatómico de 5 kg pensado para desarrollo físico juvenil seguro: mantiene el centro de gravedad estable durante sprints, saltos y ejercicios de core.',
    materials: [
      'Neopreno transpirable resistente al sudor',
      'Bolsas selladas de microarena de hierro',
      'Bandas reflectantes para entrenamiento vespertino',
    ],
    careInstructions: 'Ventilar después de usar y limpiar superficie con paño húmedo.',
    svgVariant: 'train-vest-youth',
    sizeGuideTitle: 'Ajuste corporal juvenil',
    sizeGuideHeaders: ['Talla', 'Carga fija', 'Contorno pecho', 'Uso'],
    sizeGuideRows: [
      { size: 'XS–M (5 kg)', specA: '5.0 kg', specB: '78 – 102 cm', recommended: 'Jóvenes 14+ años' },
    ],
  },
  {
    id: 'kry-ent-j3',
    name: 'Bandas Elásticas de Resistencia Juvenil',
    category: 'Entrenamiento',
    audiences: ['Jóvenes'],
    sport: 'Movilidad, Prevención y Fuerza',
    price: 69.0,
    sizes: ['Set 4 Niveles'],
    shortSpec: 'Látex natural multicapa · De 5 kg a 28 kg progresivos',
    description:
      'Pack de 4 bandas cerradas para calentamiento previo al partido, fortalecimiento de rodillas y tobillos, y ejercicios de tracción.',
    materials: [
      'Látex natural 100% libre de quiebres',
      'Bolsa de transporte y guía básica de ejercicios',
    ],
    careInstructions: 'No estirar sobre bordes filosos; guardar lejos de calor.',
    svgVariant: 'train-bands-youth',
    sizeGuideTitle: 'Tabla de resistencias',
    sizeGuideHeaders: ['Banda', 'Color', 'Tensión', 'Aplicación'],
    sizeGuideRows: [
      { size: 'Nivel 1', specA: 'Celeste', specB: '5 – 9 kg', recommended: 'Activación y hombros' },
      { size: 'Nivel 2', specA: 'Azul Eléctrico', specB: '9 – 15 kg', recommended: 'Movilidad y técnica' },
      { size: 'Nivel 3', specA: 'Azul Rey', specB: '14 – 22 kg', recommended: 'Pierna y core' },
      { size: 'Nivel 4', specA: 'Negro/Azul', specB: '20 – 28 kg', recommended: 'Dominadas asistidas' },
    ],
  },
  {
    id: 'kry-ent-j4',
    name: 'Reboteador de Pases Portátil 1×1 m',
    category: 'Entrenamiento',
    audiences: ['Jóvenes'],
    sport: 'Fútbol (Control y Primer Toque)',
    price: 169.0,
    sizes: ['100 × 100 cm'],
    shortSpec: 'Ángulo ajustable · Estructura metálica plegable con estacas',
    description:
      'Pared de rebote portátil de respuesta rápida para perfeccionar pase raso, control orientado y volea en casa o cancha sintética.',
    materials: [
      'Tubo de acero con recubrimiento anticorrosivo',
      'Red de polietileno de alta tensión con 20 tensores elásticos',
      '4 estacas en U para fijación en césped',
    ],
    careInstructions: 'Plegar después de uso y revisar tensión de elásticos.',
    svgVariant: 'train-rebounder-youth',
    sizeGuideTitle: 'Dimensiones del reboteador',
    sizeGuideHeaders: ['Tamaño', 'Superficie red', 'Ángulos', 'Peso'],
    sizeGuideRows: [
      { size: '100 × 100 cm', specA: '1.0 m²', specB: '4 posiciones', recommended: '4.6 kg (Portátil)' },
    ],
  },

  // ==========================================
  // ENTRENAMIENTO — ADULTOS (4 productos)
  // ==========================================
  {
    id: 'kry-ent-a1',
    name: 'Set Profesional Entrenamiento Funcional',
    category: 'Entrenamiento',
    audiences: ['Adultos'],
    sport: 'Fútbol, Atletismo y Cross-Training',
    price: 139.0,
    sizes: ['Pro 6 m'],
    shortSpec: 'Escalera Pro 6m + 4 vallas altas + bandas de potencia + mochila',
    description:
      'Kit integral para preparadores físicos y atletas adultos. Combina velocidad lineal, saltabilidad y resistencia elástica en un solo paquete portátil.',
    materials: [
      'Escalera profesional de 12 peldaños reforzados',
      '4 vallas de velocidad de 30 cm + 2 power bands',
      'Maletín técnico de traslado incluido',
    ],
    careInstructions: 'Limpiar con paño húmedo tras uso en tierra o césped.',
    imageUrl: '/src/assets/images/cat_entrenamiento_1796488224601.jpg',
    svgVariant: 'train-pro-set-adult',
    sizeGuideTitle: 'Contenido del Set Pro',
    sizeGuideHeaders: ['Elemento', 'Cantidad', 'Medida', 'Uso'],
    sizeGuideRows: [
      { size: 'Escalera Pro', specA: '1 unidad', specB: '6.0 metros / 12 peldaños', recommended: 'Agilidad y pies rápidos' },
      { size: 'Vallas Pro', specA: '4 unidades', specB: '30 cm altura', recommended: 'Pliometría' },
      { size: 'Power Bands', specA: '2 unidades', specB: '15–35 kg', recommended: 'Potencia y sprint' },
    ],
  },
  {
    id: 'kry-ent-a2',
    name: 'Kettlebell / Pesa Rusa Hierro Fundido',
    category: 'Entrenamiento',
    audiences: ['Adultos'],
    sport: 'Fuerza, Funcional y Gimnasio',
    price: 118.0,
    sizes: ['12 kg', '16 kg', '20 kg'],
    shortSpec: 'Base plana anti-rodamiento · Recubrimiento protector de neopreno',
    description:
      'Pesa rusa calibrada de hierro fundido de una sola pieza con asa ancha ergonómica para swings, sentadillas goblet y levantamientos turcos.',
    materials: [
      'Núcleo sólido de hierro fundido sin soldaduras',
      'Revestimiento exterior de neopreno protector para pisos',
      'Asa texturizada para agarre firme con o sin magnesio',
    ],
    careInstructions: 'Limpiar asa con paño seco después de entrenar.',
    svgVariant: 'train-kettlebell-adult',
    sizeGuideTitle: 'Selección de peso recomendado',
    sizeGuideHeaders: ['Peso', 'Diámetro asa', 'Nivel', 'Ejercicios clave'],
    sizeGuideRows: [
      { size: '12 kg', specA: '33 mm', specB: 'Intermedio', recommended: 'Press, remo, movilidad' },
      { size: '16 kg', specA: '35 mm', specB: 'Estándar Atlético', recommended: 'Swings, goblet squat' },
      { size: '20 kg', specA: '36 mm', specB: 'Avanzado', recommended: 'Potencia de cadera y peso muerto' },
    ],
  },
  {
    id: 'kry-ent-a3',
    name: 'Trineo de Potencia & Arrastre Pro',
    category: 'Entrenamiento',
    audiences: ['Adultos'],
    sport: 'Velocidad Explosiva y Rugby/Fútbol',
    price: 215.0,
    sizes: ['Pro (Hasta 90 kg)'],
    shortSpec: 'Base acero para césped/caucho + arnés acolchado de cintura',
    description:
      'Trineo de arrastre para desarrollar aceleración en los primeros 10 metros. Compatible con discos olímpicos y estándar mediante eje central desmontable.',
    materials: [
      'Chasis de acero calibre 11 con pintura electrostática mate',
      'Correa de arrastre de 3 metros + chaleco/arnés reforzado',
      'Patines curvos que no dañan el césped sintético',
    ],
    careInstructions: 'Almacenar bajo techo y secar patines tras uso en pasto mojado.',
    svgVariant: 'train-sled-adult',
    sizeGuideTitle: 'Capacidad técnica',
    sizeGuideHeaders: ['Versión', 'Carga máx.', 'Compatibilidad discos', 'Superficie'],
    sizeGuideRows: [
      { size: 'Pro', specA: '90 kg en discos', specB: '28 mm y 50 mm', recommended: 'Césped sintético, natural o caucho' },
    ],
  },
  {
    id: 'kry-ent-a4',
    name: 'Rodillo Abdominal + Bandas Alta Tensión',
    category: 'Entrenamiento',
    audiences: ['Adultos'],
    sport: 'Core y Preparación Física',
    price: 78.0,
    sizes: ['Kit Pro'],
    shortSpec: 'Rueda doble estabilidad + tapete rodillas + 2 bandas heavy',
    description:
      'Combo diseñado para fortalecer zona media, espalda baja y cadena posterior sin ocupar espacio en casa o en el vestuario del club.',
    materials: [
      'Eje de acero inoxidable con doble rueda de goma antideslizante',
      'Almohadilla EVA de alta densidad para rodillas',
      '2 bandas látex alta tensión (22 kg y 35 kg)',
    ],
    careInstructions: 'Limpiar ruedas y tapete con paño húmedo.',
    svgVariant: 'train-abwheel-adult',
    sizeGuideTitle: 'Especificaciones del combo',
    sizeGuideHeaders: ['Componente', 'Medida', 'Capacidad', 'Detalle'],
    sizeGuideRows: [
      { size: 'Rueda Ab Pro', specA: '18 cm diámetro', specB: 'Hasta 140 kg', recommended: 'Doble rueda estable' },
      { size: 'Bandas Heavy', specA: '208 cm loop', specB: '22 kg y 35 kg', recommended: 'Resistencia alta adulto' },
    ],
  },

  // ==========================================
  // BALONES — NIÑOS (3 productos)
  // ==========================================
  {
    id: 'kry-bal-n1',
    name: 'Balón Fútbol N.º 3 Ligero Infantil',
    category: 'Balones',
    audiences: ['Niños'],
    sport: 'Fútbol Infantil',
    price: 55.0,
    sizes: ['N.º 3 (5–8 años)'],
    shortSpec: 'Peso reducido 290 g · Cubierta acolchada EVA para pies pequeños',
    description:
      'Calibrado especialmente para niños de 5 a 8 años. Su capa interna de espuma amortigua el impacto al patear y facilita la técnica de pase y conducción.',
    materials: [
      'Cubierta TPU suave de alta resistencia a raspaduras',
      'Forro interior EVA acolchado de 3.5 mm',
      'Cámara de butilo de retención prolongada',
    ],
    careInstructions: 'Inflar a 6–7 PSI humedeciendo la aguja antes de insertar.',
    svgVariant: 'ball-n3-kids',
    sizeGuideTitle: 'Especificaciones Balón N.º 3',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Edad sugerida'],
    sizeGuideRows: [
      { size: 'N.º 3', specA: '58 – 60 cm', specB: '280 – 300 g', recommended: 'Niños 5 a 8 años' },
    ],
  },
  {
    id: 'kry-bal-n2',
    name: 'Balón Futsal Junior Suave',
    category: 'Balones',
    audiences: ['Niños'],
    sport: 'Futsal Escolar / Losa',
    price: 59.0,
    sizes: ['Junior (8–11 años)'],
    shortSpec: 'Bote controlado · Cubierta resistente para losa y cemento',
    description:
      'Balón de fútbol sala tamaño junior con rebote bajo que permite a los niños dominar el balón en espacios cortos y canchas de cemento escolares.',
    materials: [
      'Cuero sintético PU granulado antideslizante',
      'Relleno interno de fibra para amortiguación de bote',
      '32 paneles cosidos a mano con hilo encerado',
    ],
    careInstructions: 'Presión óptima de 6 a 8 PSI.',
    svgVariant: 'ball-futsal-kids',
    sizeGuideTitle: 'Especificaciones Futsal Junior',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Superficie'],
    sizeGuideRows: [
      { size: 'Junior', specA: '58 – 60 cm', specB: '340 – 370 g', recommended: 'Losa, cemento o coliseo' },
    ],
  },
  {
    id: 'kry-bal-n3',
    name: 'Mini Balón de Control Técnico N.º 1',
    category: 'Balones',
    audiences: ['Niños'],
    sport: 'Fútbol (Técnica y Reflejos)',
    price: 35.0,
    sizes: ['N.º 1 (Técnico)'],
    shortSpec: '15 cm diámetro · Mejora precisión, dominadas y coordinación',
    description:
      'Mini balón compacto ideal para niños que entrenan toque de balón en casa, jardín o calentamiento previo con entrenadores.',
    materials: [
      'Cubierta TPU laminada resistente al agua',
      'Cámara de goma de rebote uniforme',
    ],
    careInstructions: 'Mantener entre 5 y 6 PSI.',
    svgVariant: 'ball-mini-kids',
    sizeGuideTitle: 'Especificaciones Mini N.º 1',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Propósito'],
    sizeGuideRows: [
      { size: 'N.º 1', specA: '46 – 48 cm', specB: '200 – 220 g', recommended: 'Control técnico e infantil' },
    ],
  },

  // ==========================================
  // BALONES — JÓVENES (3 productos)
  // ==========================================
  {
    id: 'kry-bal-j1',
    name: 'Balón Fútbol N.º 4 Entrenamiento Juvenil',
    category: 'Balones',
    audiences: ['Jóvenes'],
    sport: 'Fútbol (Sub-10 a Sub-13)',
    price: 72.0,
    sizes: ['N.º 4 (9–13 años)'],
    shortSpec: 'Construcción híbrida sin costuras expuestas · Alta esfericidad',
    description:
      'Balón oficial N.º 4 para fútbol 7, fútbol 9 y categorías formativas juveniles. Mantiene trayectoria precisa en pases largos y remates.',
    materials: [
      'PU texturizado de 1.1 mm resistente a la abrasión',
      'Paneles híbridos cosidos y sellados contra humedad',
      'Vejiga de butilo balanceada',
    ],
    careInstructions: 'Inflar entre 8 y 9 PSI con aguja lubricada.',
    svgVariant: 'ball-n4-youth',
    sizeGuideTitle: 'Especificaciones Balón N.º 4',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Edad sugerida'],
    sizeGuideRows: [
      { size: 'N.º 4', specA: '63.5 – 66 cm', specB: '350 – 390 g', recommended: 'Niños 9+ y Jóvenes hasta 13 años' },
    ],
  },
  {
    id: 'kry-bal-j2',
    name: 'Balón Futsal Pro Grip Juvenil',
    category: 'Balones',
    audiences: ['Jóvenes'],
    sport: 'Futsal Juvenil',
    price: 76.0,
    sizes: ['62 cm Juvenil'],
    shortSpec: 'Micro-relieve de agarre plantar · Bote reducido de torneo',
    description:
      'Diseñado para pisadas rápidas, amagues y control con la planta del pie en torneos escolares y juveniles de fútbol sala.',
    materials: [
      'PU microfibra con textura hexagonal antideslizante',
      'Cámara con relleno sintético de bajo rebote',
    ],
    careInstructions: 'Inflar a 7–8.5 PSI; limpiar con paño húmedo tras jugar en losa.',
    svgVariant: 'ball-futsal-youth',
    sizeGuideTitle: 'Especificaciones Futsal Juvenil',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Uso'],
    sizeGuideRows: [
      { size: '62 cm', specA: '61 – 63 cm', specB: '390 – 420 g', recommended: 'Torneos juveniles de futsal' },
    ],
  },
  {
    id: 'kry-bal-j3',
    name: 'Balón Baloncesto Street Grip N.º 6',
    category: 'Balones',
    audiences: ['Jóvenes'],
    sport: 'Baloncesto Juvenil y Femenil',
    price: 79.0,
    sizes: ['N.º 6 (Juvenil / Femenil)'],
    shortSpec: 'Canales profundos indoor/outdoor · Agarre superior en asfalto',
    description:
      'Balón tamaño N.º 6 con compuesto de caucho y microfibra que brinda excelente control en botes rápidos y lanzamientos de tres puntos.',
    materials: [
      'Cuero compuesto híbrido resistente al pavimento y duela',
      'Bobinado interno de nailon para forma perfecta',
    ],
    careInstructions: 'Mantener entre 7 y 9 PSI.',
    svgVariant: 'ball-multisport-youth',
    sizeGuideTitle: 'Especificaciones Baloncesto N.º 6',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Categoría'],
    sizeGuideRows: [
      { size: 'N.º 6', specA: '72 – 74 cm', specB: '510 – 567 g', recommended: 'Jóvenes 12–15 años y Femenil' },
    ],
  },

  // ==========================================
  // BALONES — ADULTOS (3 productos)
  // ==========================================
  {
    id: 'kry-bal-a1',
    name: 'Balón Fútbol N.º 5 Pro Match Termosellado',
    category: 'Balones',
    audiences: ['Adultos'],
    sport: 'Fútbol 11 Competitivo',
    price: 115.0,
    sizes: ['N.º 5 Oficial'],
    shortSpec: '12 paneles termosellados · Cero absorción de agua en lluvia',
    description:
      'Balón tope de gama KRYRON para campeonatos adultos. Su sellado térmico elimina costuras expuestas logrando vuelo aerodinámico estable y toque limpio.',
    materials: [
      'PU microtexturizado profesional de 1.3 mm',
      'Capas internas de espuma POE de retorno rápido',
      'Cámara de butilo de alta retención de presión',
    ],
    careInstructions: 'Inflar entre 9 y 11 PSI lubricando la aguja.',
    imageUrl: '/src/assets/images/cat_balones_1796488224952.jpg',
    svgVariant: 'ball-n5-match-adult',
    sizeGuideTitle: 'Especificaciones Balón N.º 5 Pro',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Categoría'],
    sizeGuideRows: [
      { size: 'N.º 5 Oficial', specA: '68.5 – 69.5 cm', specB: '420 – 445 g', recommended: 'Adultos y Sub-15+ Fútbol 11' },
    ],
  },
  {
    id: 'kry-bal-a2',
    name: 'Balón Fútbol N.º 5 Césped Artificial Reforzado',
    category: 'Balones',
    audiences: ['Adultos'],
    sport: 'Fútbol 7 / Grass Sintético',
    price: 89.0,
    sizes: ['N.º 5 Turf'],
    shortSpec: 'Cubierta anti-abrasión para caucho y grass sintético',
    description:
      'Construido específicamente para soportar la fricción del césped artificial y caucho molido sin perder color ni desgastar las uniones.',
    materials: [
      'PU de alta densidad 1.5 mm anti-raspones',
      'Costura híbrida reforzada con respaldo térmico',
    ],
    careInstructions: 'Presión sugerida 8.5–10 PSI.',
    svgVariant: 'ball-n5-turf-adult',
    sizeGuideTitle: 'Especificaciones N.º 5 Turf',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Superficie'],
    sizeGuideRows: [
      { size: 'N.º 5 Turf', specA: '68 – 70 cm', specB: '415 – 440 g', recommended: 'Grass sintético y fútbol 7' },
    ],
  },
  {
    id: 'kry-bal-a3',
    name: 'Balón Futsal Oficial Adulto Low-Bounce',
    category: 'Balones',
    audiences: ['Adultos'],
    sport: 'Futsal Adulto',
    price: 85.0,
    sizes: ['Oficial Adulto (62–64 cm)'],
    shortSpec: 'Peso oficial 420 g · Rebote regulado para precisión máxima',
    description:
      'Balón oficial de fútbol sala adulto con respuesta firme al disparo y bote controlado en coliseo o losa deportiva.',
    materials: [
      'Microfibra mate de tacto suave y control óptimo',
      'Válvula reemplazable de retención hermética',
    ],
    careInstructions: 'Inflar entre 7.5 y 9 PSI.',
    svgVariant: 'ball-futsal-adult',
    sizeGuideTitle: 'Especificaciones Futsal Adulto',
    sizeGuideHeaders: ['Talla', 'Circunferencia', 'Peso', 'Uso'],
    sizeGuideRows: [
      { size: 'Oficial Adulto', specA: '62 – 64 cm', specB: '410 – 440 g', recommended: 'Ligas adultas de futsal' },
    ],
  },

  // ==========================================
  // ACCESORIOS — NIÑOS (4 productos)
  // ==========================================
  {
    id: 'kry-acc-n1',
    name: 'Canilleras Anatómicas Infantiles',
    category: 'Accesorios',
    audiences: ['Niños'],
    sport: 'Fútbol Infantil',
    price: 36.0,
    sizes: ['XS (5–8A)', 'S (9–12A)'],
    shortSpec: 'Placa rígida ligera + tobillera acolchada + doble velcro',
    description:
      'Protección completa de tibia y tobillo para niños que inician en el fútbol. Su forma anatómica evita que giren o incomoden al correr.',
    materials: [
      'Carcasa de polipropileno rígido resistente a impactos',
      'Espuma EVA ventilada de 5 mm en el interior',
      'Tobillera elástica integrada con doble correa',
    ],
    careInstructions: 'Limpiar con paño húmedo y dejar ventilar fuera de la mochila.',
    svgVariant: 'acc-shinguard-kids',
    sizeGuideTitle: 'Guía de canilleras infantiles',
    sizeGuideHeaders: ['Talla', 'Alto placa', 'Estatura niño', 'Edad aprox.'],
    sizeGuideRows: [
      { size: 'XS', specA: '14 cm', specB: '105 – 125 cm', recommended: '5 – 8 años' },
      { size: 'S', specA: '16.5 cm', specB: '126 – 145 cm', recommended: '9 – 12 años' },
    ],
  },
  {
    id: 'kry-acc-n2',
    name: 'Guantes de Arquero Junior Grip',
    category: 'Accesorios',
    audiences: ['Niños'],
    sport: 'Fútbol (Arquero Infantil)',
    price: 58.0,
    sizes: ['Talla 4', 'Talla 5', 'Talla 6'],
    shortSpec: 'Palma látex 3 mm + protección flexible en dedos',
    description:
      'Guantes diseñados para dar confianza a pequeños arqueros: palma suave de buen agarre y muñequera ancha fácil de ajustar por sí mismos.',
    materials: [
      'Palma látex sintético 3 mm de alta duración',
      'Dorso de EVA acolchado respirable',
      'Cinta velcro envolvente de ajuste rápido',
    ],
    careInstructions: 'Lavar a mano con agua tibia sin jabón abrasivo y secar a la sombra.',
    svgVariant: 'acc-gloves-kids',
    sizeGuideTitle: 'Tallas de guantes Junior',
    sizeGuideHeaders: ['Talla', 'Largo palma', 'Edad aprox.', 'Corte'],
    sizeGuideRows: [
      { size: 'Talla 4', specA: '13.5 – 14.5 cm', specB: '6 – 7 años', recommended: 'Corte Flat cómodo' },
      { size: 'Talla 5', specA: '14.6 – 15.8 cm', specB: '8 – 9 años', recommended: 'Corte Flat cómodo' },
      { size: 'Talla 6', specA: '15.9 – 16.9 cm', specB: '10 – 11 años', recommended: 'Corte Flat cómodo' },
    ],
  },
  {
    id: 'kry-acc-n3',
    name: 'Tomatodo Deportivo Infantil 500 ml',
    category: 'Accesorios',
    audiences: ['Niños'],
    sport: 'Hidratación Multideporte',
    price: 26.0,
    sizes: ['500 ml'],
    shortSpec: 'Boquilla push-pull antiderrames · Libre de BPA · Agarre ergonómico',
    description:
      'Tomatodo ligero pensado para manos infantiles con tapa hermética a prueba de fugas en la mochila y cuerpo texturizado fácil de sujetar.',
    materials: [
      'Polipropileno alimentario libre de BPA y ftalatos',
      'Boquilla de silicona suave de flujo rápido',
    ],
    careInstructions: 'Lavar con agua jabonosa después de cada entrenamiento.',
    svgVariant: 'acc-bottle-kids',
    sizeGuideTitle: 'Especificaciones del tomatodo',
    sizeGuideHeaders: ['Capacidad', 'Altura', 'Diámetro', 'Material'],
    sizeGuideRows: [
      { size: '500 ml', specA: '20.5 cm', specB: '7.0 cm', recommended: 'Polipropileno BPA-Free' },
    ],
  },
  {
    id: 'kry-acc-n4',
    name: 'Mochila Porta-Balón Infantil',
    category: 'Accesorios',
    audiences: ['Niños'],
    sport: 'Academias y Uso Escolar',
    price: 68.0,
    sizes: ['Junior 22 L'],
    shortSpec: 'Compartimento frontal para balón N.º 3 o 4 + bolsillos laterales',
    description:
      'Mochila compacta y ligera con soporte frontal para el balón, espacio interior para uniforme, tomatodo y canilleras, y espalda acolchada.',
    materials: [
      'Poliéster Ripstop 600D repelente al agua',
      'Tirantes acolchados con cinta reflectante',
    ],
    careInstructions: 'Limpiar con paño húmedo; no meter en secadora.',
    svgVariant: 'acc-backpack-kids',
    sizeGuideTitle: 'Dimensiones Junior 22 L',
    sizeGuideHeaders: ['Capacidad', 'Alto × Ancho', 'Profundidad', 'Edad sugerida'],
    sizeGuideRows: [
      { size: '22 Litros', specA: '41 × 29 cm', specB: '18 cm', recommended: 'Niños 5 a 11 años' },
    ],
  },

  // ==========================================
  // ACCESORIOS — JÓVENES (4 productos)
  // ==========================================
  {
    id: 'kry-acc-j1',
    name: 'Medias Antideslizantes Pro Grip',
    category: 'Accesorios',
    audiences: ['Jóvenes'],
    sport: 'Fútbol, Futsal y Pádel',
    price: 29.0,
    sizes: ['35–39', '40–43'],
    shortSpec: 'Almohadillas de silicona plantar · Evita deslizamiento en el botín',
    description:
      'Medias técnicas con nodos de tracción externos e internos que fijan el pie dentro de la zapatilla o chimpún, mejorando cambios de dirección y reduciendo ampollas.',
    materials: [
      '75% algodón peinado + 20% poliamida + 5% elastano',
      'Compresión elástica en arco plantar y tobillo',
    ],
    careInstructions: 'Lavar al revés en agua fría; no usar secadora.',
    svgVariant: 'acc-gripsocks-youth',
    sizeGuideTitle: 'Equivalencia de tallas de calzado',
    sizeGuideHeaders: ['Talla media', 'Calzado EUR', 'Largo pie', 'Altura caña'],
    sizeGuideRows: [
      { size: '35–39', specA: '35 a 39', specB: '22 – 25 cm', recommended: 'Media pantorrilla' },
      { size: '40–43', specA: '40 a 43', specB: '25.5 – 28 cm', recommended: 'Media pantorrilla' },
    ],
  },
  {
    id: 'kry-acc-j2',
    name: 'Maletín Deportivo Mediano Kryron',
    category: 'Accesorios',
    audiences: ['Jóvenes'],
    sport: 'Entrenamiento y Viajes Cortos',
    price: 89.0,
    sizes: ['32 Litros'],
    shortSpec: 'Compartimento ventilado para zapatillas + correa acolchada',
    description:
      'Maletín estructurado ideal para jóvenes deportistas que llevan chimpunes, ropa húmeda y balón en compartimentos separados y ventilados.',
    materials: [
      'Poliéster balístico resistente al desgaste',
      'Base impermeable fácil de limpiar',
      'Cierres metálicos reforzados',
    ],
    careInstructions: 'Limpiar con paño húmedo y ventilar compartimento de calzado.',
    svgVariant: 'acc-duffel-youth',
    sizeGuideTitle: 'Dimensiones del maletín',
    sizeGuideHeaders: ['Capacidad', 'Largo', 'Alto × Ancho', 'Incluye'],
    sizeGuideRows: [
      { size: '32 Litros', specA: '50 cm', specB: '26 × 25 cm', recommended: 'Bolsillo lateral para zapatillas' },
    ],
  },
  {
    id: 'kry-acc-j3',
    name: 'Guantes de Arquero Juveniles Titan',
    category: 'Accesorios',
    audiences: ['Jóvenes'],
    sport: 'Fútbol Juvenil',
    price: 78.0,
    sizes: ['Talla 7', 'Talla 8'],
    shortSpec: 'Látex alemán 4 mm · Corte híbrido de máximo contacto',
    description:
      'Equilibrio perfecto entre agarre profesional y durabilidad en césped sintético para porteros de 12 a 17 años.',
    materials: [
      'Palma látex 4 mm con amortiguación de impacto',
      'Dorso de neopreno flexible con zona de despeje de puños',
    ],
    careInstructions: 'Humedecer ligeramente antes del partido; lavar a mano.',
    svgVariant: 'acc-gloves-youth',
    sizeGuideTitle: 'Tallas de guantes Juveniles',
    sizeGuideHeaders: ['Talla', 'Largo palma', 'Edad aprox.', 'Corte'],
    sizeGuideRows: [
      { size: 'Talla 7', specA: '17.0 – 18.2 cm', specB: '12 – 14 años', recommended: 'Híbrido Roll-Negative' },
      { size: 'Talla 8', specA: '18.3 – 19.4 cm', specB: '15 – 17 años', recommended: 'Híbrido Roll-Negative' },
    ],
  },
  {
    id: 'kry-acc-j4',
    name: 'Cinta Kinesiológica Deportiva (Pack ×2)',
    category: 'Accesorios',
    audiences: ['Jóvenes'],
    sport: 'Soporte Muscular y Articular',
    price: 32.0,
    sizes: ['5 cm × 5 m (×2 rollos)'],
    shortSpec: 'Algodón elástico 170% · Adhesivo acrílico resistente al sudor',
    description:
      'Pack de 2 rollos en negro y azul eléctrico para soporte funcional de rodilla, hombro, tobillo o gemelos sin restringir el rango de movimiento.',
    materials: [
      'Algodón transpirable libre de látex',
      'Adhesivo hipoalergénico resistente al agua hasta 4 días',
    ],
    careInstructions: 'Aplicar sobre piel limpia y seca 30 minutos antes de entrenar.',
    svgVariant: 'acc-ktape-youth',
    sizeGuideTitle: 'Especificaciones del pack',
    sizeGuideHeaders: ['Contenido', 'Ancho', 'Largo por rollo', 'Elasticidad'],
    sizeGuideRows: [
      { size: 'Pack ×2', specA: '5.0 cm', specB: '5.0 metros', recommended: 'Hasta 170% longitudinal' },
    ],
  },

  // ==========================================
  // ACCESORIOS — ADULTOS (4 productos)
  // ==========================================
  {
    id: 'kry-acc-a1',
    name: 'Mochila Táctica Deportiva XL + Termo',
    category: 'Accesorios',
    audiences: ['Adultos'],
    sport: 'Gimnasio, Fútbol y Viaje',
    price: 135.0,
    sizes: ['XL 38 Litros'],
    shortSpec: 'Lona 900D repelente al agua + termo acero inoxidable 750 ml',
    description:
      'Equipaje deportivo robusto para jornadas completas de oficina, gimnasio y cancha. Incluye compartimento acolchado para laptop, bolsillo húmedo y termo térmico.',
    materials: [
      'Lona balística 900D anti-abrasión y cierres sellados',
      'Termo acero 18/8 doble pared (frío 18 h)',
      'Panel trasero ergonómico de flujo de aire',
    ],
    careInstructions: 'Limpiar mochila con paño húmedo; lavar termo a mano.',
    imageUrl: '/src/assets/images/cat_accesorios_1796488225620.jpg',
    svgVariant: 'acc-tactical-xl-adult',
    sizeGuideTitle: 'Capacidades y medidas',
    sizeGuideHeaders: ['Artículo', 'Capacidad', 'Medidas', 'Uso'],
    sizeGuideRows: [
      { size: 'Mochila/Maletín XL', specA: '38 Litros', specB: '52 × 32 × 23 cm', recommended: 'Equipo completo + laptop 16"' },
      { size: 'Termo Kryron', specA: '750 ml', specB: '26.5 × 7.5 cm', recommended: 'Acero térmico BPA-Free' },
    ],
  },
  {
    id: 'kry-acc-a2',
    name: 'Guantes de Arquero Profesional Match',
    category: 'Accesorios',
    audiences: ['Adultos'],
    sport: 'Fútbol Competitivo Adulto',
    price: 112.0,
    sizes: ['Talla 9', 'Talla 10', 'Talla 11'],
    shortSpec: 'Látex Contact Grip 4 mm · Doble vuelta elástica en muñeca',
    description:
      'Guante de nivel partido para arqueros exigentes. Ofrece agarre inmediato en remates potentes y estabilidad de muñeca gracias a su vendaje elástico doble.',
    materials: [
      'Palma látex alemán Contact 4 mm con gel interno antideslizante',
      'Corte Negative Ergo para sensibilidad total en dedos',
      'Cinta removible de doble fijación',
    ],
    careInstructions: 'Lavar a mano con agua tibia después de cada partido.',
    svgVariant: 'acc-gloves-adult',
    sizeGuideTitle: 'Guía de tallas Adulto',
    sizeGuideHeaders: ['Talla', 'Largo mano (cm)', 'Perfil', 'Corte'],
    sizeGuideRows: [
      { size: 'Talla 9', specA: '19.5 – 20.5 cm', specB: 'Adulto estándar', recommended: 'Negative Ergo' },
      { size: 'Talla 10', specA: '20.6 – 21.8 cm', specB: 'Adulto mano grande', recommended: 'Negative Ergo' },
      { size: 'Talla 11', specA: '21.9 – 23.0 cm', specB: 'Adulto XL', recommended: 'Negative Ergo' },
    ],
  },
  {
    id: 'kry-acc-a3',
    name: 'Canilleras Fibra de Carbono Ultraligeras',
    category: 'Accesorios',
    audiences: ['Adultos'],
    sport: 'Fútbol Adulto',
    price: 64.0,
    sizes: ['M', 'L'],
    shortSpec: 'Peso pluma 42 g por placa · Incluye mangas de compresión',
    description:
      'Máxima protección frente a entradas fuertes con un grosor mínimo de 2.5 mm. Incluye fundas compresivas transpirables para evitar el uso de cinta adhesiva.',
    materials: [
      'Placa compuesta de fibra de carbono de alta tenacidad',
      'Reverso en micro-espuma EVA perforada',
      'Par de mangas compresivas con bolsillo interior',
    ],
    careInstructions: 'Lavar mangas en frío; limpiar placas con paño húmedo.',
    svgVariant: 'acc-carbon-shinguard-adult',
    sizeGuideTitle: 'Guía de canilleras Adulto',
    sizeGuideHeaders: ['Talla', 'Alto placa', 'Estatura atleta', 'Peso par'],
    sizeGuideRows: [
      { size: 'M', specA: '17.5 cm', specB: '165 – 180 cm', recommended: '84 g total' },
      { size: 'L', specA: '19.5 cm', specB: '181 – 195 cm', recommended: '92 g total' },
    ],
  },
  {
    id: 'kry-acc-a4',
    name: 'Inflador Doble Acción + Cronómetro Deportivo',
    category: 'Accesorios',
    audiences: ['Adultos'],
    sport: 'Entrenadores y Árbitros',
    price: 45.0,
    sizes: ['Kit Técnico'],
    shortSpec: 'Bomba bidireccional con manguera + cronómetro 1/100 s',
    description:
      'Herramienta imprescindible para entrenadores, preparadores físicos y capitanes de equipo: infla cualquier balón en la mitad de tiempo y mide intervalos con precisión.',
    materials: [
      'Bomba doble acción con extensión flexible y 3 agujas metálicas',
      'Cronómetro digital resistente a salpicaduras con memoria de vueltas',
      'Silbato técnico de alto alcance incluido de cortesía',
    ],
    careInstructions: 'Guardar agujas dentro del compartimento del mango.',
    svgVariant: 'acc-pump-timer-adult',
    sizeGuideTitle: 'Contenido del kit técnico',
    sizeGuideHeaders: ['Elemento', 'Función', 'Especificación', 'Detalle'],
    sizeGuideRows: [
      { size: 'Inflador Pro', specA: 'Doble acción', specB: '22 cm + manguera', recommended: 'Incluye 3 agujas' },
      { size: 'Cronómetro', specA: 'Precisión 1/100 s', specB: 'Alarma + Split', recommended: 'Cordón de cuello' },
    ],
  },
];
