const CHECKOUT_URL = 'http://localhost:3001/api/orders';

const $cartCount = document.getElementById('cart-counter');
const $cartTableBody = document
  .getElementById('cart-table')
  .querySelector('tbody');
const $checkoutButton = document.getElementById('checkout');

let cart = JSON.parse(localStorage.getItem('cart')) || [];

// Actualizar contador
const updateCartCount = () => {
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
  if ($cartCount) {
    $cartCount.textContent = totalItems;
  }
};

// Dibujar tabla
const renderCart = () => {
  $cartTableBody.innerHTML = '';

  if (cart.length === 0) {
    $cartTableBody.innerHTML = `
      <tr>
        <td colspan="5">El carrito está vacío</td>
      </tr>
    `;
    return;
  }

  const rowsHTML = cart
    .map(
      (item) => `
        <tr>
          <td>${item.name}</td>
          <td>$${item.price.toFixed(2)}</td>
          <td>${item.quantity}</td>
          <td>$${(item.price * item.quantity).toFixed(2)}</td>
          <td>
            <img class="delete" data-id="${item.productId}" 
               src="./img/trash.svg" width="26px" />
          </td>
        </tr>
      `
    )
    .join('');

  $cartTableBody.innerHTML = rowsHTML;
  attachDeleteEvent();
};

// Eliminar item
const deleteCartItem = (productId) => {
  cart = cart.filter((item) => item.productId !== productId);
  localStorage.setItem('cart', JSON.stringify(cart));
  renderCart();
  updateCartCount();
};

// Agregar eventos a iconos de borrar
const attachDeleteEvent = () => {
  const deleteButtons = document.querySelectorAll('.delete');

  deleteButtons.forEach((button) => {
    button.addEventListener('click', (e) => {
      const productId = e.target.getAttribute('data-id');
      deleteCartItem(productId);
    });
  });
};

// Checkout
const checkout = async () => {
  if (cart.length === 0) {
    alert('El carrito está vacío');
    return;
  }

  try {
    const response = await fetch(CHECKOUT_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ items: cart }),
    });

    if (response.ok) {
      localStorage.removeItem('cart');
      cart = [];
      renderCart();
      updateCartCount();
      alert('Compra realizada con éxito');
    } else {
      console.error('Error en la respuesta:', await response.text());
      alert('Error al procesar la compra');
    }
  } catch (error) {
    console.error('Error en el checkout:', error);
    alert('Hubo un problema al finalizar la compra');
  }
};

// Inicializar
document.addEventListener('DOMContentLoaded', () => {
  cart = JSON.parse(localStorage.getItem('cart')) || [];
  renderCart();
  updateCartCount();
  if ($checkoutButton) {
    $checkoutButton.addEventListener('click', checkout);
  }
});