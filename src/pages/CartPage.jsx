import { formatCurrency } from '../data'
import OrderSummaryCard from '../components/OrderSummaryCard'

function CartPage({ cartItems, subtotal, totalSavings, onContinueShopping, onProceed, onUpdateQuantity }) {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="page-section">
      <div className="page-intro">
        <p className="eyebrow">Cart page</p>
        <h1>Review your cart before starting checkout.</h1>
        <p>When shoppers click proceed to checkout here, they move into the address form page next.</p>
      </div>

      <div className="checkout-layout">
        <div className="content-card">
          {cartItems.length > 0 ? (
            <div className="cart-page-items">
              {cartItems.map((item) => (
                <article className="cart-page-item" key={item.id}>
                  <div
                    className="cart-swatch"
                    style={{
                      '--accent': item.accent,
                      '--accent-soft': item.accentSoft,
                    }}
                  />
                  <div className="cart-page-copy">
                    <strong>{item.name}</strong>
                    <span>{formatCurrency(item.price)}</span>
                    <p>{item.delivery}</p>
                  </div>
                  <div className="quantity-stepper">
                    <button type="button" onClick={() => onUpdateQuantity(item.id, -1)}>
                      -
                    </button>
                    <span>{item.quantity}</span>
                    <button type="button" onClick={() => onUpdateQuantity(item.id, 1)}>
                      +
                    </button>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="empty-state">
              <h2>Your cart is empty</h2>
              <p>Add products from the marketplace, then come back here to continue checkout.</p>
              <button className="cta-primary" type="button" onClick={onContinueShopping}>
                Continue shopping
              </button>
            </div>
          )}

          {cartItems.length > 0 && (
            <div className="inline-actions">
              <button className="cta-secondary" type="button" onClick={onContinueShopping}>
                Continue shopping
              </button>
              <button className="cta-primary" type="button" onClick={onProceed}>
                Proceed to checkout
              </button>
            </div>
          )}
        </div>

        <OrderSummaryCard
          cartCount={cartCount}
          cartItems={cartItems}
          subtotal={subtotal}
          totalSavings={totalSavings}
          title="Order summary"
          actionLabel={cartItems.length > 0 ? 'Proceed to checkout' : 'Back to shop'}
          onAction={cartItems.length > 0 ? onProceed : onContinueShopping}
        />
      </div>
    </section>
  )
}

export default CartPage
