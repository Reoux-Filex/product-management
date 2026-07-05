import axios from 'axios'

const BASE_URL = 'http://localhost:5000'

export const getProducts = async () => {
  const response = await axios.get(`${BASE_URL}/products`)
  return response.data
}

export const getProductById = async (id) => {
  const response = await axios.get(`${BASE_URL}/products/${id}`)
  return response.data
}

export const addProduct = async (data) => {
  const response = await axios.post(`${BASE_URL}/products`, data)
  return response.data
}

export const updateProduct = async (id, data) => {
  const response = await axios.put(`${BASE_URL}/products/${id}`, data)
  return response.data
}

export const deleteProduct = async (id) => {
  const response = await axios.delete(`${BASE_URL}/products/${id}`)
  return response.data
}

export const getCategories = async () => {
  const response = await axios.get(`${BASE_URL}/categories`)
  return response.data
}