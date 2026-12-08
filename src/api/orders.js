import { api } from "./client"

// DummyJSON "carts" are used as orders.
export async function fetchOrders({ limit = 3, signal } = {}) {
  const { data } = await api.get("/carts", { params: { limit }, signal })
  return data.carts // [{ id, products, total, totalProducts, totalQuantity }]
}
