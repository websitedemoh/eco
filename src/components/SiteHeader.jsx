import { ROUTES } from '../data'

function SiteHeader({
  activeDepartment,
  cartCount,
  departments,
  pathname,
  quickLinks,
  searchQuery,
  onDepartmentChange,
  onHome,
  onLinkClick,
  onSearchQueryChange,
  onSearchSubmit,
  onViewCart,
}) {
  return (
    <header className="masthead">
      <div className="utility-row">
        <button className="brand button-reset" type="button" onClick={onHome}>
          <span className="brand-mark">eco</span>
          <span className="brand-wordmark">mart</span>
        </button>

        <div className="delivery-chip">
          <span>Deliver to</span>
          <strong>Your doorstep</strong>
        </div>

        <form className="search-shell" onSubmit={onSearchSubmit}>
          <label className="search-category">
            <span className="sr-only">Department</span>
            <select
              value={activeDepartment}
              onChange={(event) => onDepartmentChange(event.target.value)}
              aria-label="Department"
            >
              {departments.map((department) => (
                <option key={department} value={department}>
                  {department}
                </option>
              ))}
            </select>
          </label>

          <input
            type="search"
            value={searchQuery}
            onChange={(event) => onSearchQueryChange(event.target.value)}
            placeholder="Search products, brands, and deals"
            aria-label="Search products"
          />

          <button className="search-button" type="submit">
            Search
          </button>
        </form>

        <div className="header-actions">
          <button className="account-link button-reset" type="button" onClick={onHome}>
            <span>{pathname === ROUTES.home ? 'Browse' : 'Back to'}</span>
            <strong>{pathname === ROUTES.home ? 'Marketplace' : 'Shop'}</strong>
          </button>
          <button className="account-link button-reset" type="button" onClick={onViewCart}>
            <span>Returns</span>
            <strong>& Orders</strong>
          </button>
          <button className="cart-link button-reset" type="button" onClick={onViewCart}>
            <span className="cart-count">{cartCount}</span>
            <strong>Cart</strong>
          </button>
        </div>
      </div>

      <div className="nav-row">
        <button type="button" onClick={onHome}>
          Home
        </button>
        {quickLinks.map((link) => (
          <button key={link} type="button" onClick={onLinkClick}>
            {link}
          </button>
        ))}
        <button type="button" onClick={onViewCart}>
          Cart page
        </button>
      </div>
    </header>
  )
}

export default SiteHeader
