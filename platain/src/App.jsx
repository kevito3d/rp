import { useMemo, useState } from 'react'
import snacksInventory from './assets/Snacks_inventory'
import './App.css'

const formatCurrency = (value) => `$${value.toFixed(2)}`
const DISCOUNT_PERCENTAGE = 0.15

function App() {
  const [cart, setCart] = useState([])

  const addToCart = (product) => {
    setCart((currentCart) => {
      const cartProduct = currentCart.find((item) => item.id === product.id)

      if (cartProduct) {
        return currentCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        )
      }

      return [...currentCart, { ...product, quantity: 1 }]
    })
  }

  const incrementQuantity = (productId) => {
    setCart((currentCart) =>
      currentCart.map((item) =>
        item.id === productId
          ? { ...item, quantity: item.quantity + 1 }
          : item,
      ),
    )
  }

  const decrementQuantity = (productId) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity - 1 }
            : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const removeFromCart = (productId) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== productId),
    )
  }

  const subtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [cart],
  )

  const totalItems = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  )

  const hasDiscount = subtotal >= 15
  const discount = hasDiscount ? subtotal * DISCOUNT_PERCENTAGE : 0
  const total = subtotal - discount

  return (
    <main className="shop">
      <section className="shop-header">
        <p className="eyebrow">Inventario local</p>
        <h1>Snack shop</h1>
        <p>
          Agrega productos al carrito, ajusta cantidades y revisa el total en
          tiempo real.
        </p>
      </section>

      <section className="shop-layout" aria-label="Sistema de compras">
        <div className="products-panel">
          <div className="section-heading">
            <h2>Productos</h2>
            <span>{snacksInventory.length} disponibles</span>
          </div>

          <div className="products-list">
            {snacksInventory.map((product) => (
              <article className="product-card" key={product.id}>
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.type}</p>
                </div>
                <strong>{formatCurrency(product.price)}</strong>
                <button type="button" onClick={() => addToCart(product)}>
                  Agregar
                </button>
              </article>
            ))}
          </div>
        </div>

        <aside className="cart-panel" aria-label="Carrito de compras">
          <div className="section-heading">
            <h2>Carrito</h2>
            <span>{totalItems} items</span>
          </div>

          {cart.length === 0 ? (
            <p className="empty-cart">Todavia no hay productos agregados.</p>
          ) : (
            <div className="cart-list">
              {cart.map((item) => (
                <article className="cart-item" key={item.id}>
                  <div>
                    <h3>{item.name}</h3>
                    <p>
                      {item.type} · {formatCurrency(item.price)} c/u
                    </p>
                  </div>

                  <div className="quantity-control">
                    <button
                      type="button"
                      aria-label={`Disminuir ${item.name} ${item.type}`}
                      onClick={() => decrementQuantity(item.id)}
                    >
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button
                      type="button"
                      aria-label={`Aumentar ${item.name} ${item.type}`}
                      onClick={() => incrementQuantity(item.id)}
                    >
                      +
                    </button>
                  </div>

                  <button
                    type="button"
                    className="remove-button"
                    onClick={() => removeFromCart(item.id)}
                  >
                    Borrar
                  </button>

                  <strong>{formatCurrency(item.price * item.quantity)}</strong>
                </article>
              ))}
            </div>
          )}

          <div className="cart-total">
            <span>Subtotal</span>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>

          <div className="cart-saving">
            <span>Ahorro 15%</span>
            <strong>-{formatCurrency(discount)}</strong>
          </div>

          <div className="cart-payable">
            <span>Total a pagar</span>
            <strong>{formatCurrency(total)}</strong>
          </div>

          <p
            className={hasDiscount ? 'threshold-message is-active' : 'threshold-message'}
          >
            {hasDiscount
              ? `Descuento aplicado. Estas ahorrando ${formatCurrency(discount)}.`
              : 'Compra $15.00 o mas para activar el descuento del 15%.'}
          </p>
        </aside>
      </section>
    </main>
  )
}

export default App
