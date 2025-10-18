import React from 'react'

function Product({ name, price }) {
  return <li>{name} - ${price}</li>
}

export default function ConditionalRendering() {
  const products = [
    { name: 'Laptop', price: 700 },
    { name: 'Mouse', price: 30 },
    { name: 'Keyboard', price: 50 },
  ]

  const showProducts = true

  return (
    <div className="container mt-4">
      <h2>Conditional Rendering & List Example</h2>
      {showProducts ? (
        <ul>
          {products.map((p, i) => (
            <Product key={i} name={p.name} price={p.price} />
          ))}
        </ul>
      ) : (
        <p>No products available</p>
      )}
    </div>
  )
}
