import axios, { AxiosResponse } from 'axios';

const API_URL = 'https://api.example.com/products'; // Mock backend URL
const CLOUDINARY_UPLOAD_URL = 'https://api.cloudinary.com/v1_1/your_cloud_name/upload'; // Replace with your Cloudinary cloud name
const CLOUDINARY_PRESET = 'your_upload_preset'; // Replace with your Cloudinary upload preset

export interface Product {
  id?: number;
  name: string;
  price: string;
  description: string;
  imageUrl: string;
}

export const uploadImage = async (file: File): Promise<string> => {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', CLOUDINARY_PRESET);

  const response: AxiosResponse<{ secure_url: string }> = await axios.post(CLOUDINARY_UPLOAD_URL, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  });
  return response.data.secure_url;
};

export const getProducts = async (): Promise<Product[]> => {
  const response: AxiosResponse<Product[]> = await axios.get(API_URL);
  return response.data;
};

export const addProduct = async (product: Product): Promise<Product> => {
  const response: AxiosResponse<Product> = await axios.post(API_URL, product);
  return response.data;
};

export const updateProduct = async (id: number, product: Product): Promise<Product> => {
  const response: AxiosResponse<Product> = await axios.put(`${API_URL}/${id}`, product);
  return response.data;
};

export const deleteProduct = async (id: number): Promise<void> => {
  await axios.delete(`${API_URL}/${id}`);
};