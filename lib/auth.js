// Mock auth - replace with real authentication
export const ROLES = {
  ADMIN: 'admin',
  MANAGER: 'manager',
  EMPLOYEE: 'employee',
  CHEF: 'chef',
  WAITER: 'waiter',
  DELIVERY: 'delivery',
  SECURITY: 'security',
  CUSTOMER: 'customer',
};

export const PERMISSIONS = {
  [ROLES.ADMIN]: ['all'],
  [ROLES.MANAGER]: ['orders', 'hr', 'reports', 'dashboard', 'menu'],
  [ROLES.EMPLOYEE]: ['orders', 'dashboard'],
  [ROLES.CHEF]: ['orders', 'dashboard'],
  [ROLES.WAITER]: ['orders', 'qr-order', 'dashboard'],
  [ROLES.DELIVERY]: ['orders', 'dashboard'],
  [ROLES.SECURITY]: ['dashboard'],
  [ROLES.CUSTOMER]: ['qr-order', 'orders'],
};

export function hasPermission(role, permission) {
  const perms = PERMISSIONS[role] || [];
  return perms.includes('all') || perms.includes(permission);
}

export function getCurrentUser() {
  // Mock user - replace with real session
  if (typeof window !== 'undefined') {
    const stored = localStorage.getItem('currentUser');
    return stored ? JSON.parse(stored) : null;
  }
  return null;
}

export function setCurrentUser(user) {
  if (typeof window !== 'undefined') {
    localStorage.setItem('currentUser', JSON.stringify(user));
  }
}

export function logout() {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('currentUser');
  }
}

export function login(email, password, role = ROLES.CUSTOMER, employeeType = null) {
  // Mock login - replace with real API call
  // For demo purposes, accept any email/password
  
  // If role is EMPLOYEE, use the employeeType as the actual role
  const actualRole = (role === ROLES.EMPLOYEE && employeeType) ? employeeType : role;
  
  const user = {
    id: Date.now(),
    email,
    role: actualRole,
    name: email.split('@')[0],
    branchId: 1, // Default branch
  };
  
  setCurrentUser(user);
  return true;
}
