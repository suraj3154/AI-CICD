# Amazon.in Playwright Test Plan

## Application Overview

Plan for validating the Amazon India storefront at https://www.amazon.in/ across its homepage, navigation, product search, search results, shopping cart, account entry, and responsive presentation. The site was inspected live; its observed header includes department search, delivery location, language selection, account/orders/cart links, a category menu, and department navigation. Search results expose result counts, filters, sorting, product cards, and add-to-cart actions. Scenarios should avoid completing purchases or requiring real customer credentials. Public catalog content and availability are dynamic; assert stable roles, page state, query, and navigation rather than fixed products, prices, or counts. Each scenario starts from a fresh browser context unless stated otherwise.

## Test Scenarios

### 1. Homepage and navigation

**Seed:** `tests/seed.spec.ts`

#### 1.1. Loads the Amazon India homepage with primary shopping controls

**File:** `tests/homepage.spec.ts`

**Steps:**
  1. Open https://www.amazon.in/ in a fresh browser context.
    - expect: The page loads at the Amazon India storefront and the title identifies Amazon.in.
  2. Inspect the primary header and navigation.
    - expect: The Amazon.in home link, delivery-location control, department selector, search field, language control, account entry, Returns & Orders link, and cart link are visible and usable.
  3. Inspect the main content and footer.
    - expect: Main content is available below the navigation, and the footer includes the Amazon India home link and a Back to top control.

#### 1.2. Opens, navigates, and closes the All categories menu

**File:** `tests/categories.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context and activate All categories.
    - expect: A categories dialog opens and exposes Browse all categories, Trending, Shop by Category, and category links.
  2. Open the Mobiles, Computers category within the dialog.
    - expect: The corresponding category submenu is shown, including Computers & Accessories and a Laptops link.
  3. Close the menu using its close control.
    - expect: The dialog is hidden and the homepage remains usable.

#### 1.3. Navigates to a department and a featured subcategory

**File:** `tests/category-navigation.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context and choose Electronics from the department navigation.
    - expect: The Electronics department page loads and its featured categories are visible.
  2. Open Accessories from the Electronics department.
    - expect: An Electronic Accessories category page loads with a matching page title and category content.
  3. Repeat from a fresh homepage using Mobiles, then open Mobile Accessories.
    - expect: The Mobile Accessories category page loads and displays its matching heading.

### 2. Search and product discovery

**Seed:** `tests/seed.spec.ts`

#### 2.1. Searches the catalog and displays matching results

**File:** `tests/search.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context, enter a common query such as wireless headphones in Search Amazon.in, and submit it.
    - expect: The URL contains the encoded search query, the title reflects the query, and a results heading or result count is shown.
  2. Inspect the search results area.
    - expect: Product result cards or an explicit no-results state are displayed; each available product card provides a navigable product link.

#### 2.2. Searches within a selected department

**File:** `tests/search.spec.ts`

**Steps:**
  1. From a fresh homepage, select Electronics in the search department selector, enter a common electronics query, and submit.
    - expect: The search is submitted successfully and results correspond to the entered query and selected department.

#### 2.3. Handles a query with no matching products

**File:** `tests/search.spec.ts`

**Steps:**
  1. From a fresh homepage, submit a deliberately unique query unlikely to match catalog products.
    - expect: The page remains usable, preserves the submitted query, and communicates a no-results state or an empty result set without an application error.

#### 2.4. Changes the sort order of search results

**File:** `tests/search-results.spec.ts`

**Steps:**
  1. Search for a common query with multiple products, such as wireless headphones.
    - expect: A result heading, product cards, and the Sort by control are visible.
  2. Choose a different supported sort option, such as Price: Low to High.
    - expect: The selection is accepted and the result ordering reflects the selected sort; the page remains on results for the same query.

#### 2.5. Opens a product from results and returns to the search

**File:** `tests/search-results.spec.ts`

**Steps:**
  1. Search for a common query and open an available product card from the results.
    - expect: A product detail page opens for the selected listing and presents product information and a return path to search results.
  2. Use browser navigation to return to the search results.
    - expect: The prior search results page is restored with the query retained.

### 3. Cart and account entry

**Seed:** `tests/seed.spec.ts`

#### 3.1. Shows an empty cart for a fresh session

**File:** `tests/cart.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context and note the cart item count.
    - expect: The cart link indicates zero items in the fresh session.
  2. Open the cart.
    - expect: The cart page loads and communicates that the cart is empty.

#### 3.2. Adds and removes a catalog item without checkout

**File:** `tests/cart.spec.ts`

**Steps:**
  1. In an isolated fresh session, search for a commonly available product and add one available listing to the cart; do not proceed to checkout.
    - expect: The item is added or the site clearly requests authentication; no purchase is submitted.
  2. If the item was added, open the cart and remove that item.
    - expect: The cart reflects the removal and returns to an empty state; no order is placed.

#### 3.3. Opens the account sign-in entry point without submitting credentials

**File:** `tests/account-entry.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context and choose Hello, sign in / Account & Lists.
    - expect: The sign-in page opens and exposes an email or mobile-number entry control.
  2. Do not enter or submit personal credentials; return to the homepage.
    - expect: The storefront is reachable again and no account state was changed.

### 4. Responsive and usability checks

**Seed:** `tests/seed.spec.ts`

#### 4.1. Keeps core shopping controls usable at a mobile viewport

**File:** `tests/responsive.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context at a mobile-sized viewport.
    - expect: The page has no unintended horizontal overflow and the search, category navigation, account, and cart controls remain reachable.
  2. Search for a common catalog query at the same viewport.
    - expect: The search can be submitted and result content remains readable and operable without overlapping essential controls.

#### 4.2. Supports keyboard access to search and primary navigation

**File:** `tests/keyboard-accessibility.spec.ts`

**Steps:**
  1. Open the homepage in a fresh browser context and navigate with the keyboard from the page start.
    - expect: Visible focus is discernible and keyboard navigation can reach the search field and primary navigation controls.
  2. Submit a search using keyboard input only.
    - expect: Search results load and the query is reflected in the results page.
