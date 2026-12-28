# BrewSync

Basic UI mockup and clickable prototype for **BrewSync**, a cafe POS system with separate screens for Cashier, Kitchen, Admin, and Reports.

The design file is uploaded here as `BrewSync — Simple Mock UI.fig`.

Figma link: https://www.figma.com/design/Pkie2E4yM0yWgp7nYSOQ0n

## Screens in the Figma File

Everything is on `Page 1`:

- **0. Design System & Components** (400 x 897) — color swatches, buttons, status badges, input/dropdown samples, and a sample stat card.
- **1. Cashier POS** (1440 x 900) — top navigation bar, search, table session selector, category rail, menu grid with product photos, order cart, coupon input, subtotal/GST/total, and payment options (UPI, Card, Cash).
- **2. Kitchen Display System** (1440 x 900) — sidebar (`Display System`, `Completed`, `Menu Items`, `Settings`, `Sign Out`), status strip, and 3 columns (`To Cook`, `Preparing`, `Completed`) with order cards, notes, and timers.
- **3. Admin Dashboard** (1440 x 900) — sidebar (`Dashboard / Inventory`, `Coupons`, `Staff Approval`, `Customers`, `Reports`, `Table Management`, `Settings`), 5 stat cards, Add Product form, and Manage Products table with thumbnails, prices, stock, and status badges.
- **4. Reports & Analytics** (1440 x 960) — filter controls, date ranges, 6 stat cards, Revenue Trend and Orders Distribution bar charts, Payment Method Split bars, and top products / top customers lists.

## Prototype Flow

Open the file in Figma and click **Play (Present)** in the top right. It starts on the **Admin Dashboard**.

- The top tabs (`Cashier POS`, `Kitchen`, `Admin`, `Reports`) switch between the four main screens.
- In the Admin sidebar, `Dashboard / Inventory` and `Reports` are linked.
- In Cashier POS, clicking `Send to Kitchen & Pay ₹546` jumps to the Kitchen screen.

## Colors Used

The mockup uses a warm dark cafe theme (no pure white backgrounds):

- Background: `#1C1B19`
- Sidebar: `#242220`
- Header: `#292724`
- Cards / Tables: `#302E2A`
- Secondary surfaces: `#35322D`
- Inputs: `#38352F`
- Borders: `#49443C`
- Main text: `#F2F0EC`
- Numbers / Prices: `#F5E6D0`
- Secondary text: `#C2BDB5`
- Accent gold: `#D5A36A`
- Success / In Stock / Completed: `#78AE98`
- Warning / Low Stock / Preparing: `#D7A354`
- Error / Out of Stock / To Cook: `#D47E72`

## How to Open

- **Online:** Open the Figma link above and hit Play to click through the prototype.
- **Local `.fig` file:** Download `BrewSync — Simple Mock UI.fig`, open Figma, and import it using **Import file**.
