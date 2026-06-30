const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');

dotenv.config();

const User = require('./models/User');
const Product = require('./models/Product');

const products = [
  // Electronics
  { name: 'Samsung 65" 4K Smart TV', description: 'Crystal 4K processor, HDR, built-in Alexa, multiple HDMI ports. Stunning picture quality with vivid colours.', price: 54999, category: 'Electronics', stock: 15, image: 'https://images.unsplash.com/photo-1593784991095-a205069470b6?w=600' },
  { name: 'Apple iPhone 15', description: '6.1-inch Super Retina XDR display, A16 Bionic chip, 48MP camera system, USB-C charging.', price: 79999, category: 'Electronics', stock: 30, image: 'https://images.unsplash.com/photo-1695048133142-1a20484d2569?w=600' },
  { name: 'Sony WH-1000XM5 Headphones', description: 'Industry-leading noise cancelling, 30hr battery, multipoint connection, crystal-clear hands-free calling.', price: 24999, category: 'Electronics', stock: 25, image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=600' },
  { name: 'MacBook Air M2', description: '13.6-inch Liquid Retina display, M2 chip, 8GB RAM, 256GB SSD, up to 18hr battery life.', price: 114900, category: 'Electronics', stock: 12, image: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=600' },
  { name: 'Canon EOS R50 Camera', description: '24.2 MP APS-C sensor, 4K video, Dual Pixel CMOS AF II, Wi-Fi and Bluetooth connectivity.', price: 68990, category: 'Electronics', stock: 8, image: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=600' },
  { name: 'boAt Rockerz 450 Bluetooth Headset', description: 'Super Extra Bass, 15hr playback, soft padded ear cushions, foldable design.', price: 1499, category: 'Electronics', stock: 80, image: 'https://images.unsplash.com/photo-1487215078519-e21cc028cb29?w=600' },

  // Fashion
  { name: 'Men\'s Slim Fit Formal Shirt', description: 'Premium cotton blend, wrinkle-resistant fabric, classic collar, available in multiple colours.', price: 899, category: 'Fashion', stock: 120, image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?w=600' },
  { name: 'Women\'s Floral Kurta', description: 'Soft rayon fabric, traditional floral print, comfortable for daily wear and festive occasions.', price: 699, category: 'Fashion', stock: 200, image: 'https://images.unsplash.com/photo-1626297631580-d02f1fcc769b?w=600' },
  { name: 'Nike Air Max 270 Running Shoes', description: 'Max Air unit for all-day comfort, breathable mesh upper, rubber outsole for durability.', price: 12995, category: 'Fashion', stock: 45, image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600' },
  { name: 'Levi\'s 511 Slim Fit Jeans', description: 'Sits below the waist, slim through the hip and thigh, tapered leg. Classic five-pocket styling.', price: 3599, category: 'Fashion', stock: 60, image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=600' },
  { name: 'Women\'s Leather Handbag', description: 'Genuine leather, spacious interior, multiple compartments, metal zipper, stylish shoulder strap.', price: 2499, category: 'Fashion', stock: 35, image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600' },
  { name: 'Men\'s Casual Wrist Watch', description: 'Stainless steel case, scratch-resistant mineral glass, water resistant 30m, Japanese quartz movement.', price: 4999, category: 'Fashion', stock: 40, image: 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600' },

  // Home & Living
  { name: 'Prestige Electric Kettle', description: '1.5L capacity, auto shut-off, 360° cordless base, food-grade stainless steel interior.', price: 1299, category: 'Home & Living', stock: 70, image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600' },
  { name: 'Philips Air Fryer 4.1L', description: 'Up to 90% less fat, rapid air technology, dishwasher-safe basket, 7 preset cooking programs.', price: 8999, category: 'Home & Living', stock: 20, image: 'https://images.unsplash.com/photo-1648472855533-93a37d5e6ee0?w=600' },
  { name: 'Cotton Bedsheet Set (Double)', description: 'Premium 400 thread count, 100% pure cotton, includes 2 pillow covers, easy wash and care.', price: 1799, category: 'Home & Living', stock: 90, image: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?w=600' },
  { name: 'Ceramic Coffee Mug Set (6 Pcs)', description: 'Premium ceramic, microwave and dishwasher safe, 300ml capacity each, beautiful gift packaging.', price: 999, category: 'Home & Living', stock: 50, image: 'https://images.unsplash.com/photo-1514228742587-6b1558fcca3d?w=600' },

  // Sports
  { name: 'Cosco Rubber Football (Size 5)', description: 'Official size and weight, durable rubber construction, suitable for all weather conditions.', price: 799, category: 'Sports', stock: 100, image: 'https://images.unsplash.com/photo-1575361204480-aadea25e6e68?w=600' },
  { name: 'Decathlon Fitness Yoga Mat', description: '5mm thick, non-slip surface, lightweight, easy to carry with strap, 173cm × 61cm.', price: 1199, category: 'Sports', stock: 60, image: 'https://images.unsplash.com/photo-1601925228210-7d00df1f7cd4?w=600' },
  { name: 'Nivia Pro Cricket Bat', description: 'English willow, full cane handle, traditional blade shape, ideal for leather ball cricket.', price: 4499, category: 'Sports', stock: 30, image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=600' },

  // Books
  { name: 'Atomic Habits — James Clear', description: 'Tiny changes, remarkable results. A proven framework for improving every day with practical strategies.', price: 399, category: 'Books', stock: 150, image: 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=600' },
  { name: 'Rich Dad Poor Dad — Robert Kiyosaki', description: 'What the rich teach their kids about money that the poor and middle class do not. A personal finance classic.', price: 299, category: 'Books', stock: 200, image: 'https://images.unsplash.com/photo-1592496431122-2349e0fbc666?w=600' },
  { name: 'The Psychology of Money — Morgan Housel', description: 'Timeless lessons on wealth, greed, and happiness. 19 short stories exploring how people think about money.', price: 349, category: 'Books', stock: 180, image: 'https://images.unsplash.com/photo-1589829085413-56de8ae18c73?w=600' },
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB');

    // Create demo admin if not exists
    const adminExists = await User.findOne({ email: 'admin@shopease.com' });
    if (!adminExists) {
      await User.create({ name: 'Admin User', email: 'admin@shopease.com', password: 'admin123', role: 'admin' });
      console.log('Admin created: admin@shopease.com / admin123');
    }

    // Create demo customer if not exists
    const customerExists = await User.findOne({ email: 'customer@shopease.com' });
    if (!customerExists) {
      await User.create({ name: 'Test Customer', email: 'customer@shopease.com', password: 'customer123', role: 'customer' });
      console.log('Customer created: customer@shopease.com / customer123');
    }

    // Seed products
    const admin = await User.findOne({ email: 'admin@shopease.com' });
    await Product.deleteMany({});
    const seeded = await Product.insertMany(products.map(p => ({ ...p, createdBy: admin._id })));
    console.log(`\n✓ Seeded ${seeded.length} products`);
    console.log('\n=== DEMO ACCOUNTS ===');
    console.log('Admin    → admin@shopease.com    / admin123');
    console.log('Customer → customer@shopease.com / customer123');
    console.log('\nNow run: cd frontend && npm start');
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();
