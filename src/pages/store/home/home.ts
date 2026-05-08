import { PRODUCTOS } from "../../../data/data";
import type { Producto, CartItem } from "../../../types/product";

const container = document.getElementById("productos")!;
const searchInput = document.getElementById("search") as HTMLInputElement;
const categoriaFilter = document.getElementById("categoriaFilter") as HTMLSelectElement;

function mostrarProducts(productos: Producto[]) {
  container.innerHTML = "";

  if (productos.length === 0) {
    container.innerHTML = "<p>No se encontraron productos</p>";
    return;
  }

  productos.forEach(producto => {
    const card = document.createElement("div");

    card.innerHTML = `
      <h3>${producto.nombre}</h3>
      <p>Precio: $${producto.precio}</p>
      <p>Categoría: ${producto.categoria}</p>

      <button class="add-btn" data-id="${producto.id}">
        Agregar al carrito
      </button>
    `;

    container.appendChild(card);
  });

  activarButones();
}

function activarButones() {
  const buttons = document.querySelectorAll(".add-btn");

  buttons.forEach(button => {
    button.addEventListener("click", () => {
      const id = Number(button.getAttribute("data-id"));

      const producto = PRODUCTOS.find(p => p.id === id);

      if (producto) {
        agregarCart(producto);
        alert("Producto agregado al carrito");
      }
    });
  });
}

function agregarCart(producto: Producto) {
  const cart: CartItem[] = JSON.parse(
    localStorage.getItem("cart") || "[]"
  );

  const existeProducto = cart.find(item => item.id === producto.id);

  if (existeProducto) {
    existeProducto.quantity += 1;
  } else {
    cart.push({
      ...producto,
      quantity: 1
    });
  }

  localStorage.setItem("cart", JSON.stringify(cart));
}

searchInput.addEventListener("input", () => {
  const text = searchInput.value.toLowerCase();

  const filtered = PRODUCTOS.filter(producto =>
    producto.nombre.toLowerCase().includes(text)
  );

  mostrarProducts(filtered);
});

categoriaFilter.addEventListener("change", () => {
  const category = categoriaFilter.value;

  if (category === "Todos") {
    mostrarProducts(PRODUCTOS);
    return;
  }

  const filtered = PRODUCTOS.filter(
    producto => producto.categoria === category
  );

  mostrarProducts(filtered);
});


mostrarProducts(PRODUCTOS);