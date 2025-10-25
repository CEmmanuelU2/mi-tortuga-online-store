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
    name: 'Eastern Box Turtle',
    description: 'A small, friendly turtle with a beautifully patterned shell.',
    longDescription: 'The Eastern Box Turtle is a subspecies of the common box turtle. They have a high, dome-like carapace and a hinged plastron that allows total shell closure. Their shells are typically brownish or black and may be colored with a yellowish or orangish radiating pattern of lines, spots or blotches. They make for a curious and personable pet.',
    price: 125.00,
    imageUrl: getImage('turtle1').imageUrl,
    imageHint: getImage('turtle1').imageHint,
    category: 'Live Animals',
    stock: 5,
    rating: 4.5,
    reviews: [
      { id: 'rev_1', user: 'Alice', avatarUrl: getAvatar('avatar1'), comment: 'Beautiful turtle, arrived healthy and active!', rating: 5 },
      { id: 'rev_2', user: 'Bob', avatarUrl: getAvatar('avatar2'), comment: 'Shell pattern is gorgeous. A bit shy at first.', rating: 4 },
    ],
  },
  {
    id: 'prod_2',
    name: 'Red-Eared Slider',
    description: 'A popular and active aquatic turtle, known for the red stripe on its head.',
    longDescription: 'The red-eared slider is a semi-aquatic turtle belonging to the family Emydidae. It is a subspecies of the pond slider. It is the most popular pet turtle in the United States and is also popular as a pet in the rest of the world. They are very active and love to swim.',
    price: 75.50,
    imageUrl: getImage('turtle2').imageUrl,
    imageHint: getImage('turtle2').imageHint,
    category: 'Live Animals',
    stock: 12,
    rating: 4.7,
    reviews: [
      { id: 'rev_3', user: 'Charlie', avatarUrl: getAvatar('avatar3'), comment: 'Very active and fun to watch. Needs a big tank!', rating: 5 },
      { id: 'rev_4', user: 'Diana', avatarUrl: getAvatar('avatar4'), comment: 'Arrived in great condition.', rating: 4.5 },
    ],
  },
  {
    id: 'prod_3',
    name: 'Premium Turtle Pellets',
    description: 'High-protein pellets fortified with vitamins and minerals for optimal health.',
    longDescription: 'Our Premium Turtle Pellets are a complete and balanced diet for all aquatic and semi-aquatic turtles. Formulated with high-quality ingredients, including fish meal and shrimp, these pellets are fortified with essential vitamins and minerals like Vitamin D3 and Calcium to support shell growth and overall health.',
    price: 22.99,
    imageUrl: getImage('food1').imageUrl,
    imageHint: getImage('turtle food'),
    category: 'Food',
    stock: 50,
    rating: 4.9,
    reviews: [
      { id: 'rev_5', user: 'Alice', avatarUrl: getAvatar('avatar1'), comment: 'My turtles love this food!', rating: 5 },
      { id: 'rev_6', user: 'Charlie', avatarUrl: getAvatar('avatar3'), comment: 'Great ingredients, my slider is thriving.', rating: 5 },
    ],
  },
  {
    id: 'prod_4',
    name: 'Floating Basking Platform',
    description: 'A secure and stable floating dock for your aquatic turtle to bask on.',
    longDescription: 'This floating basking platform provides a necessary space for your turtle to haul out, bask, and absorb essential UVA/UVB rays. It automatically adjusts to the water level and is held securely in place by suction cups. The textured ramp allows for easy access.',
    price: 35.00,
    imageUrl: getImage('habitat1').imageUrl,
    imageHint: getImage('turtle habitat'),
    category: 'Habitats',
    stock: 30,
    rating: 4.6,
    reviews: [
       { id: 'rev_7', user: 'Diana', avatarUrl: getAvatar('avatar4'), comment: 'Sturdy and my turtle uses it all the time.', rating: 5 },
       { id: 'rev_8', user: 'Bob', avatarUrl: getAvatar('avatar2'), comment: 'Suction cups could be stronger, but good overall.', rating: 4 },
    ],
  },
  {
    id: 'prod_5',
    name: 'Calcium with Vitamin D3',
    description: 'Essential supplement for preventing metabolic bone disease.',
    longDescription: 'A crucial supplement for all captive reptiles and amphibians. Our ultra-fine calcium powder with added Vitamin D3 ensures proper calcium absorption, which is vital for bone health and shell integrity. Simply dust over your turtle\'s food before serving.',
    price: 12.50,
    imageUrl: getImage('supplement1').imageUrl,
    imageHint: getImage('turtle supplement'),
    category: 'Supplements',
    stock: 100,
    rating: 4.8,
    reviews: [
       { id: 'rev_9', user: 'Alice', avatarUrl: getAvatar('avatar1'), comment: 'A must-have for any turtle owner.', rating: 5 },
       { id: 'rev_10', user: 'Charlie', avatarUrl: getAvatar('avatar3'), comment: 'Easy to use and gives me peace of mind.', rating: 5 },
    ],
  },
];
