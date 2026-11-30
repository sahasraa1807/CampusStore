export type Product = {
  id: string;
  categoryId: string;
  name: string;
  price: number;
  quantity: string;
  image: string;
};

export const PRODUCTS: Product[] = [
  // Stationery & Notes (stationery)
  {
    id: 'prod-1',
    categoryId: 'stationery',
    name: 'Spiral Ruled Lecture Notebook',
    price: 120,
    quantity: '200 pages · A4',
    image: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=400&auto=format&fit=crop',
  },
  {
    id: 'prod-2',
    categoryId: 'stationery',
    name: 'Fine-Tip Gel Pen Pack',
    price: 95,
    quantity: 'Pack of 5 · Blue/Black',
    image: 'https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?w=400&auto=format&fit=crop',
  },

  // Late-Night Snacks (snacks)
  {
    id: 'prod-3',
    categoryId: 'snacks',
    name: 'Roasted Masala Makhana',
    price: 65,
    quantity: '60 g pouch',
    image: 'https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=400&auto=format&fit=crop',
  },
  {
    id: 'prod-4',
    categoryId: 'snacks',
    name: 'Dark Chocolate Trail Mix',
    price: 140,
    quantity: '150 g pack',
    image: 'https://images.unsplash.com/photo-1604068549290-dea0e4a305ca?w=400&auto=format&fit=crop',
  },

  // Study Gear (study-gear)
  {
    id: 'prod-5',
    categoryId: 'study-gear',
    name: 'Foldable Aluminium Laptop Stand',
    price: 649,
    quantity: '1 unit · Carry pouch',
    image: 'https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=400&auto=format&fit=crop',
  },
  {
    id: 'prod-6',
    categoryId: 'study-gear',
    name: 'Clip-On LED Reading Lamp',
    price: 399,
    quantity: 'Rechargeable · 3 modes',
    image: 'https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=400&auto=format&fit=crop',
  },

  // Bottles & Mugs (bottles)
  {
    id: 'prod-7',
    categoryId: 'bottles',
    name: 'Insulated Steel Campus Flask',
    price: 499,
    quantity: '750 ml · Matte Navy',
    image: 'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=400&auto=format&fit=crop',
  },
  {
    id: 'prod-8',
    categoryId: 'bottles',
    name: 'Spill-Proof Travel Coffee Tumbler',
    price: 349,
    quantity: '350 ml',
    image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=400&auto=format&fit=crop',
  },

  // Room Essentials (room-essentials)
  {
    id: 'prod-9',
    categoryId: 'room-essentials',
    name: 'Microfiber Quick-Dry Bath Towel',
    price: 299,
    quantity: '140 x 70 cm',
    image: 'https://images.unsplash.com/photo-1583845112203-29329902332e?w=400&auto=format&fit=crop',
  },
  {
    id: 'prod-10',
    categoryId: 'room-essentials',
    name: 'Foldable Desk Storage Organizer',
    price: 249,
    quantity: '3-compartment bin',
    image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=400&auto=format&fit=crop',
  },

  // Tech & Cables (tech-accessories)
  {
    id: 'prod-11',
    categoryId: 'tech-accessories',
    name: 'Braided USB-C Fast Charging Cable',
    price: 279,
    quantity: '1.5 m · 60W',
    image: 'https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&auto=format&fit=crop',
  },
  {
    id: 'prod-12',
    categoryId: 'tech-accessories',
    name: '4-Port Compact USB Hub',
    price: 449,
    quantity: 'USB 3.0 · Slim',
    image: 'https://images.unsplash.com/photo-1625723044792-44de16ccb4e9?w=400&auto=format&fit=crop',
  },
];
