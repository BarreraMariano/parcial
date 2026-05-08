export interface Producto {
  id: number;
  nombre: string;
  precio: number;
  categoria: string;
}

export interface CartItem extends Producto {
  quantity: number;
}