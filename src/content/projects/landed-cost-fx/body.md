## What This Submodule Owns

- **Bucketed Cost Matrix:** Organizes shipment expenses across six buckets—material, freight, customs, handling, finance, and other—with per-row flags separating capitalizable inventory costs from local operating expenses.
- **Payment-Derived Weighted FX:** Computes the shipment-wide material exchange rate and BDT-per-kilogram freight pool directly from settled accounts-payable payments rather than unweighted averages or header guesses.
- **Ordered Per-SKU Allocation:** Spreads each BDT pool onto product lines in sequence: goods and material surplus by line value, freight by gross weight (with quantity fallback), customs by CIF Taka value, finance by goods value, and handling by unit count.
- **Cost Lock & Automatic Restamping:** Syncs draft payable bills per bucket and currency while unlocked, issues them on cost lock, and restamps on-hand warehouse lots whenever new payments, credit notes, or vendor price drops are posted.
