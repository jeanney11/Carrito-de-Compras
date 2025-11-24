export const cartFunction = () => {
  const $addToCartButton = document.querySelectorAll('.add-to-cart');
  const $cartCount = document.getElementById('cart-counter');

  let cart = JSON.parse(localStorage.getItem('cart')) || [];

  const updateCartCount = () => {
    const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);
    if ($cartCount) {
      $cartCount.textContent = totalItems;
    }
  };

  const addToCart = (productId, productName, productPrice) => {
    const existingProduct = cart.find((item) => item.productId === productId);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      const newProduct = {
        productId,
        name: productName,
        price: productPrice,
        quantity: 1,
      };
      cart.push(newProduct);
    }

    localStorage.setItem('cart', JSON.stringify(cart));
    updateCartCount();
  };

  // listeners a botones
  $addToCartButton.forEach((button) => {
    button.addEventListener('click', (e) => {
      const productCard = e.target.closest('.product-card');

      // usamos data-id, data-name, data-price
      const productId = button.dataset.id;
      const productName = button.dataset.name;
      const productPrice = Number(button.dataset.price);

      addToCart(productId, productName, productPrice);
    });
  });

  updateCartCount();
};





