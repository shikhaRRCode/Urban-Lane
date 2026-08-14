import api from "../api/axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getAllProducts = async (params = {}) => {
    return api.get(`${API_URL}/product/all-products`, { params });
};

export const findProductByCode = async (data) => {
    return api.post(`${API_URL}/product/find-product-by-code`, data);
};

export const createProduct = async (data) => {
    return api.post(`${API_URL}/product/create-product`, data);
};

export const uploadProductImage = async (formData) => {
    return api.post(`${API_URL}/product/upload-image`, formData);
};

export const addRating = async (code, data) => {
    return api.post(`${API_URL}/product/add-rating/${code}`, data);
};
export const getSellerProducts = async (params = {}) => {
    return api.get(`${API_URL}/product/seller/products`, { params });
};

export const getSellerDashboardStats = async () => {
    return api.get(`${API_URL}/product/seller/dashboard`);
};

export const deleteProduct = async (id) => {
    return api.delete(`${API_URL}/product/delete-product/${id}`);
};
