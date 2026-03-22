import { useState } from 'react'
import './BugDocPage.css'

const bugs = {
  1: [
    { id: 'V1-B01', type: 'UI', severity: 'Medium', description: 'Product images are distorted', howToFind: 'Visit the home page and look at the product card images - they are stretched/squashed due to object-fit: fill', fixed: false },
    { id: 'V1-B02', type: 'UI', severity: 'High', description: '"Add to Cart" button is red (#e74c3c) instead of blue/green', howToFind: 'Look at the product cards - the Add to Cart button should be blue but appears in warning red', fixed: false },
    { id: 'V1-B03', type: 'UI', severity: 'Low', description: 'Price displays with extra space: "$ 29.99" instead of "$29.99"', howToFind: 'Look at product card prices - there is a space between $ and the number', fixed: false },
    { id: 'V1-B04', type: 'UI', severity: 'Critical', description: 'Product card titles are 8px (unreadable)', howToFind: 'Try to read the product names on the product cards - they are extremely small', fixed: false },
    { id: 'V1-B05', type: 'UI', severity: 'Medium', description: 'Cart badge is positioned far from the cart icon (top:-30px, right:-30px)', howToFind: 'Add items to cart and look at the header - the item count badge appears far from the cart icon', fixed: false },
    { id: 'V1-B06', type: 'UI', severity: 'Low', description: 'Search bar has typo in placeholder: "Serch products..."', howToFind: 'Click on the search bar and read the placeholder text', fixed: false },
    { id: 'V1-B07', type: 'UI', severity: 'High', description: 'Checkout form labels and inputs are misaligned (inputs float right)', howToFind: 'Go to checkout and observe the form layout - labels are on the left, inputs float to the right', fixed: false },
    { id: 'V1-B08', type: 'UI', severity: 'High', description: 'Navigation links overlap due to letter-spacing: -5px', howToFind: 'Look at the navigation links in the header - they overlap each other', fixed: false },
    { id: 'V1-B09', type: 'UI', severity: 'Medium', description: 'Footer text overflows its container (width: 200%)', howToFind: 'Scroll to the bottom of the page and observe the footer text', fixed: false },
    { id: 'V1-B10', type: 'UI', severity: 'High', description: '"View Details" / "Details" button is invisible (transparent text)', howToFind: 'Look at product cards - there should be a "Details" button but it is invisible', fixed: false },
  ],
  2: [
    { id: 'V2-B01', type: 'BE', severity: 'Critical', description: 'Add to Cart API returns HTTP 500 but UI shows success', howToFind: 'Open DevTools Network tab, add an item to cart, observe the /api/cart request returns 500', fixed: false },
    { id: 'V2-B02', type: 'BE', severity: 'High', description: 'Search returns ALL products regardless of search term', howToFind: 'Type any search term (e.g., "shoe") and observe all products still appear', fixed: false },
    { id: 'V2-B03', type: 'BE', severity: 'Critical', description: 'Checkout API returns HTTP 402 but UI shows "Order placed successfully!"', howToFind: 'Complete checkout process while monitoring Network tab - API returns 402 Payment Required', fixed: false },
    { id: 'V2-B04', type: 'BE', severity: 'High', description: 'Product ratings display as NaN stars', howToFind: 'Open a product detail page and look at the rating - it shows NaN instead of a number', fixed: false },
    { id: 'V2-B05', type: 'BE', severity: 'Critical', description: 'Cart total calculated as price × quantity² instead of price × quantity', howToFind: 'Add 3 of the same item to cart - the total will be price×9 instead of price×3', fixed: false },
    { id: 'V2-B06', type: 'BE', severity: 'High', description: 'Remove from cart deletes the first item instead of the selected item', howToFind: 'Add 2+ different products to cart, then click Remove on the second item - the first item gets removed', fixed: false },
    { id: 'V2-B07', type: 'BE', severity: 'Medium', description: 'Stock status always shows "In Stock" even for out-of-stock items', howToFind: 'All products show "In Stock" badge regardless of actual stock levels', fixed: false },
  ],
  3: [
    { id: 'V3-B01', type: 'BE', severity: 'High', description: 'Hidden coupon bug: DISCOUNT20 applies to (subtotal + tax) instead of just subtotal', howToFind: 'Step 1: Add exactly 3 of the SAME product (use quantity selector on detail page). Step 2: Add a DIFFERENT product. Step 3: Go to checkout. Step 4: Enter coupon "DISCOUNT20". Step 5: Compare the discount amount to 20% of subtotal - it will be larger because tax is included in the discount calculation.', fixed: false },
  ],
}

