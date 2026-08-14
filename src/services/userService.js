import api from "../api/axios";

const API_URL = import.meta.env.VITE_API_URL;

export const getUsers = async () => {
    return api.get(`${API_URL}/user/users`);
}

export const createUser = async (data) => {
    return api.post(`${API_URL}/user/register`, data);
}

export const loginUser = async (data) => {
    return api.post(`${API_URL}/user/login`, data);
};

export const getUserProfile = async () => {
    return api.get(`${API_URL}/user/profile`);
};

export const updateUser = async (id, data) => {
    return api.put(`${API_URL}/user/update/${id}`, data)
}

export const deleteUser = async (id) => {
    return api.delete(`${API_URL}/user/delete/${id}`)
}