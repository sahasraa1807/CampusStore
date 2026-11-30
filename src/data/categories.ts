export type Category = {
  id: string;
  name: string;
  image: string;
};

export const CATEGORIES: Category[] = [
  {
    id: 'stationery',
    name: 'Stationery & Notes',
    image: 'https://images.unsplash.com/photo-1517842645767-c639042777db?w=400&auto=format&fit=crop',
  },
  {
    id: 'snacks',
    name: 'Late-Night Snacks',
    image: 'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=400&auto=format&fit=crop',
  },
  {
    id: 'study-gear',
    name: 'Study Gear',
    image: 'https://images.unsplash.com/photo-1456735190827-d1262f71b8a3?w=400&auto=format&fit=crop',
  },
  {
    id: 'bottles',
    name: 'Bottles & Mugs',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&auto=format&fit=crop',
  },
  {
    id: 'room-essentials',
    name: 'Room Essentials',
    image: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?w=400&auto=format&fit=crop',
  },
  {
    id: 'tech-accessories',
    name: 'Tech & Cables',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop',
  },
];
