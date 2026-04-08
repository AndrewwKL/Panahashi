// Simulación de base de datos

const PRODUCTS = [
  { id: 1, name: 'Sourdough Loaf', price: 4.50, emoji: '🍞', status: 'Ready now', stock: 8 },
  { id: 2, name: 'Baguette', price: 2.80, emoji: '🥖', status: 'Ready now', stock: 3 },
  { id: 3, name: 'Croissant', price: 2.20, emoji: '🥐', status: 'Ready 10:30', stock: 0 },
  { id: 4, name: 'Multigrain Bread', price: 5.00, emoji: '🍞', status: 'Ready 11:00', stock: 12 },
];

// ✅ Simula consulta a base de datos
export const getProducts = async () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(PRODUCTS);
    }, 500); // delay simulado
  });
};

// (Opcional) obtener por ID
export const getProductById = async (id) => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const product = PRODUCTS.find(p => p.id === id);
      resolve(product);
    }, 300);
  });
};