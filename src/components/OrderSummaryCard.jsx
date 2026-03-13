import { formatCurrency } from '../data'

function OrderSummaryCard({
  cartCount,
  cartItems,
  subtotal,
  totalSavings,
  title,
  actionLabel,
  onAction,
}) {
  return (
    <aside className="summary-card">
      <div className="summary-header">
        <p className="eyebrow">{title}</p>
        <h3>{cartCount > 0 ? `${cartCount} item${cartCount > 1 ? 's' : ''}` : 'No items yet'}</h3>
      </div>

      {cartItems.length > 0 ? (
        <div className="summary-items">
          {cartItems.map((item) => (
            <article className="summary-item" key={item.id}>
              <div
                className="cart-swatch"
                style={{
                  '--accent': item.accent,
                  '--accent-soft': item.accentSoft,
                }}
              />
              <div className="summary-copy">
                <strong>{item.name}</strong>
                <span>
                  {item.quantity} x {formatCurrency(item.price)}
                </span>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cart-empty">
          <p>Add products to the cart and the next checkout pages will unlock automatically.</p>
        </div>
      )}

      <div className="cart-summary">
        <div>
          <span>Subtotal</span>
          <strong>{formatCurrency(subtotal)}</strong>
        </div>
        <div>
          <span>Your savings</span>
          <strong>{formatCurrency(totalSavings)}</strong>
        </div>
      </div>

      <button className="checkout-button" type="button" onClick={onAction}>
        {actionLabel}
      </button>
    </aside>
  )
}

export default OrderSummaryCard
