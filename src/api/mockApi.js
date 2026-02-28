const delay = (ms) => new Promise(resolve => setTimeout(resolve, ms))

export async function fetchProducts(searchTerm, version) {
  await delay(500)
  const { products } = await import('../data/products.js')
  
  if (version === 2) {
    // V2 BUG: returns ALL products regardless of search term
    return { status: 200, data: products }
  }
  
  if (!searchTerm || searchTerm.trim() === '') {
    return { status: 200, data: products }
  }
  
  const filtered = products.filter(p =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.category.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.brand.toLowerCase().includes(searchTerm.toLowerCase())
  )
  return { status: 200, data: filtered }
}

export async function addToCartApi(productId, version) {
  await delay(500)
  
  if (version === 2) {
    // V2 BUG: API returns 500 Internal Server Error
    return { status: 500, error: 'Internal Server Error' }
  }
  
  return { status: 200, data: { success: true, productId } }
}

export async function checkoutApi(cartData, couponCode, version) {
  await delay(800)
  
  if (version === 2) {
    // V2 BUG: API returns 402 Payment Required
    return { status: 402, error: 'Payment Required' }
  }
  
  const subtotal = cartData.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const tax = subtotal * 0.08
  let discount = 0
  
  if (version === 3 && couponCode === 'DISCOUNT20') {
    // V3 HIDDEN BUG: checks if any item has quantity >= 3 to trigger the bug
    const hasThreeOfSame = cartData.some(item => item.quantity >= 3)
    if (hasThreeOfSame) {
      // BUG: applies discount to (subtotal + tax) instead of just subtotal
      discount = (subtotal + tax) * 0.20
    } else {
      discount = subtotal * 0.20
    }
  } else if (couponCode === 'DISCOUNT20') {
    discount = subtotal * 0.20
  }
  
  const total = subtotal + tax - discount
  return {
    status: 200,
    data: {
      orderId: 'ORD-' + Math.random().toString(36).substr(2, 9).toUpperCase(),
      subtotal,
      tax,
      discount,
      total,
      success: true
    }
  }
}

export async function fetchProductRatings(productId, version) {
  await delay(300)
  const { products } = await import('../data/products.js')
  const product = products.find(p => p.id === productId)
  
  if (version === 2) {
    // V2 BUG: rating divided by undefined variable causes NaN
    const undefinedVar = undefined
    return { status: 200, data: { rating: product.rating / undefinedVar } }
  }
  
  return { status: 200, data: { rating: product ? product.rating : 0 } }
}
