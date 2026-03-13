import OrderSummaryCard from '../components/OrderSummaryCard'
import { formatCurrency, getDiscountPercent, getRatingLabel, products } from '../data'

function HomePage({
  departments,
  activeDepartment,
  filteredProducts,
  topDeals,
  spotlightSections,
  perks,
  stats,
  cartItems,
  cartCount,
  subtotal,
  totalSavings,
  sortBy,
  onSortChange,
  onBrowseDepartment,
  onAddToCart,
  onViewCart,
}) {
  return (
    <>
      <section className="hero-layout">
        <article className="hero-banner">
          <p className="eyebrow">Marketplace week</p>
          <h1>Shop an Amazon-style marketplace experience with a real cart-to-checkout flow.</h1>
          <p className="hero-copy">
            This version keeps the dense shopping layout, then hands users into a separate cart
            page, an address form, a safe payment step, a mock verification form, and a final
            confirmation screen.
          </p>

          <div className="hero-actions">
            <button className="cta-primary" type="button" onClick={() => onBrowseDepartment('All')}>
              Shop all deals
            </button>
            <button
              className="cta-secondary"
              type="button"
              onClick={() => onBrowseDepartment('Electronics')}
            >
              Browse electronics
            </button>
          </div>

          <div className="hero-stats">
            {stats.map((stat) => (
              <article className="stat-card" key={stat.label}>
                <strong>{stat.value}</strong>
                <span>{stat.label}</span>
              </article>
            ))}
          </div>
        </article>

        <div className="hero-side">
          <article className="deal-callout">
            <p className="eyebrow">Checkout flow</p>
            <h2>Cart, shipping, payment, verification, and confirmation are all separated now.</h2>
            <p>Use the cart button any time, then move through checkout one page at a time.</p>
            <button type="button" onClick={onViewCart}>
              Open cart page
            </button>
          </article>

          <div className="mini-deals">
            {topDeals.slice(0, 2).map((product) => (
              <article
                className="mini-deal-card"
                key={product.id}
                style={{
                  '--accent': product.accent,
                  '--accent-soft': product.accentSoft,
                }}
              >
                <div className="mini-visual">
                  <div className="orb orb-large" />
                  <div className="orb orb-small" />
                </div>
                <div className="mini-copy">
                  <span>{product.department}</span>
                  <strong>{product.name}</strong>
                  <p>{getDiscountPercent(product)}% off</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="shelf-grid">
        {spotlightSections.map((section) => {
          const sectionProducts = products
            .filter((product) => product.department === section.department)
            .slice(0, 2)

          return (
            <article className="shelf-card" key={section.title}>
              <div className="shelf-header">
                <p className="eyebrow">{section.department}</p>
                <h3>{section.title}</h3>
                <p>{section.copy}</p>
              </div>

              <div className="shelf-items">
                {sectionProducts.map((product) => (
                  <div className="shelf-item" key={product.id}>
                    <strong>{product.name}</strong>
                    <span>{formatCurrency(product.price)}</span>
                  </div>
                ))}
              </div>

              <button type="button" onClick={() => onBrowseDepartment(section.department)}>
                Shop {section.department}
              </button>
            </article>
          )
        })}
      </section>

      <section className="results-section" id="results">
        <div className="results-header">
          <div>
            <p className="eyebrow">Results</p>
            <h2>
              {filteredProducts.length} items for{' '}
              {activeDepartment === 'All' ? 'all departments' : activeDepartment}
            </h2>
          </div>

          <label className="sort-control">
            <span>Sort by</span>
            <select value={sortBy} onChange={(event) => onSortChange(event.target.value)}>
              <option value="featured">Featured deals</option>
              <option value="price-low">Price: low to high</option>
              <option value="price-high">Price: high to low</option>
              <option value="rating">Highest rating</option>
            </select>
          </label>
        </div>

        <div className="results-layout">
          <aside className="filters-panel">
            <div className="panel-card">
              <h3>Departments</h3>
              <div className="department-list">
                {departments.map((department) => (
                  <button
                    key={department}
                    type="button"
                    className={
                      department === activeDepartment
                        ? 'department-chip active'
                        : 'department-chip'
                    }
                    onClick={() => onBrowseDepartment(department)}
                  >
                    {department}
                  </button>
                ))}
              </div>
            </div>

            <div className="panel-card">
              <h3>Why shoppers buy here</h3>
              <div className="perk-list">
                {perks.map((perk) => (
                  <article className="perk-card" key={perk.title}>
                    <strong>{perk.title}</strong>
                    <span>{perk.copy}</span>
                  </article>
                ))}
              </div>
            </div>
          </aside>

          <div className="catalog-column">
            <section className="deal-row">
              <div className="row-heading">
                <h3>Today's deals</h3>
                <p>Marketplace cards with savings front and center.</p>
              </div>

              <div className="deal-grid">
                {topDeals.map((product) => (
                  <article
                    className="deal-card"
                    key={product.id}
                    style={{
                      '--accent': product.accent,
                      '--accent-soft': product.accentSoft,
                    }}
                  >
                    <div className="deal-visual">
                      <div className="orb orb-large" />
                      <div className="orb orb-small" />
                    </div>
                    <div className="deal-copy">
                      <span className="deal-badge">{getDiscountPercent(product)}% off</span>
                      <strong>{product.name}</strong>
                      <p>{formatCurrency(product.price)}</p>
                    </div>
                    <button type="button" onClick={() => onAddToCart(product.id)}>
                      Add to cart
                    </button>
                  </article>
                ))}
              </div>
            </section>

            <section className="catalog-grid">
              {filteredProducts.map((product) => (
                <article
                  className="product-card"
                  key={product.id}
                  style={{
                    '--accent': product.accent,
                    '--accent-soft': product.accentSoft,
                  }}
                >
                  <div className="product-visual">
                    <div className="orb orb-large" />
                    <div className="orb orb-small" />
                  </div>

                  <div className="product-copy">
                    <span className="product-badge">{product.badge}</span>
                    <h3>{product.name}</h3>
                    <p>{product.description}</p>
                    <div className="rating-row">
                      <span>{getRatingLabel(product.rating)}</span>
                      <strong>{product.rating.toFixed(1)}</strong>
                      <span>{product.reviews.toLocaleString()} reviews</span>
                    </div>
                    <div className="price-row">
                      <strong>{formatCurrency(product.price)}</strong>
                      <span>{formatCurrency(product.originalPrice)}</span>
                      <em>Save {getDiscountPercent(product)}%</em>
                    </div>
                    <div className="delivery-row">
                      <strong>{product.delivery}</strong>
                      <span>{product.stock}</span>
                    </div>
                  </div>

                  <button className="add-button" type="button" onClick={() => onAddToCart(product.id)}>
                    Add to cart
                  </button>
                </article>
              ))}
            </section>
          </div>

          <aside className="snapshot-panel">
            <OrderSummaryCard
              cartCount={cartCount}
              cartItems={cartItems}
              subtotal={subtotal}
              totalSavings={totalSavings}
              title="Cart snapshot"
              actionLabel="Open cart page"
              onAction={onViewCart}
            />
          </aside>
        </div>
      </section>
    </>
  )
}

export default HomePage
