import { useState } from 'react'
import Navbar from '../components/Navbar/Navbar'
import Hero from '../components/Hero/Hero'
import Categories from '../components/Categories/Categories'
import ProductGrid from '../components/ProductGrid/ProductGrid'
import CartSidebar from '../components/CartSidebar/CartSidebar'
import products from '../data/products'

const Home = () => {
  const [search, setSearch] = useState('')
  const [cartOpen, setCartOpen] = useState(false)

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  )

  return (
    <>
      <Navbar
        search={search}
        setSearch={setSearch}
        setCartOpen={setCartOpen}
      />

      <Hero />

      <Categories />

      <ProductGrid products={filteredProducts} />

      <CartSidebar
        cartOpen={cartOpen}
        setCartOpen={setCartOpen}
      />
    </>
  )
}

export default Home