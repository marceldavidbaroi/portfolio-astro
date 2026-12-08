## System Architecture & Domain Scope

**PennyPerfect Mobile** is a cross-platform Flutter accounting client built on top of an initial starter template for **Proficient Information Systems**. It connects to the multi-tenant Supercards REST API and organizes seven finance domains behind a persistent company-switcher shell and reactive state controllers.

```mermaid
flowchart LR
  AU["<b>Auth &amp; Tenant Shell</b><br/>Login · Register · Company switcher"] --> TX["<b>Transactions &amp; Ledger</b><br/>Statements · General ledger · Previews"]
  AU --> FN["<b>Finance Hub</b><br/>Charts · Statements · Reports · Tax"]
  FN --> CA["<b>Chart of Accounts</b><br/>Infinite scroll · Branch accounts"]
  FN --> FS["<b>Financial Statements</b><br/>Balance Sheet · Income Statement"]
  FN --> RP["<b>Reports &amp; PDF Vouchers</b><br/>Daily/monthly · Client PDF export"]
  AU --> ST["<b>Tax &amp; Org Settings</b><br/>Tax codes · Branches · Agents · Profile"]
```

## Core Engineering Innovations

- **Centralized Multi-Tenant API Client:** Wrapped all accounting, reporting, tax, and settings calls in a shared HTTP client that dynamically injects the active bearer token and tenant ID header, normalizes query parameters, and routes non-success responses through a global warning dialog.
- **Client-Side PDF Report & Voucher Pipeline:** Implemented native PDF generation and print previewing for financial reports and debit/credit vouchers, enabling accountants to export formatted documents directly from mobile and desktop targets.
- **Paginated Ledgers & Role-Aware Error Handling:** Added infinite scrolling for large charts of accounts, consistent currency/amount formatting across financial views, and clean empty-state fallbacks when role permissions restrict specific ledger endpoints.

## Delivery Timeline (Jan 2026 — Mar 2026)

Across **29 total commits** (**27 by me** after the 2-commit starter kit initialization):

- **Jan 29, 2026 (Starter Kit Bootstrap):** Repository initialized by a teammate with the baseline Flutter project scaffold, theme, and login screen.
- **Jan 30 – Feb 5, 2026 (Core Accounting & PDF Reports):** Built the multi-tenant API client, PennyPerfect navigation hub, Chart of Accounts with infinite scrolling, Transactions and transaction previews, Balance Sheet with fiscal-year support, Income Statement, General Settings (branches, cooperatives, agents, off-days), and PDF report/voucher generation.
- **Mar 4 – Mar 6, 2026 (Tax Management, Branding & Auth Polish):** Added Sales Tax Codes management, updated app branding and background theming, refactored financial filter dialogs, and expanded user onboarding with Registration, Email Verification, and Profile pages.
