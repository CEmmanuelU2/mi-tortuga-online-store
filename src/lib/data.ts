import type { Product } from './types';
import { PlaceHolderImages } from './placeholder-images';

const getImage = (id: string) => {
    const img = PlaceHolderImages.find(p => p.id === id);
    return {
        imageUrl: img?.imageUrl || 'https://picsum.photos/seed/placeholder/600/600',
        imageHint: img?.imageHint || 'placeholder'
    }
}
const getAvatar = (id: string) => PlaceHolderImages.find(p => p.id === id)?.imageUrl || '';


export const products: Product[] = [
  {
    id: 'prod_1',
    name: 'Tortuga de Caja Oriental',
    description: 'Una tortuga pequeña y amigable con un caparazón de hermosos patrones.',
    longDescription: 'La tortuga de caja oriental es una subespecie de la tortuga de caja común. Tienen un caparazón alto en forma de cúpula y un plastrón articulado que permite el cierre total del caparazón. Sus caparazones suelen ser de color marrón o negro y pueden estar coloreados con un patrón radiante de líneas, manchas o motas amarillentas o anaranjadas. Son una mascota curiosa y sociable.',
    price: 950.00,
    imageUrl: getImage('turtle1').imageUrl,
    imageHint: getImage('turtle1').imageHint,
    category: 'Animales Vivos',
    stock: 5,
    rating: 4.5,
    reviews: [
      { id: 'rev_1', user: 'Ana', avatarUrl: getAvatar('avatar1'), comment: '¡Qué tortuga tan bonita! Llegó sana y muy activa.', rating: 5 },
      { id: 'rev_2', user: 'Carlos', avatarUrl: getAvatar('avatar2'), comment: 'El patrón del caparazón es precioso. Un poco tímida al principio.', rating: 4 },
    ],
  },
  {
    id: 'prod_2',
    name: 'Tortuga de Orejas Rojas',
    description: 'Una popular y activa tortuga acuática, conocida por la franja roja en su cabeza.',
    longDescription: 'La tortuga de orejas Rojas (o jicotea) es una tortuga semiacuática muy popular como mascota. Es la más común en los hogares de Guatemala por su naturaleza activa y su gusto por la natación. Requieren un hábitat acuático con espacio para nadar y un área seca para tomar el sol.',
    price: 450.00,
    imageUrl: getImage('turtle2').imageUrl,
    imageHint: getImage('turtle2').imageHint,
    category: 'Animales Vivos',
    stock: 12,
    rating: 4.7,
    reviews: [
      { id: 'rev_3', user: 'José', avatarUrl: getAvatar('avatar3'), comment: '¡Muy activa y entretenida de ver! Necesita un acuario grande.', rating: 5 },
      { id: 'rev_4', user: 'Sofía', avatarUrl: getAvatar('avatar4'), comment: 'Llegó en perfectas condiciones, muy contentos con la compra.', rating: 4.5 },
    ],
  },
  {
    id: 'prod_3',
    name: 'Pellets Premium para Tortuga',
    description: 'Pellets ricos en proteínas y fortificados con vitaminas y minerales para una salud óptima.',
    longDescription: 'Nuestros Pellets Premium para Tortuga son una dieta completa y equilibrada para todas las tortugas acuáticas y semiacuáticas. Formulados con ingredientes de alta calidad, incluyendo harina de pescado y camarón, estos pellets están fortificados con vitaminas y minerales esenciales como la Vitamina D3 y el Calcio para apoyar el crecimiento del caparazón y la salud general.',
    price: 175.00,
    imageUrl: getImage('food1').imageUrl,
    imageHint: getImage('alimento tortuga'),
    category: 'Alimento',
    stock: 50,
    rating: 4.9,
    reviews: [
      { id: 'rev_5', user: 'Ana', avatarUrl: getAvatar('avatar1'), comment: '¡A mis tortugas les encanta esta comida!', rating: 5 },
      { id_rev_6: 'rev_6', user: 'José', avatarUrl: getAvatar('avatar3'), comment: 'Excelentes ingredientes, mi jicotea está creciendo fuerte.', rating: 5 },
    ],
  },
  {
    id: 'prod_4',
    name: 'Plataforma Flotante para Sol',
    description: 'Un muelle flotante seguro y estable para que tu tortuga acuática tome el sol.',
    longDescription: 'Esta plataforma flotante proporciona un espacio necesario para que tu tortuga salga del agua, tome el sol y absorba los esenciales rayos UVA/UVB. Se ajusta automáticamente al nivel del agua y se mantiene firmemente en su lugar con ventosas. La rampa texturizada permite un fácil acceso.',
    price: 250.00,
    imageUrl: getImage('habitat1').imageUrl,
    imageHint: getImage('habitat tortuga'),
    category: 'Hábitats',
    stock: 30,
    rating: 4.6,
    reviews: [
       { id: 'rev_7', user: 'Sofía', avatarUrl: getAvatar('avatar4'), comment: 'Es resistente y mi tortuga la usa todo el tiempo.', rating: 5 },
       { id: 'rev_8', user: 'Carlos', avatarUrl: getAvatar('avatar2'), comment: 'Las ventosas podrían ser más fuertes, pero en general está bien.', rating: 4 },
    ],
  },
  {
    id: 'prod_5',
    name: 'Calcio con Vitamina D3',
    description: 'Suplemento esencial para prevenir la enfermedad ósea metabólica.',
    longDescription: 'Un suplemento crucial para todos los reptiles y anfibios en cautiverio. Nuestro calcio en polvo ultrafino con Vitamina D3 añadida asegura una correcta absorción del calcio, vital para la salud ósea y la integridad del caparazón. Simplemente espolvorea sobre la comida de tu tortuga antes de servir.',
    price: 95.00,
    imageUrl: getImage('supplement1').imageUrl,
    imageHint: getImage('suplemento tortuga'),
    category: 'Suplementos',
    stock: 100,
    rating: 4.8,
    reviews: [
       { id: 'rev_9', user: 'Ana', avatarUrl: getAvatar('avatar1'), comment: 'Indispensable para cualquier dueño de tortugas.', rating: 5 },
       { id: 'rev_10', user: 'José', avatarUrl: getAvatar('avatar3'), comment: 'Fácil de usar y me da tranquilidad.', rating: 5 },
    ],
  },
];

    