## What This Submodule Owns

- **System & Custom Courier Providers:** Separates locked, read-only system courier defaults from tenant-created custom couriers, with active/inactive flags, provider codes, and notes for online COD fulfillment.
- **Read-Only Thrift Financial Ledger:** Presents an immutable, server-paginated ledger of thrift accounting entries filterable by date range and entry type, showing source badges, signed amounts, and transaction notes.
- **Kernel Isolation:** Keeps thrift courier configuration and thrift accounting movements separate from the wholesale dropship and universal cashbook desks.
