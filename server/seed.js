import pool from './config/database.js';
import * as productService from './services/productService.js';
import * as categoryService from './services/categoryService.js';

/**
 * Seed the database with sample categories and products
 * demonstrating the dynamic configuration engine.
 */
async function seed() {
  console.log('🌱 Seeding database...\n');

  // ── Categories ──────────────────────────────────────────────

  const categoryData = [
    { name: 'Mugs & Cups', sort_order: 1 },
    { name: 'Clothing', sort_order: 2 },
    { name: 'Home Decor', sort_order: 3 },
    { name: 'Photo Frames', sort_order: 4 },
    { name: 'Accessories', sort_order: 5 },
    { name: 'Tech Accessories', sort_order: 6 },
    { name: 'Drinkware', sort_order: 7 },
    { name: 'Stationery', sort_order: 8 },
  ];

  const categories = {};
  for (const cat of categoryData) {
    const created = await categoryService.createCategory(cat);
    categories[cat.name] = created.id;
    console.log(`  ✅ Category: ${cat.name} (id: ${created.id})`);
  }

  console.log('');

  // ── Products ────────────────────────────────────────────────

  const productsData = [
    {
      name: 'Personalized Mug',
      category_id: categories['Mugs & Cups'],
      description: 'The perfect mug for your morning coffee, personalized just for you. High-quality ceramic with vibrant, long-lasting prints.',
      base_price: 399,
      original_price: 599,
      status: 'active',
      is_featured: true,
      thumbnail: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'mug_type',
          display_name: 'Mug Type',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'white_mug', label: 'White Mug', price_modifier: 0 },
            { value: 'magic_mug', label: 'Magic Mug', price_modifier: 150 },
            { value: 'color_mug', label: 'Color Mug', price_modifier: 100 },
          ],
        },
        {
          option_name: 'photo_upload',
          display_name: 'Upload Your Photo',
          input_type: 'image_upload',
          required: false,
          placeholder: 'Upload a photo for your mug',
          values: [],
        },
        {
          option_name: 'custom_text',
          display_name: 'Custom Text',
          input_type: 'text',
          required: false,
          placeholder: 'Enter a name or short message...',
          values: [],
        },
        {
          option_name: 'gift_wrap',
          display_name: 'Gift Wrap',
          input_type: 'radio',
          required: false,
          values: [
            { value: 'no', label: 'No', price_modifier: 0 },
            { value: 'yes', label: 'Yes', price_modifier: 40 },
          ],
        },
      ],
    },
    {
      name: 'Custom T-Shirt',
      category_id: categories['Clothing'],
      description: 'High-quality comfortable t-shirt. Personalize it with your favorite design, color, and size!',
      base_price: 999,
      original_price: 1299,
      status: 'active',
      is_featured: true,
      thumbnail: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=750&fit=crop&auto=format' },
        { image_url: 'https://images.unsplash.com/photo-1583743814966-8936f5b7be1a?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'size',
          display_name: 'T-Shirt Size',
          input_type: 'dropdown',
          required: true,
          values: [
            { value: 'S', label: 'Small', price_modifier: 0 },
            { value: 'M', label: 'Medium', price_modifier: 0 },
            { value: 'L', label: 'Large', price_modifier: 0 },
            { value: 'XL', label: 'XL', price_modifier: 0 },
            { value: 'XXL', label: 'XXL', price_modifier: 50 },
          ],
        },
        {
          option_name: 'color',
          display_name: 'Color',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'white', label: 'White', price_modifier: 0 },
            { value: 'black', label: 'Black', price_modifier: 0 },
            { value: 'blue', label: 'Blue', price_modifier: 0 },
            { value: 'red', label: 'Red', price_modifier: 0 },
          ],
        },
        {
          option_name: 'material',
          display_name: 'Material',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'cotton', label: 'Cotton', price_modifier: 0 },
            { value: 'polyester', label: 'Polyester', price_modifier: 0 },
            { value: 'blend', label: 'Blend', price_modifier: 50 },
          ],
        },
        {
          option_name: 'photo',
          display_name: 'Upload Design',
          input_type: 'image_upload',
          required: false,
          values: [],
        },
        {
          option_name: 'custom_text',
          display_name: 'Custom Name / Text',
          input_type: 'text',
          required: false,
          placeholder: 'Enter name or text for the shirt...',
          values: [],
        },
      ],
    },
    {
      name: 'Custom Cushion',
      category_id: categories['Home Decor'],
      description: 'Soft and comfortable cushions with custom designs for a cozy room.',
      base_price: 699,
      original_price: 899,
      status: 'active',
      is_featured: true,
      thumbnail: 'https://images.unsplash.com/photo-1584100936595-c0654b355040?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1584100936595-c0654b355040?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'type',
          display_name: 'Cushion Type',
          input_type: 'dropdown',
          required: true,
          values: [
            { value: 'square_plain', label: 'Square (Plain)', price_modifier: 0 },
            { value: 'rectangle_plain', label: 'Rectangle (Plain)', price_modifier: 50 },
            { value: 'foodie', label: 'Foodie Pillow (Lays, Kurkure, Kitkat, Dairy Milk)', price_modifier: 100 },
            { value: 'cartoon', label: 'Cartoon Pillow', price_modifier: 100 },
          ],
        },
        {
          option_name: 'photo',
          display_name: 'Upload Photo',
          input_type: 'image_upload',
          required: false,
          values: [],
        },
      ],
    },
    {
      name: 'Magic Light Frame',
      category_id: categories['Photo Frames'],
      description: 'Beautiful LED light frames to beautifully illuminate your favorite memories.',
      base_price: 1499,
      original_price: 1999,
      status: 'active',
      is_featured: true,
      thumbnail: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1513201099705-a9746e1e201f?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'shape',
          display_name: 'Frame Shape',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'moon', label: 'Moon', price_modifier: 0 },
            { value: 'circle', label: 'Circle', price_modifier: 0 },
            { value: 'heart', label: 'Heart', price_modifier: 100 },
          ],
        },
        {
          option_name: 'photo',
          display_name: 'Upload Photo',
          input_type: 'image_upload',
          required: true,
          values: [],
        },
        {
          option_name: 'message',
          display_name: 'Personal Message',
          input_type: 'textarea',
          required: false,
          placeholder: 'Write a heartfelt message...',
          values: [],
        },
      ],
    },
    {
      name: 'Acrylic Photo Frame',
      category_id: categories['Photo Frames'],
      description: 'Premium acrylic frames for a modern and elegant display of your photos.',
      base_price: 899,
      original_price: 1299,
      status: 'active',
      is_featured: false,
      thumbnail: 'https://images.unsplash.com/photo-1583847268964-b28e5039f600?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1583847268964-b28e5039f600?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'size',
          display_name: 'Frame Size',
          input_type: 'dropdown',
          required: true,
          values: [
            { value: 'small', label: 'Small (4×6")', price_modifier: 0 },
            { value: 'medium', label: 'Medium (6×8")', price_modifier: 150 },
            { value: 'large', label: 'Large (8×10")', price_modifier: 300 },
            { value: 'xl', label: 'Extra Large (12×16")', price_modifier: 500 },
          ],
        },
        {
          option_name: 'material',
          display_name: 'Material',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'acrylic', label: 'Acrylic', price_modifier: 0 },
            { value: 'glass', label: 'Glass', price_modifier: 100 },
            { value: 'wooden', label: 'Wooden', price_modifier: 200 },
          ],
        },
        {
          option_name: 'photo',
          display_name: 'Upload Photo',
          input_type: 'image_upload',
          required: true,
          values: [],
        },
      ],
    },
    {
      name: 'Custom Keychain',
      category_id: categories['Accessories'],
      description: 'Carry your memories wherever you go with our customizable keychains.',
      base_price: 199,
      original_price: 299,
      status: 'active',
      is_featured: true,
      thumbnail: 'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1582142407894-ec85a1260a46?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'shape',
          display_name: 'Shape',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'rectangle', label: 'Rectangle', price_modifier: 0 },
            { value: 'circle', label: 'Circle', price_modifier: 0 },
            { value: 'square', label: 'Square', price_modifier: 0 },
            { value: 'star', label: 'Star', price_modifier: 20 },
          ],
        },
        {
          option_name: 'material',
          display_name: 'Material',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'wooden', label: 'Wooden', price_modifier: 0 },
            { value: 'acrylic', label: 'Acrylic', price_modifier: 50 },
            { value: 'metal', label: 'Metal', price_modifier: 100 },
          ],
        },
        {
          option_name: 'photo',
          display_name: 'Upload Photo',
          input_type: 'image_upload',
          required: false,
          values: [],
        },
      ],
    },
    {
      name: 'Mobile Cover',
      category_id: categories['Tech Accessories'],
      description: 'Protect your phone in style with custom-designed mobile covers.',
      base_price: 499,
      original_price: 699,
      status: 'active',
      is_featured: false,
      thumbnail: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1601784551446-20c9e07cdbdb?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'phone_model',
          display_name: 'Phone Model',
          input_type: 'dropdown',
          required: true,
          values: [
            { value: 'iphone_15', label: 'iPhone 15', price_modifier: 0 },
            { value: 'iphone_14', label: 'iPhone 14', price_modifier: 0 },
            { value: 'iphone_13', label: 'iPhone 13', price_modifier: 0 },
            { value: 'samsung_s24', label: 'Samsung S24', price_modifier: 0 },
            { value: 'samsung_s23', label: 'Samsung S23', price_modifier: 0 },
            { value: 'oneplus_12', label: 'OnePlus 12', price_modifier: 0 },
          ],
        },
        {
          option_name: 'case_type',
          display_name: 'Case Type',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'soft', label: 'Soft Silicone', price_modifier: 0 },
            { value: 'hard', label: 'Hard Plastic', price_modifier: 50 },
            { value: 'bumper', label: 'Bumper Case', price_modifier: 100 },
          ],
        },
        {
          option_name: 'photo',
          display_name: 'Upload Design',
          input_type: 'image_upload',
          required: false,
          values: [],
        },
      ],
    },
    {
      name: 'Personalized Diary',
      category_id: categories['Stationery'],
      description: 'Beautifully crafted diary with custom cover and name engraving.',
      base_price: 599,
      original_price: null,
      status: 'active',
      is_featured: false,
      thumbnail: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&h=750&fit=crop&auto=format',
      images: [
        { image_url: 'https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=600&h=750&fit=crop&auto=format' },
      ],
      options: [
        {
          option_name: 'cover_type',
          display_name: 'Cover Type',
          input_type: 'radio',
          required: true,
          values: [
            { value: 'leather', label: 'Leather', price_modifier: 200 },
            { value: 'hardcover', label: 'Hardcover', price_modifier: 0 },
            { value: 'softcover', label: 'Softcover', price_modifier: 0 },
          ],
        },
        {
          option_name: 'name_engraving',
          display_name: 'Name Engraving',
          input_type: 'text',
          required: false,
          placeholder: 'Enter name to engrave on cover...',
          values: [],
        },
        {
          option_name: 'date',
          display_name: 'Special Date (Optional)',
          input_type: 'date',
          required: false,
          values: [],
        },
      ],
    },
  ];

  for (const product of productsData) {
    const created = await productService.createProduct(product);
    console.log(`  ✅ Product: ${created.name} (${created.options.length} options)`);
  }

  console.log('\n🎉 Seed completed successfully!');
  process.exit(0);
}

seed().catch(err => {
  console.error('❌ Seed failed:', err);
  process.exit(1);
});
