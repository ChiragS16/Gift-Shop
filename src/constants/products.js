export const products = [
  {
    id: 1,
    name: 'Custom T-Shirt',
    category: 'Clothing',
    price: 999,
    originalPrice: 1299,
    discount: 23,
    rating: 4.8,
    reviews: 120,
    description: 'High-quality comfortable t-shirt. Personalize it with your favorite color, material, and design!',
    images: [
      'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop&auto=format',
      'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Material', choices: ['Cotton', 'Polyester', 'Blend'] },
      { name: 'Color', choices: ['White', 'Black', 'Blue', 'Red'] },
      { name: 'Design', choices: ['Logo', 'Text', 'Custom Print'] }
    ]
  },
  {
    id: 2,
    name: 'Personalized Bottle',
    category: 'Drinkware',
    price: 499,
    originalPrice: null,
    discount: 0,
    rating: 4.5,
    reviews: 80,
    description: 'Durable and stylish bottle to keep you hydrated all day long.',
    images: [
      'https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Size', choices: ['500ml', '750ml'] }
    ]
  },
  {
    id: 3,
    name: 'Custom Keychain',
    category: 'Accessories',
    price: 199,
    originalPrice: 299,
    discount: 33,
    rating: 4.7,
    reviews: 200,
    description: 'Carry your memories wherever you go with our customizable keychains.',
    images: [
      'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Shapes', choices: ['Rectangle', 'Circle', 'Square', 'Star'] },
      { name: 'Material', choices: ['Wooden', 'Acrylic', 'Metal'] }
    ]
  },
  {
    id: 4,
    name: 'Custom Pillow',
    category: 'Home Decor',
    price: 699,
    originalPrice: 899,
    discount: 22,
    rating: 4.9,
    reviews: 150,
    description: 'Soft and comfortable pillows with custom designs for a cozy room.',
    images: [
      'https://images.unsplash.com/photo-1584100936595-c0654b355040?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Type', choices: ['Square (plain)', 'Rectangle (plain)', 'Foodie pillow (Lays, Kurkure, Kitkat, Dairy Milk)', 'Cartoon pillow'] }
    ]
  },
  {
    id: 5,
    name: 'Personalized Mug',
    category: 'Mugs & Cups',
    price: 399,
    originalPrice: 599,
    discount: 33,
    rating: 4.8,
    reviews: 310,
    description: 'The perfect mug for your morning coffee, personalized just for you.',
    images: [
      'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Type', choices: ['Magic mug', 'White mug', 'Color mug'] }
    ]
  },
  {
    id: 6,
    name: 'Tote Bag',
    category: 'Bags',
    price: 599,
    originalPrice: null,
    discount: 0,
    rating: 4.6,
    reviews: 95,
    description: 'Eco-friendly, spacious, and stylish tote bags.',
    images: [
      'https://images.unsplash.com/photo-1597589827317-4c6d6e0a90bd?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Material', choices: ['Sublimation', 'Canvas', 'Cotton'] }
    ]
  },
  {
    id: 7,
    name: 'Custom Mousepad',
    category: 'Tech Accessories',
    price: 299,
    originalPrice: 399,
    discount: 25,
    rating: 4.7,
    reviews: 110,
    description: 'Smooth and durable mousepads for a great desk setup.',
    images: [
      'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Shape', choices: ['Circle', 'Rectangle'] }
    ]
  },
  {
    id: 8,
    name: 'Magic Light Frame',
    category: 'Photo Frames',
    price: 1499,
    originalPrice: 1999,
    discount: 25,
    rating: 4.9,
    reviews: 85,
    description: 'Beautiful light frames to beautifully illuminate your favorite memories.',
    images: [
      'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Shape', choices: ['Moon', 'Circle', 'Heart'] }
    ]
  },
  {
    id: 9,
    name: 'Premium Sipper',
    category: 'Drinkware',
    price: 799,
    originalPrice: 999,
    discount: 20,
    rating: 4.5,
    reviews: 65,
    description: 'Hydrate in style with our premium glass sippers.',
    images: [
      'https://images.unsplash.com/photo-1517973747808-16e6fdbbf523?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: false,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Material', choices: ['Glass Material'] }
    ]
  },
  {
    id: 10,
    name: 'Classic Photo Frame',
    category: 'Photo Frames',
    price: 899,
    originalPrice: 1299,
    discount: 30,
    rating: 4.8,
    reviews: 210,
    description: 'Elegant frames for your walls or desk to keep your memories alive.',
    images: [
      'https://images.unsplash.com/photo-1583847268964-b28e5039f600?w=600&h=750&fit=crop&auto=format'
    ],
    isBestseller: true,
    isCustomizable: true,
    isOutOfStock: false,
    options: [
      { name: 'Material', choices: ['Wooden', 'Glass', 'Fiber'] },
      { name: 'Size', choices: ['Small', 'Medium', 'Large', 'Extra Large'] }
    ]
  }
];
