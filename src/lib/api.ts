// API functions for user management

import axios from "axios";

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  "https://jsonplaceholder.typicode.com";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

export interface User {
  id: number;
  name: string;
  email: string;
  phone: string;
  website: string;
  username?: string;
  company?: {
    name: string;
  };
  address?: {
    city: string;
    street: string;
    suite: string;
    zipcode: string;
    geo?: { lat: string; lng: string };
  };
}

export async function getUsers(): Promise<User[]> {
  try {
    const response = await apiClient.get<User[]>("/users");
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch users: ${error.message}`);
    }
    throw new Error("Failed to fetch users");
  }
}

export async function getUser(id: number | string): Promise<User> {
  try {
    const response = await apiClient.get<User>(`/users/${id}`);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to fetch user: ${error.message}`);
    }
    throw new Error("Failed to fetch user");
  }
}

export async function createUser(user: Omit<User, "id">): Promise<User> {
  try {
    const response = await apiClient.post<User>("/users", user);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to create user: ${error.message}`);
    }
    throw new Error("Failed to create user");
  }
}

export async function updateUser(
  id: number | string,
  user: Partial<User>
): Promise<User> {
  try {
    const response = await apiClient.put<User>(`/users/${id}`, user);
    return response.data;
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to update user: ${error.message}`);
    }
    throw new Error("Failed to update user");
  }
}

export async function deleteUser(id: number | string): Promise<void> {
  try {
    await apiClient.delete(`/users/${id}`);
  } catch (error) {
    if (axios.isAxiosError(error)) {
      throw new Error(`Failed to delete user: ${error.message}`);
    }
    throw new Error("Failed to delete user");
  }
}
