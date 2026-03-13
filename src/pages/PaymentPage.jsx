import OrderSummaryCard from '../components/OrderSummaryCard'

function PaymentPage({ cartItems, subtotal, totalSavings, paymentForm, onChange, onBack, onSubmit }) {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="page-section">
      <div className="page-intro">
        <p className="eyebrow">Checkout step 2</p>
        <h1>Safe payment step</h1>
        <p>
          This form captures billing contact preferences only. It intentionally does not collect raw
          card numbers, CVV, or live OTP codes.
        </p>
      </div>

      <div className="checkout-layout">
        <form className="content-card form-card" onSubmit={onSubmit}>
          <div className="notice-card">
            <strong>Secure payment </strong>
          </div>

          <div className="field-grid two-column">
            <label className="field">
              <span>Card holder name</span>
              <input
                required
                value={paymentForm.cardholderName}
                onChange={(event) => onChange('cardholderName', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Card details</span>
              <input
                required
                placeholder="1234 5678 9012 3456"
                value={paymentForm.cardDetails}
                onChange={(event) => onChange('cardDetails', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Expiry date</span>
              <input
                required
                placeholder="MM/YY"
                value={paymentForm.expiry}
                onChange={(event) => onChange('expiry', event.target.value)}
              />
            </label>
            <label className="field">
              <span>CVV</span>
              <input
                required
                placeholder="123"
                value={paymentForm.cvv}
                onChange={(event) => onChange('cvv', event.target.value)}
              />
            </label>
          </div>

          <div className="inline-actions">
            <button className="cta-secondary" type="button" onClick={onBack}>
              Back to address
            </button>
            <button className="cta-primary" type="submit">
              Continue to verification
            </button>
          </div>
        </form>

        <OrderSummaryCard
          cartCount={cartCount}
          cartItems={cartItems}
          subtotal={subtotal}
          totalSavings={totalSavings}
          title="Order summary"
          actionLabel="Back to address"
          onAction={onBack}
        />
      </div>
    </section>
  )
}

export default PaymentPage
