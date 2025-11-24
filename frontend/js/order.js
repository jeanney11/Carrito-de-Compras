let cart = JSON.parse(localStorage.getItem('cart')) || [];

const ORDER_URL = 'http://localhost:3001/api/orders';

const $cartCount = document.getElementById('cart-counter');
const $cartTableBody = document
  .getElementById('cart-table')
  .querySelector('tbody');

// actualiza el numerito del carrito
const updateCartCount = () => {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  if ($cartCount) {
    $cartCount.textContent = totalItems;
  }
};

const loadOrders = async () => {
  try {
    const response = await fetch(ORDER_URL);

    if (!response.ok) {
      console.error('Error al obtener órdenes', await response.text());
      $cartTableBody.innerHTML =
        '<tr><td colspan="4">Error al cargar el historial</td></tr>';
      return;
    }

    const orders = await response.json();

    renderOrders(orders);
  } catch (error) {
    console.error('Error de red al obtener órdenes:', error);
    $cartTableBody.innerHTML =
      '<tr><td colspan="4">Error al conectar con el servidor</td></tr>';
  }
};

const renderOrders = (orders) => {
  $cartTableBody.innerHTML = '';

  if (!orders || orders.length === 0) {
    $cartTableBody.innerHTML =
      '<tr><td colspan="4">No hay compras realizadas</td></tr>';
    return;
  }

  const options = { year: 'numeric', month: 'long', day: 'numeric' };

  const rowsHTML = orders
    .map((item) => {
      const date = item.date
        ? new Date(item.date).toLocaleDateString('es-ES', options)
        : '';

      const productsNames = (item.items || [])
        .map((product) => product.name)
        .join(', ');

      return `
        <tr>
          <td>${item._id}</td>
          <td>${date}</td>
          <td>${productsNames}</td>
          <td>$${item.totalPrice.toFixed(2)}</td>
        </tr>
      `;
    })
    .join('');

  $cartTableBody.innerHTML = rowsHTML;
};

document.addEventListener('DOMContentLoaded', () => {
  cart = JSON.parse(localStorage.getItem('cart')) || [];
  updateCartCount();
  loadOrders();
});