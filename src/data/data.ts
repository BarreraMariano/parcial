import type { Producto } from "../types/product";

export const PRODUCTOS: Producto[] = [
  { id: 1, nombre: "Pizza", precio: 2000, categoria: "Comida" },
  { id: 2, nombre: "Hamburguesa", precio: 1500, categoria: "Comida" },
  { id: 3, nombre: "Coca Cola", precio: 800, categoria: "Bebida" },
  { id: 4, nombre: "Agua", precio: 500, categoria: "Bebida" }
];

export const getCategorias = () => {
  return ["Todos", "Comida", "Bebida"];
};