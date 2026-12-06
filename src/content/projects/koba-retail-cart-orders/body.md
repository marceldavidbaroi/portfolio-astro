## What This Submodule Owns

- **Scoped Cart Management:** Maintains persistent carts per tenant and customer group across both internal staff and shop portal sessions, supporting quantity updates, custom price overrides, and item removal.
- **Checkout Charge & Commission Calculation:** Calculates GBP subtotal, item commission, extra profit splits between user and company, district-based delivery adjustments (with free-delivery toggle), COD percentage fees, and flat packing/invoice charges before submission.
- **Atomic Order Placement:** Converts the active cart into an order and line items inside a single database RPC transaction, capturing shipping recipient, phone, district, thana, address, and net order commission.
- **Order Lifecycle & Line Fulfillment:** Lists paginated orders by status (`pending`, `confirmed`, `processing`, `shipped`, `delivered`, `cancelled`) and supports updating order status as well as line-level `confirmed_quantity` and `delivered_quantity`.

## Cart Checkout & Order Lifecycle

```mermaid
flowchart TD
  Cart["<b>Scoped Koba Cart</b><br/>Tenant + customer group items & custom prices"]
  Charges["<b>Checkout Charge Engine</b><br/>Delivery rate, COD %, packing, invoice & profit split"]
  Place["<b>Atomic Order RPC</b><br/>Creates order + line snapshots & clears cart"]
  Status["<b>6-Stage Order Status</b><br/>Pending → Confirmed → Processing → Shipped → Delivered"]
  Fulfill["<b>Line-Level Fulfillment</b><br/>Adjust confirmed & delivered quantities"]

  Cart --> Charges
  Charges --> Place
  Place --> Status
  Status --> Fulfill
```
