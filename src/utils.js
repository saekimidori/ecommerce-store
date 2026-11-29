const comparators = {
  name: (a, b) => a.title.localeCompare(b.title),
  "price-low-high": (a, b) => a.price - b.price,
  "price-high-low": (a, b) => b.price - a.price,
  "rating-high-low": (a, b) => b.rating - a.rating,
  "rating-low-high": (a, b) => a.rating - b.rating
}

export function getVisibleProducts(products, {search, category, sort}) {
    const query = search.trim().toLowerCase()
    const result = products.filter(product => {
      const matchesSearch = product.title.toLowerCase().includes(query)
      const matchesCategory = category === "all" || product.category === category
      
      return matchesSearch && matchesCategory
    })
    const compare = comparators[sort]
    if (compare) result.sort(compare)
    return result
}