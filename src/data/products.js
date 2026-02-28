const svgPlaceholder = (bg, emoji, label) =>
  `data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400" viewBox="0 0 400 400"><rect width="400" height="400" fill="${bg}"/><text x="200" y="190" font-size="100" text-anchor="middle" dominant-baseline="middle">${emoji}</text><text x="200" y="300" font-size="28" text-anchor="middle" fill="#fff" font-family="sans-serif">${label}</text></svg>`
  )}`

export const products = [
  {
    id: 1,
    name: 'Classic White T-Shirt',
    price: 29.99,
    category: 'clothing',
    image: svgPlaceholder('#4f86c6', '👕', 'T-Shirt'),
    description: 'A timeless classic white t-shirt made from 100% organic cotton. Perfect for any casual occasion.',
    rating: 4.5,
    stock: 50,
    brand: 'BasicWear'
  },
  {
    id: 2,
    name: 'Slim Fit Jeans',
    price: 79.99,
    category: 'clothing',
    image: svgPlaceholder('#3a5a8c', '👖', 'Jeans'),
    description: 'Modern slim fit jeans with stretch fabric for all-day comfort. Available in multiple washes.',
    rating: 4.2,
    stock: 35,
    brand: 'DenimCo'
  },
  {
    id: 3,
    name: 'Wireless Headphones',
    price: 149.99,
    category: 'electronics',
    image: svgPlaceholder('#1a1a2e', '🎧', 'Headphones'),
    description: 'Premium wireless headphones with active noise cancellation and 30-hour battery life.',
    rating: 4.7,
    stock: 20,
    brand: 'SoundMax'
  },
  {
    id: 4,
    name: 'Running Sneakers',
    price: 119.99,
    category: 'footwear',
    image: svgPlaceholder('#e05c5c', '👟', 'Sneakers'),
    description: 'Lightweight running sneakers with responsive cushioning and breathable mesh upper.',
    rating: 4.4,
    stock: 45,
    brand: 'SpeedRun'
  },
  {
    id: 5,
    name: 'Smart Watch',
    price: 299.99,
    category: 'electronics',
    image: svgPlaceholder('#2d2d2d', '⌚', 'Smart Watch'),
    description: 'Feature-packed smartwatch with health tracking, GPS, and 5-day battery life.',
    rating: 4.6,
    stock: 15,
    brand: 'TechTime'
  },
  {
    id: 6,
    name: 'Leather Backpack',
    price: 89.99,
    category: 'accessories',
    image: svgPlaceholder('#8b6914', '🎒', 'Backpack'),
    description: 'Genuine leather backpack with laptop compartment. Fits 15" laptops. Perfect for work or travel.',
    rating: 4.3,
    stock: 25,
    brand: 'LeatherCraft'
  },
  {
    id: 7,
    name: 'Floral Summer Dress',
    price: 59.99,
    category: 'clothing',
    image: svgPlaceholder('#d63384', '👗', 'Summer Dress'),
    description: 'Beautiful floral print summer dress in lightweight chiffon fabric. Perfect for warm days.',
    rating: 4.1,
    stock: 30,
    brand: 'FloralFashion'
  },
  {
    id: 8,
    name: 'Bluetooth Speaker',
    price: 69.99,
    category: 'electronics',
    image: svgPlaceholder('#198754', '🔊', 'BT Speaker'),
    description: 'Portable waterproof Bluetooth speaker with 360° sound and 12-hour playback.',
    rating: 4.5,
    stock: 40,
    brand: 'SoundMax'
  }
]

export const categories = ['all', 'clothing', 'electronics', 'footwear', 'accessories']
