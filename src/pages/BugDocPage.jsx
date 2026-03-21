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

function BugDocPage() {
  const [activeTab, setActiveTab] = useState(1)

  return (
    <div className="bug-page">
      <div className="bug-container">
        <div className="bug-header">
          <h1>🐛 Bug Documentation</h1>
          <p>Reference guide for all known bugs in each version. Use this to practice your QA skills.</p>
        </div>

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
      </div>
    </div>
  )
}

export default BugDocPage
