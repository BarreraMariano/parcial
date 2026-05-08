import type { CartItem } from "../../../types/product";

const cartContainer = document.getElementById("cart-container")!;
const totalElemento = document.getElementById("total")!;


function getCart(): CartItem[] {
  return JSON.parse(localStorage.getItem("cart") || "[]");
}

function mostrarCart() {

  const cart = getCart();

  cartContainer.innerHTML = "";

  if (cart.length === 0) {
    cartContainer.innerHTML = `
      <h3>El carrito está vacío</h3>
    `;

    totalElemento.innerHTML = "";
    return;
  }

  let total = 0;
  cart.forEach(item => {

    const subtotal = item.precio * item.quantity;

    total += subtotal;

    const productoDiv = document.createElement("div");

    productoDiv.innerHTML = `
      <hr>

      <h3>${item.nombre}</h3>

      <p>Precio: $${item.precio}</p>

      <p>Cantidad: ${item.quantity}</p>

      <p>Subtotal: $${subtotal}</p>
    `;

    cartContainer.appendChild(productoDiv);
  });

  totalElemento.innerHTML = `
    Total a pagar: $${total}
  `;
}

const eliminarButton = document.getElementById("eliminar-cart")!;

eliminarButton.addEventListener("click", () => {

  localStorage.removeItem("cart");

  mostrarCart();
});

mostrarCart();