const severityColor = { Critical: '#dc2626', High: '#ea580c', Medium: '#ca8a04', Low: '#2563eb' }

const functionalRequirements = [
  {
    id: 'FR-01',
    title: 'Catalog visibility',
    details: 'The home page displays a product catalog with name, price, image, and quick actions for each product.',
  },
  {
    id: 'FR-02',
    title: 'Search and filtering',
    details: 'Users can search products by keyword and only matching products should be shown.',
  },
  {
    id: 'FR-03',
    title: 'Product detail navigation',
    details: 'Users can open a product details page from the catalog and review complete item information.',
  },
  {
    id: 'FR-04',
    title: 'Cart operations',
    details: 'Users can add items to cart, update quantity, remove a specific item, and see cart totals calculated correctly.',
  },
  {
    id: 'FR-05',
    title: 'Checkout completion',
    details: 'Users can submit checkout details and receive success only when the backend operation succeeds.',
  },
  {
    id: 'FR-06',
    title: 'Version behavior selection',
    details: 'The app supports Version 1, 2, and 3 modes to simulate defect profiles for testing practice.',
  },
]

const nonFunctionalRequirements = [
  {
    id: 'NFR-01',
    title: 'Responsive design',
    details: 'Core flows (catalog, cart, checkout) must remain usable on desktop and mobile viewport sizes.',
  },
  {
    id: 'NFR-02',
    title: 'Usability and readability',
    details: 'Text, labels, controls, and status messages must remain readable and visually consistent across pages.',
  },
  {
    id: 'NFR-03',
    title: 'Error transparency',
    details: 'Failures from API actions must be reflected in the UI and not shown as successful operations.',
  },
  {
    id: 'NFR-04',
    title: 'Performance baseline',
    details: 'Common user actions (search, add to cart, checkout submission) should respond without noticeable delay.',
  },
  {
    id: 'NFR-05',
    title: 'Maintainable testability',
    details: 'User workflows and state changes should be deterministic enough to support repeatable automated tests.',
  },
]

const userScenarios = [
  {
    id: 'US-01',
    actor: 'Shopper',
    scenario: 'Browse and discover products',
    expected: 'Catalog loads with complete product cards and visible actions.',
  },
  {
    id: 'US-02',
    actor: 'Shopper',
    scenario: 'Search for a specific product type',
    expected: 'Only products matching the entered search term are displayed.',
  },
  {
    id: 'US-03',
    actor: 'Shopper',
    scenario: 'Review product details before buying',
    expected: 'Detail page shows valid rating, stock status, and quantity controls.',
  },
  {
    id: 'US-04',
    actor: 'Shopper',
    scenario: 'Manage cart with multiple different items',
    expected: 'Quantity and total are accurate and remove action only deletes the selected item.',
  },
  {
    id: 'US-05',
    actor: 'Shopper',
    scenario: 'Complete checkout with valid inputs',
    expected: 'Order success appears only if checkout API returns success status.',
  },
  {
    id: 'US-06',
    actor: 'QA Engineer',
    scenario: 'Compare behavior against requirements by version',
    expected: 'Mismatches are identified as defects or validated as expected version-specific behavior.',
  },
]

