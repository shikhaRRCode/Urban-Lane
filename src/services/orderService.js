import api from "../api/axios";

const API_URL = import.meta.env.VITE_API_URL;

export const createOrder = async (orderData) => {
    return api.post(`${API_URL}/order/create`, orderData);
};

export const getUserOrders = async () => {
    return api.get(`${API_URL}/order/my-orders`);
};

export const getAllOrders = async () => {
    return api.get(`${API_URL}/order/all-orders`);
};

export const getSellerOrders = async () => {
    return api.get(`${API_URL}/order/seller-orders`);
};

export const updateOrderStatus = async (id, status) => {
    return api.put(`${API_URL}/order/update-status/${id}`, { orderStatus: status });
};
