// Mock data store - replace with API calls
export const branches = [
  { id: 1, name: 'Downtown Branch', address: '123 Main St', phone: '555-0101' },
  { id: 2, name: 'Uptown Branch', address: '456 Oak Ave', phone: '555-0102' },
  { id: 3, name: 'Westside Branch', address: '789 Pine Rd', phone: '555-0103' },
];

export const menuItems = [
  { id: 1, name: 'Margherita Pizza', category: 'Main', price: 12.99, available: true },
  { id: 2, name: 'Caesar Salad', category: 'Appetizer', price: 8.99, available: true },
  { id: 3, name: 'Grilled Salmon', category: 'Main', price: 18.99, available: true },
  { id: 4, name: 'Chocolate Cake', category: 'Dessert', price: 6.99, available: true },
  { id: 5, name: 'Pasta Carbonara', category: 'Main', price: 14.99, available: true },
];

export const orders = [
  { id: 1001, branchId: 1, table: 5, items: [1, 2], status: 'pending', total: 21.98, timestamp: new Date().toISOString() },
  { id: 1002, branchId: 1, table: 3, items: [3, 4], status: 'preparing', total: 25.98, timestamp: new Date().toISOString() },
  { id: 1003, branchId: 2, table: 8, items: [5], status: 'ready', total: 14.99, timestamp: new Date().toISOString() },
];

export const employees = [
  { id: 1, name: 'John Doe', role: 'chef', branchId: 1, email: 'john@restaurant.com', phone: '555-1001' },
  { id: 2, name: 'Jane Smith', role: 'waiter', branchId: 1, email: 'jane@restaurant.com', phone: '555-1002' },
  { id: 3, name: 'Mike Johnson', role: 'delivery', branchId: 2, email: 'mike@restaurant.com', phone: '555-1003' },
];

export const attendance = [
  { id: 1, employeeId: 1, date: '2025-12-19', checkIn: '09:00', checkOut: '17:00', status: 'present' },
  { id: 2, employeeId: 2, date: '2025-12-19', checkIn: '10:00', checkOut: '18:00', status: 'present' },
];
