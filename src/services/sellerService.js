import api from "../api/axios";

export const createSeller = async (data) => {
  return api.post("/seller/create-seller", data);
};

export const getAllSellers = async () => {
  return api.get("/seller/get-all-sellers");
};

export const updateSeller = async (id, data) => {
  return api.put(`/seller/update-seller/${id}`, data);
};

export const deleteSeller = async (id) => {
  return api.delete(`/seller/delete-seller/${id}`);
};