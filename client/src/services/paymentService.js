import api from "./api";

export async function checkout(orderId) {
  const res = await api.post("/payment/checkout", { orderId });

  return res.data;
}