function BugDocPage() {
  const [activeTab, setActiveTab] = useState(1)
  const [showBugs, setShowBugs] = useState(false)

  return (
    <div className="bug-page">
      <div className="bug-container">
        <div className="bug-header">
          <h1>🐛 Bug Documentation</h1>
          <p>Reference guide for all known bugs in each version. Use this to practice your QA skills.</p>
        </div>

        <section className="requirements-section" aria-labelledby="app-requirements">
          <h2 id="app-requirements">Application Documentation for Test Design</h2>
          <p>
            Use this baseline to compare actual behavior vs expected behavior before creating test cases.
            If the app does not meet these expectations, it should be documented as a bug unless it is a known version-specific behavior.
          </p>

          <div className="req-grid">
            <article className="req-card">
              <h3>Functional Requirements</h3>
              <ul>
                {functionalRequirements.map(item => (
                  <li key={item.id}>
                    <span className="req-id">{item.id}</span>
                    <strong>{item.title}</strong>
                    <p>{item.details}</p>
                  </li>
                ))}
              </ul>
            </article>

            <article className="req-card">
              <h3>Non-Functional Requirements</h3>
              <ul>
                {nonFunctionalRequirements.map(item => (
                  <li key={item.id}>
                    <span className="req-id">{item.id}</span>
                    <strong>{item.title}</strong>
                    <p>{item.details}</p>
                  </li>
                ))}
              </ul>
            </article>
          </div>

          <article className="scenario-card">
            <h3>User Scenarios (Starting Point for Test Cases)</h3>
            <div className="scenario-table-wrap">
              <table className="scenario-table">
                <thead>
                  <tr>
                    <th>Scenario ID</th>
                    <th>Actor</th>
                    <th>Scenario</th>
                    <th>Expected Outcome</th>
                  </tr>
                </thead>
                <tbody>
                  {userScenarios.map(item => (
                    <tr key={item.id}>
                      <td><code className="bug-id">{item.id}</code></td>
                      <td>{item.actor}</td>
                      <td>{item.scenario}</td>
                      <td>{item.expected}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </section>

        <section className="bug-reveal-section" aria-labelledby="known-bugs">
          <div className="bug-reveal-head">
            <h2 id="known-bugs">Known Bugs (Spoiler)</h2>
            <button
              type="button"
              className="bug-toggle-btn"
              onClick={() => setShowBugs(prev => !prev)}
            >
              {showBugs ? 'Hide Known Bugs' : 'Reveal Known Bugs'}
            </button>
          </div>

          {!showBugs && (
            <p className="bug-reveal-hint">
              Keep this collapsed while creating test cases from requirements and user scenarios.
              Reveal only after execution to compare expected vs discovered defects.
            </p>
          )}

          {showBugs && (
            <>
              <div className="bug-tabs">
                {[1, 2, 3].map(v => (
                  <button
                    key={v}
                    className={`bug-tab ${activeTab === v ? 'active' : ''} tab-v${v}`}
                    onClick={() => setActiveTab(v)}
                  >
                    Version {v}
                    <span className="bug-count">{bugs[v].length} bug{bugs[v].length !== 1 ? 's' : ''}</span>
                  </button>
                ))}
              </div>

              <div className="bug-info-box">
                {activeTab === 1 && <p>⚠️ <strong>Version 1</strong> has many UI/visual bugs but backend functionality works correctly.</p>}
                {activeTab === 2 && <p>🔧 <strong>Version 2</strong> has mostly fixed UI but contains significant backend logic bugs. Use Network DevTools to find some of them.</p>}
                {activeTab === 3 && <p>🎯 <strong>Version 3</strong> looks great and mostly works. There is ONE hidden multi-step bug. Can you find it?</p>}
              </div>

              <div className="bug-table-wrap">
                <table className="bug-table">
                  <thead>
                    <tr>
                      <th>Bug ID</th>
                      <th>Type</th>
                      <th>Severity</th>
                      <th>Description</th>
                      <th>How to Find</th>
                    </tr>
                  </thead>
                  <tbody>
                    {bugs[activeTab].map(bug => (
                      <tr key={bug.id}>
                        <td><code className="bug-id">{bug.id}</code></td>
                        <td>
                          <span className={`type-badge type-${bug.type.toLowerCase()}`}>{bug.type}</span>
                        </td>
                        <td>
                          <span className="severity-badge" style={{ color: severityColor[bug.severity], background: severityColor[bug.severity] + '18' }}>
                            {bug.severity}
                          </span>
                        </td>
                        <td className="desc-cell">{bug.description}</td>
                        <td className="find-cell">{bug.howToFind}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </section>
      </div>
    </div>
  )
}

export default BugDocPage
