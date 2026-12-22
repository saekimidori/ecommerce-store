const BASE_URL = 'https://dummyjson.com/products'

export async function getProducts() {
  const res = await fetch(`${BASE_URL}?limit=0`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  const data = await res.json()
  return data.products
}

export async function getProduct(id) {
  const res = await fetch(`${BASE_URL}/${id}`)
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return res.json()
}