import { useEffect, useState } from 'react'
import './App.css'
import SiteHeader from './components/SiteHeader'
import {
  ROUTES,
  createEmptyPaymentForm,
  createEmptyShippingForm,
  createEmptyVerificationForm,
  getDiscountPercent,
  perks,
  products,
  quickLinks,
  spotlightSections,
  stats,
} from './data'
import HomePage from './pages/HomePage'
import CartPage from './pages/CartPage'
import AddressPage from './pages/AddressPage'
import PaymentPage from './pages/PaymentPage'
import VerificationPage from './pages/VerificationPage'
import ConfirmationPage from './pages/ConfirmationPage'

function App() {
  const getPath = () => {
    let path = window.location.pathname;
    if (path.startsWith('/eco/')) {
      path = path.slice(5);
    } else if (path === '/eco' || path === '/eco/') {
      path = '/';
    }
    if (path === '/' && window.location.search.startsWith('?/')) {
      path = window.location.search.slice(1).replace(/~and~/g, '&');
    }
    return path;
  };

  const [pathname, setPathname] = useState(getPath())
  const [searchQuery, setSearchQuery] = useState('')
  const [activeDepartment, setActiveDepartment] = useState('All')
  const [sortBy, setSortBy] = useState('featured')
  const [cart, setCart] = useState([])
  const [shippingForm, setShippingForm] = useState(createEmptyShippingForm)
  const [paymentForm, setPaymentForm] = useState(createEmptyPaymentForm)
  const [verificationForm, setVerificationForm] = useState(createEmptyVerificationForm)
  const [submittedOrder, setSubmittedOrder] = useState(null)

  useEffect(() => {
    const handlePopState = () => setPathname(getPath())

    window.addEventListener('popstate', handlePopState)

    return () => {
      window.removeEventListener('popstate', handlePopState)
    }
  }, [])

  useEffect(() => {
    const navigate = (nextPath) => {
      if (window.location.pathname !== nextPath) {
        window.history.pushState({}, '', nextPath)
        setPathname(nextPath)
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }
    }

    if ([ROUTES.address, ROUTES.payment, ROUTES.verification].includes(pathname) && cart.length === 0) {
      navigate(ROUTES.cart)
    }

    if (pathname === ROUTES.payment && !isShippingReady(shippingForm)) {
      navigate(ROUTES.address)
    }

    if (pathname === ROUTES.verification && !isPaymentReady(paymentForm)) {
      navigate(ROUTES.payment)
    }

    if (pathname === ROUTES.confirmation && !submittedOrder) {
      navigate(cart.length > 0 ? ROUTES.verification : ROUTES.cart)
    }
  }, [cart.length, pathname, paymentForm, shippingForm, submittedOrder])

  const goTo = (nextPath) => {
    const fullPath = nextPath === '/' ? '/eco/' : `/eco${nextPath}`;
    if (window.location.pathname !== fullPath) {
      window.history.pushState({}, '', fullPath)
      setPathname(nextPath)
    }

    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const departments = ['All', ...new Set(products.map((product) => product.department))]
  const normalizedQuery = searchQuery.trim().toLowerCase()

  const filteredProducts = products.filter((product) => {
    const matchesDepartment =
      activeDepartment === 'All' || product.department === activeDepartment

    const matchesQuery =
      normalizedQuery.length === 0 ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.department.toLowerCase().includes(normalizedQuery) ||
      product.badge.toLowerCase().includes(normalizedQuery)

    return matchesDepartment && matchesQuery
  })

  filteredProducts.sort((left, right) => {
    if (sortBy === 'price-low') {
      return left.price - right.price
    }

    if (sortBy === 'price-high') {
      return right.price - left.price
    }

    if (sortBy === 'rating') {
      return right.rating - left.rating
    }

    return getDiscountPercent(right) - getDiscountPercent(left)
  })

  const topDeals = [...products]
    .sort((left, right) => getDiscountPercent(right) - getDiscountPercent(left))
    .slice(0, 4)

  const cartItems = cart
    .map((item) => {
      const product = products.find((entry) => entry.id === item.id)

      if (!product) {
        return null
      }

      return {
        ...product,
        quantity: item.quantity,
      }
    })
    .filter(Boolean)

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0)
  const subtotal = cartItems.reduce((sum, item) => sum + item.price * item.quantity, 0)
  const totalSavings = cartItems.reduce(
    (sum, item) => sum + (item.originalPrice - item.price) * item.quantity,
    0,
  )

  const addToCart = (productId) => {
    setCart((currentCart) => {
      const existingItem = currentCart.find((item) => item.id === productId)

      if (existingItem) {
        return currentCart.map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + 1 } : item,
        )
      }

      return [...currentCart, { id: productId, quantity: 1 }]
    })
  }

  const updateQuantity = (productId, delta) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === productId ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    )
  }

  const goHomeAndScrollToResults = (department = 'All') => {
    setActiveDepartment(department)

    if (pathname !== ROUTES.home) {
      goTo(ROUTES.home)

      window.setTimeout(() => {
        document.querySelector('#results')?.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }, 100)

      return
    }

    document.querySelector('#results')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const handleSearchSubmit = (event) => {
    event.preventDefault()
    goHomeAndScrollToResults(activeDepartment)
  }

  const handleShippingSubmit = (event) => {
    event.preventDefault()

    if (!event.currentTarget.reportValidity()) {
      return
    }

    goTo(ROUTES.payment)
  }

  const handlePaymentSubmit = (event) => {
    event.preventDefault()

    if (!event.currentTarget.reportValidity()) {
      return
    }

    goTo(ROUTES.verification)
  }

  const handleVerificationSubmit = (event) => {
    event.preventDefault()

    if (!event.currentTarget.reportValidity()) {
      return
    }

    const order = {
      orderNumber: `EM-${Date.now().toString().slice(-8)}`,
      placedAt: new Date().toLocaleString('en-US'),
      shipping: { ...shippingForm },
      payment: { ...paymentForm },
      verificationStatus: 'Completed in demo mode',
      items: cartItems.map((item) => ({ ...item })),
      subtotal,
      totalSavings,
    }

    setSubmittedOrder(order)
    setCart([])
    goTo(ROUTES.confirmation)
  }

  const handleStartNewOrder = () => {
    setSubmittedOrder(null)
    setShippingForm(createEmptyShippingForm())
    setPaymentForm(createEmptyPaymentForm())
    setVerificationForm(createEmptyVerificationForm())
    goTo(ROUTES.home)
  }

  return (
    <div className="marketplace">
      <SiteHeader
        activeDepartment={activeDepartment}
        cartCount={cartCount}
        departments={departments}
        pathname={pathname}
        quickLinks={quickLinks}
        searchQuery={searchQuery}
        onDepartmentChange={setActiveDepartment}
        onHome={() => goTo(ROUTES.home)}
        onLinkClick={() => goHomeAndScrollToResults('All')}
        onSearchQueryChange={setSearchQuery}
        onSearchSubmit={handleSearchSubmit}
        onViewCart={() => goTo(ROUTES.cart)}
      />

      <main className="page">
        {pathname === ROUTES.cart && (
          <CartPage
            cartItems={cartItems}
            subtotal={subtotal}
            totalSavings={totalSavings}
            onContinueShopping={() => goTo(ROUTES.home)}
            onProceed={() => goTo(ROUTES.address)}
            onUpdateQuantity={updateQuantity}
          />
        )}

        {pathname === ROUTES.address && (
          <AddressPage
            cartItems={cartItems}
            subtotal={subtotal}
            totalSavings={totalSavings}
            shippingForm={shippingForm}
            onChange={(field, value) =>
              setShippingForm((current) => ({ ...current, [field]: value }))
            }
            onBack={() => goTo(ROUTES.cart)}
            onSubmit={handleShippingSubmit}
          />
        )}

        {pathname === ROUTES.payment && (
          <PaymentPage
            cartItems={cartItems}
            subtotal={subtotal}
            totalSavings={totalSavings}
            paymentForm={paymentForm}
            onChange={(field, value) =>
              setPaymentForm((current) => ({ ...current, [field]: value }))
            }
            onBack={() => goTo(ROUTES.address)}
            onSubmit={handlePaymentSubmit}
          />
        )}

        {pathname === ROUTES.verification && (
          <VerificationPage
            cartItems={cartItems}
            subtotal={subtotal}
            totalSavings={totalSavings}
            verificationForm={verificationForm}
            onChange={(field, value) =>
              setVerificationForm((current) => ({ ...current, [field]: value }))
            }
            onBack={() => goTo(ROUTES.payment)}
            onSubmit={handleVerificationSubmit}
          />
        )}

        {pathname === ROUTES.confirmation && submittedOrder && (
          <ConfirmationPage order={submittedOrder} onContinueShopping={handleStartNewOrder} />
        )}

        {pathname === ROUTES.home && (
          <HomePage
            departments={departments}
            activeDepartment={activeDepartment}
            filteredProducts={filteredProducts}
            topDeals={topDeals}
            spotlightSections={spotlightSections}
            perks={perks}
            stats={stats}
            cartItems={cartItems}
            cartCount={cartCount}
            subtotal={subtotal}
            totalSavings={totalSavings}
            sortBy={sortBy}
            onSortChange={setSortBy}
            onBrowseDepartment={goHomeAndScrollToResults}
            onAddToCart={addToCart}
            onViewCart={() => goTo(ROUTES.cart)}
          />
        )}
      </main>
    </div>
  )
}

const isShippingReady = (shippingForm) =>
  shippingForm.fullName.trim() &&
  shippingForm.email.trim() &&
  shippingForm.phone.trim() &&
  shippingForm.addressLine1.trim() &&
  shippingForm.city.trim() &&
  shippingForm.state.trim() &&
  shippingForm.postalCode.trim() &&
  shippingForm.country.trim()

const isPaymentReady = (paymentForm) =>
  paymentForm.method.trim() &&
  paymentForm.billingName.trim() &&
  paymentForm.billingEmail.trim() &&
  paymentForm.billingZip.trim() &&
  paymentForm.secureAcknowledgement

export default App
