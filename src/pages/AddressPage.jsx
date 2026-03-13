import OrderSummaryCard from '../components/OrderSummaryCard'

function AddressPage({ cartItems, subtotal, totalSavings, shippingForm, onChange, onBack, onSubmit }) {
  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)

  return (
    <section className="page-section">
      <div className="page-intro">
        <p className="eyebrow">Checkout step 1</p>
        <h1>Shipping details form</h1>
        <p>Collect the shopper's name and address here, then send them to the payment step.</p>
      </div>

      <div className="checkout-layout">
        <form className="content-card form-card" onSubmit={onSubmit}>
          <div className="field-grid two-column">
            <label className="field">
              <span>Full name</span>
              <input
                required
                value={shippingForm.fullName}
                onChange={(event) => onChange('fullName', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Email</span>
              <input
                required
                type="email"
                value={shippingForm.email}
                onChange={(event) => onChange('email', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Phone</span>
              <input
                required
                value={shippingForm.phone}
                onChange={(event) => onChange('phone', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Country</span>
              <input
                required
                value={shippingForm.country}
                onChange={(event) => onChange('country', event.target.value)}
              />
            </label>
          </div>

          <div className="field-grid">
            <label className="field">
              <span>Address line 1</span>
              <input
                required
                value={shippingForm.addressLine1}
                onChange={(event) => onChange('addressLine1', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Address line 2</span>
              <input
                value={shippingForm.addressLine2}
                onChange={(event) => onChange('addressLine2', event.target.value)}
              />
            </label>
          </div>

          <div className="field-grid three-column">
            <label className="field">
              <span>City</span>
              <input
                required
                value={shippingForm.city}
                onChange={(event) => onChange('city', event.target.value)}
              />
            </label>
            <label className="field">
              <span>State</span>
              <input
                required
                value={shippingForm.state}
                onChange={(event) => onChange('state', event.target.value)}
              />
            </label>
            <label className="field">
              <span>Postal code</span>
              <input
                required
                value={shippingForm.postalCode}
                onChange={(event) => onChange('postalCode', event.target.value)}
              />
            </label>
          </div>

          <div className="inline-actions">
            <button className="cta-secondary" type="button" onClick={onBack}>
              Back to cart
            </button>
            <button className="cta-primary" type="submit">
              Continue to payment
            </button>
          </div>
        </form>

        <OrderSummaryCard
          cartCount={cartCount}
          cartItems={cartItems}
          subtotal={subtotal}
          totalSavings={totalSavings}
          title="Order summary"
          actionLabel="Back to cart"
          onAction={onBack}
        />
      </div>
    </section>
  )
}

export default AddressPage
