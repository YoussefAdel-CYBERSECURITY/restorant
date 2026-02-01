// Simple cart store using localStorage
export const cartStore = {
  getCart() {
    if (typeof window !== 'undefined') {
      const cart = localStorage.getItem('cart');
      return cart ? JSON.parse(cart) : [];
    }
    return [];
  },

  setCart(cart) {
    if (typeof window !== 'undefined') {
      localStorage.setItem('cart', JSON.stringify(cart));
    }
  },

  addItem(item) {
    const cart = this.getCart();
    const existingItem = cart.find(i => i.id === item.id);
    
    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...item, quantity: 1 });
    }
    
    this.setCart(cart);
    return cart;
  },

  removeItem(itemId) {
    const cart = this.getCart();
    const filtered = cart.filter(i => i.id !== itemId);
    this.setCart(filtered);
    return filtered;
  },

  updateQuantity(itemId, quantity) {
    const cart = this.getCart();
    const item = cart.find(i => i.id === itemId);
    
    if (item) {
      if (quantity <= 0) {
        return this.removeItem(itemId);
      }
      item.quantity = quantity;
      this.setCart(cart);
    }
    
    return cart;
  },

  clearCart() {
    this.setCart([]);
    return [];
  },

  getTotal() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  },

  getItemCount() {
    const cart = this.getCart();
    return cart.reduce((sum, item) => sum + item.quantity, 0);
  }
};
