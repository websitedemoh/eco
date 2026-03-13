import OrderSummaryCard from '../components/OrderSummaryCard'

function VerificationPage({
  cartItems,
  subtotal,
  totalSavings,
  verificationForm,
  onChange,
  onBack,
  onSubmit,
}) {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="page-section">
      <div className="page-intro">
        <p className="eyebrow">Checkout step 3</p>
        <h1>Mock verification form</h1>
        <p>
          This testing step simulates verification only. Do not enter any real OTP or bank code
          here.
        </p>
      </div>

      <div className="checkout-layout">
        <form className="content-card form-card" onSubmit={onSubmit}>
          <div className="notice-card">
            <strong>Demo-only verification</strong>
            <p>
              Use any 6-digit test code to continue. This screen exists only to help you test the
              three-form checkout flow.
            </p>
          </div>

          <label className="field">
            <span>Test verification code</span>
            <input
              required
              inputMode="numeric"
              pattern="[0-9]{6}"
              placeholder="123456"
              value={verificationForm.code}
              onChange={(event) => onChange('code', event.target.value)}
            />
          </label>

          <label className="checkbox-field">
            <input
              required
              type="checkbox"
              checked={verificationForm.confirmTestMode}
              onChange={(event) => onChange('confirmTestMode', event.target.checked)}
            />
            <span>I understand this is a mock test form and not a real OTP step.</span>
          </label>

          <div className="inline-actions">
            <button className="cta-secondary" type="button" onClick={onBack}>
              Back to payment
            </button>
            <button className="cta-primary" type="submit">
              Finish checkout
            </button>
          </div>
        </form>

        <OrderSummaryCard
          cartCount={cartCount}
          cartItems={cartItems}
          subtotal={subtotal}
          totalSavings={totalSavings}
          title="Order summary"
          actionLabel="Back to payment"
          onAction={onBack}
        />
      </div>
    </section>
  )
}

export default VerificationPage
