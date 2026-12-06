## What This Submodule Owns

- **Synced UK Parcel Receiving:** Turns courier tracking IDs from supplier purchase batches into receivable UK origin parcels (filterable by `Pending`, `Received`, or `All`, and searchable by tracking number or product), accessible to both internal staff and the assigned supplier portal.
- **Batch-Level Good-Condition Counts:** Receiving a parcel records exact good-condition quantities per purchase batch so only verified units advance to BD cargo shipment packing.
- **Discrepancy & Return Tracking:** Logs five issue types—**missing**, **damaged**, **wrong item**, **parcel lost**, and **store cancelled post-checkout**—alongside return tracking numbers when items are sent back to a UK store (for example, returning a wrong-shade lipstick to Boots).
- **Liability-Driven Resolution & AP Credit Notes:** Internal operators resolve open claims as **replaced**, **refunded**, or **written off** and assign liability to the **store**, **UK supplier**, or **company**, automatically guiding draft Store AP bill updates or issuing AP vendor credit notes on posted bills.

```mermaid
flowchart TD
    TRK["<b>Synced UK Parcel</b><br/>Pending arrival from batch tracking ID"] --> CHK{"<b>Parcel Inspection</b><br/>Count good units per batch"}
    CHK -->|"All good"| RCV["<b>Marked Received</b><br/>Good qty ready for BD shipment"]
    CHK -->|"Short, damaged, wrong"| CMP["<b>Open UK Complaint</b><br/>Issue type &amp; return tracking"]
    CMP -->|"Operator resolves"| RES["<b>Resolution &amp; Liability</b><br/>Replaced, refunded, or written off"]
    RES -->|"Store or supplier liable"| AP["<b>Store AP Impact</b><br/>Update draft bill or issue credit note"]
```
