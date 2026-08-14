import { useState, useEffect } from "react";

import * as userService from '../services/userService';

export default function useUsers() {
    const addUser = async (data) => {
        await userService.createUser(data);
    }

    const editUser = async (id, data) => {
        await userService.updateUser(id, data)
    }

    const removeUser = async (id) => {
        await userService.deleteUser(id)
    }

    return { addUser, editUser, removeUser }
}