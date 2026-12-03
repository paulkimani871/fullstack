import { ProductForm } from '@/components/ProductForm'
import { ProductsTable } from '@/components/ProductsTable'
import React from 'react'

function Products() {
  return (
    <div>
        <ProductForm/>
        <ProductsTable/>
    </div>
  )
}

export default Products