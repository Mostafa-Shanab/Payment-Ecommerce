import api from "./api";

export async function createOrder(items) {
  const res = await api.post("/orders", {
    items,
  });

  return res.data;
}
