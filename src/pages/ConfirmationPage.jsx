import { buildOrderMailto, STORE_NOTIFICATION_EMAIL, formatCurrency } from '../data'

function ConfirmationPage({ order, onContinueShopping }) {
  return (
    <section className="page-section">
      <div className="page-intro">
        <p className="eyebrow">Checkout complete</p>
        <h1>Confirmation page</h1>
        <p>
          The checkout flow now ends on its own page. Order details can be drafted into an email
          without capturing unsafe payment credentials.
        </p>
      </div>

      <div className="confirmation-card">
        <div className="confirmation-header">
          <strong>Order {order.orderNumber}</strong>
          <span>{order.placedAt}</span>
        </div>

        <div className="confirmation-grid">
          <article className="summary-block">
            <h2>Shipping</h2>
            <p>{order.shipping.fullName}</p>
            <p>{order.shipping.addressLine1}</p>
            <p>{order.shipping.addressLine2 || '-'}</p>
            <p>
              {order.shipping.city}, {order.shipping.state} {order.shipping.postalCode}
            </p>
            <p>{order.shipping.country}</p>
            <p>{order.shipping.email}</p>
            <p>{order.shipping.phone}</p>
          </article>

          <article className="summary-block">
            <h2>Payment step</h2>
            <p>Method: {order.payment.method}</p>
            <p>Billing name: {order.payment.billingName}</p>
            <p>Billing email: {order.payment.billingEmail}</p>
            <p>Billing ZIP: {order.payment.billingZip}</p>
            <p>Order notes: {order.payment.orderNotes || '-'}</p>
          </article>

          <article className="summary-block">
            <h2>Order summary</h2>
            {order.items.map((item) => (
              <p key={item.id}>
                {item.name} x{item.quantity} - {formatCurrency(item.price * item.quantity)}
              </p>
            ))}
            <p>Subtotal: {formatCurrency(order.subtotal)}</p>
            <p>Savings: {formatCurrency(order.totalSavings)}</p>
          </article>
        </div>

        <div className="notice-card">
          <strong>Email handoff</strong>
          <p>
            Replace <code>{STORE_NOTIFICATION_EMAIL}</code> with your real order inbox or connect a
            backend endpoint. This demo only drafts non-sensitive order details into an email.
          </p>
        </div>

        <div className="inline-actions">
          <a className="cta-primary link-action" href={buildOrderMailto(order)}>
            Draft order email
          </a>
          <button className="cta-secondary" type="button" onClick={onContinueShopping}>
            Start new order
          </button>
        </div>
      </div>
    </section>
  )
}

export default ConfirmationPage
