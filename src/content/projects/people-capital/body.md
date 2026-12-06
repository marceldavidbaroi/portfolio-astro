```mermaid
flowchart TD
    TM["<b>Tenant Members</b><br/>Internal staff &amp; RBAC"] --> RBAC["<b>Membership &amp; RBAC</b><br/>Workspace login &amp; grants"] --> APP["<b>App Workspace</b><br/>Staff operations &amp; ledger"]

    CU["<b>Customers</b><br/>B2B wholesale &amp; shop"] --> CB["<b>Money Profile + Cashbook</b><br/>Auto-provisioned wallet"]
    CR["<b>Curia / Couriers</b><br/>Last-mile COD carriers"] --> CB
    IN["<b>Investor Partners</b><br/>Shipment capital backers"] --> CB
    CB --> PRT["<b>Shop, COD &amp; Investor Portals</b><br/>Scoped balances &amp; profit share"]

    VN["<b>Vendors &amp; Cargo</b><br/>Suppliers &amp; freight"] --> BO["<b>Bills-Only Money Profile</b><br/>AP bills, no wallet"] --> AP["<b>Inbound AP &amp; Freight Bills</b><br/>Paid from company cashbook"]

    EC["<b>End Customers</b><br/>Retail &amp; dropship recipients"] --> DO["<b>Delivery-Only Profile</b><br/>Phone &amp; address only"] --> LBL["<b>Parcel Labels</b><br/>Courier dispatch details"]
```
