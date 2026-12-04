import axios from 'axios'

const baseUrl = 'https://localhost:7138/api/Product'
let token = null

const setToken = (newToken) => {
  token = `Bearer ${newToken}`
}

const getAll = async () => {
  const config = {
    headers: { Authorization: token },
  }

  const response = await axios.get(baseUrl, config)
  return response.data
}

const create = async (newProduct) => {
  const config = {
    headers: { Authorization: token },
  }

  const response = await axios.post(baseUrl, newProduct, config)
  return response
}

const remove = async (id) => {
  const config = {
    headers: { Authorization: token },
  }

  const response = await axios.delete(`${baseUrl}/${id}`, config)
  return response
}

const update = async (product) => {
  const config = {
    headers: { Authorization: token },
  }

  const response = await axios.put(
    `${baseUrl}/${product.productId}`,
    product,
    config
  )

  return response
}
export default { getAll, create, remove, update, setToken }