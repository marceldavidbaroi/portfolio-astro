# Supercards — Package Architecture & Contribution Analysis

**Source Repository:** `/Users/david/Desktop/Projects/supercards`  
**Git Authors Analyzed:** `marceldavidbaroi` (`david@itconquest.com`), `David Baroi`  
**Root Repository Commits:** `590` commits by `marceldavidbaroi` (June–November 2026)

---

## 1. How the Package Architecture Works (What Went Where)

Supercards is not a conventional single-repository application. It is a **hybrid monorepo-of-submodules** where a host shell orchestrates **120 independent frontend packages** and **60 independent backend packages**, each living in its own GitLab repository and published independently:

| Layer | Location | Package Format | Role |
| :--- | :--- | :--- | :--- |
| **Host Shell & Tooling** | Root repo (`frontend/`, `backend/`, `my-cli/`, `.modules`) | Quasar/Vue SPA + Laravel API + CLI | App shell, generated menus/routes, `.env` wiring, cross-package feature tests, Capacitor Android, and workspace/registry orchestration |
| **Frontend Packages** | `frontend/packages/*` (120 repos) | `@itc/*` (GitLab NPM registry) | Standalone Vue 3 / Quasar libraries consumed by the host and by each other |
| **Backend Packages** | `backend/packages/itc/*` (60 repos) | `itc/*` (Composer packages) | Standalone Laravel service-provider packages (migrations, routes, controllers, MongoDB/MySQL models, RBAC) |

### Dual-Mode Wiring: Workspace vs. Registry (`.modules`)
Every package in `.modules` runs in one of two modes, managed via `./my package:checkout` and `./my package:publish`:
- **`workspace` mode (active development):** Cloned locally under `frontend/packages/<name>` and linked via `"workspace:*"` in `pnpm-workspace.yaml` (or Composer path repository on the backend).
- **`registry` mode (stable consumption):** Pinned to a published semver version in `frontend/package.json` from the GitLab NPM registry (`@itc/<name>: ^x.y.z`), keeping day-to-day builds fast.

### Curated HMR & Quasar Deep-Import Shims
Watching 120 nested packages simultaneously triggers macOS `EMFILE` file-watcher limits. To solve this, `frontend/scripts/workspace-dev-packages.mjs` and `quasar.config.ts` separate packages into:
- `WORKSPACE_SOURCE_PACKAGES` — opt-in Vite source aliases (`@itc/<name>` → `packages/<name>/src`) for live HMR without rebuilding `dist/`.
- `WORKSPACE_BUILD_PACKAGES` — watch-ignored packages consumed via prebuilt `dist/`.
- **Quasar Dev Shims:** Because prebuilt package `dist/` files import Quasar via deep paths (`quasar/src/plugins/dialog/Dialog.js`) while `pnpm dev` loads `quasar/dist/quasar.client.js`, `quasar.config.ts` aliases `quasar/src/*` in dev to shims so `Dialog.create`, `Notify.create`, and `useQuasar()` share a single Quasar runtime instance.

---

## 2. How Contributions Happened Across Layers

Rather than working inside a single folder, contributions by `marceldavidbaroi` / `David Baroi` spanned **four architectural layers** plus cross-package releases:

### A. End-to-End Flagship Product Ownership (Service Desk)
Architected and delivered the **Service Desk** suite across four separate repositories simultaneously:
1. **Frontend App (`@itc/service-desk`):** Creator & primary author (`233/258` commits) — stream configuration wizard, ticket inbox, configuration shell, inline ticket ref/title UX, and Help guidance.
2. **Embeddable Widget (`@itc/service-desk-widget`):** Creator & primary author (`54/64` commits) — cross-environment support ticket filing, host diagnostics snapshot, lifebuoy trigger, and external host integration guides.
3. **Backend BFF & API (`itc/service-desk`):** Primary author (`122/137` commits) — cross-env support ticket destination routing, inbox filters, saved prefs, and attachment upload paths.
4. **Host Integration & Tests (Root Repo):** Laravel feature tests (`CrossEnvSupportDestinationTest.php`, `SupportTicketListFilterTest.php`), environment configuration, and host menu/route generation.

### B. Shared UI System & Cross-Package Building Blocks
Built foundational packages shared across Supercards apps and coordinated synchronized multi-repo releases:
- **Design System (`@itc/ui-kit`):** Creator (`6/24` commits) — introduced shared tab chrome (`ItcFolderTabs`, `ItcNavTabs`) and rolled it out across `service-desk`, `service-desk-widget`, and the host shell.
- **Form, Card & Tag Infrastructure:** Top contributor on `@itc/web-form` (`10/17`), `@itc/ticket-list` (`10/19`), `@itc/custom-fields` (`10/18`), `@itc/tag-chooser-popup` (creator, `24/69`), `@itc/core-cards` (`64/178`), `@itc/task-list` (`30/59`), `@itc/email-templete` (`13/24`), and creator of `@itc/core-card-details` (`40/172`) and `@itc/component-pkg-preview` (`5/40`).
- **Cross-Package UI Unification:** Coordinated changes such as unifying modal footer chip buttons across `@itc/dialogue` (`13/57`), `@itc/service-desk`, and `@itc/tag-chooser-*`, then published and pinned versions in the host repo.

### C. Accounting Suite (`PennyPerfect`)
Drove core financial UI modules, led by `@itc/pennyperfect-transactions` (`61/117` commits — top contributor: net/gross tax pricing modes, general ledger/statement error recovery, tenant-change refetching), alongside `@itc/pennyperfect-reports` (`13/44`), `@itc/pennyperfect-settings` (`13/68`), `@itc/pennyperfect-incomestatement` (`11/35`), `@itc/pennyperfect-chartofaccounts` (`6/45`), and `@itc/pennyperfect-balancesheet` (`4/39`).

### D. Platform Tooling, Packaging & Mobile (Root Repo — `590` Commits)
- **Workspace & Packaging Engineering:** Maintained `frontend/scripts/workspace-dev-packages.mjs` (`WORKSPACE_NEST_DIST_PACKAGES` overrides), `quasar.config.ts`, `pnpm-workspace.yaml`, `.modules` pins, and package publishing.
- **Capacitor Android (`frontend/src-capacitor`):** Configured Android builds to test against a local backend and fixed dynamic navigation issues.
- **Backend RBAC & Core:** `11/53` commits in `itc/core-auth-permissions` (excluding blocked tenant members from user pickers, RBAC fixes, team profile images) and `14/135` in `itc/core-cards`.

### E. Legacy-to-Package Migration Context
Several modules originally built in Legacy Supercards (`boilerplate-quasar-v2`) — including backend `notes` (`0/21`), `office-bounty` (`0/26`), `core-attachments` (`1/31`), `card-comments` (`2/19`), and frontend `pennyperfect-general-ledger` (`0/25`), `tag-assignment` (`0/23`) — were extracted into standalone package repositories by other teammates, which is why their extracted git histories show few or zero commits under `marceldavidbaroi`.

---

## 3. My Involvement (Frontend)

### Built / Created or Primary Author
- `action-button-group` *(3/13 commits)*
- `attachment-previewer` *(4/40 commits)*
- `auth-signup` *(4/36 commits)*
- `card-comments` *(9/49 commits)*
- `card-editor` *(4/16 commits)*
- `card-preview` *(5/14 commits)*
- `cards-tree-view` *(28/61 commits)*
- `carousel` *(1/56 commits)*
- `chip-dropdown` *(3/33 commits)*
- `component-pkg-preview` *(creator, 5/40 commits)*
- `contact-card` *(3/12 commits)*
- `core-card-details` *(creator, 40/172 commits)*
- `custom-fields` *(10/18 commits — top contributor)*
- `email-templete` *(13/24 commits — top contributor)*
- `file-uploader` *(2/28 commits)*
- `loadmore` *(5/37 commits)*
- `meetnsync-workshop` *(creator, 3/28 commits)*
- `office-bounty` *(13/55 commits)*
- `pennyperfect-balancesheet` *(4/39 commits)*
- `pennyperfect-chartofaccounts` *(6/45 commits)*
- `pennyperfect-dashboard` *(legacy-built; not present as standalone package on disk)*
- `pennyperfect-general-ledger` *(legacy-built; 0/25 commits in extracted repo)*
- `pennyperfect-generalledger` *(legacy-built; no `.git` repo on disk)*
- `pennyperfect-incomestatement` *(11/35 commits)*
- `pennyperfect-reports` *(13/44 commits)*
- `pennyperfect-settings` *(13/68 commits)*
- `pennyperfect-transactions` *(61/117 commits — top contributor)*
- `service-desk` *(creator, 233/258 commits — primary author)*
- `service-desk-widget` *(creator, 54/64 commits — primary author)*
- `table-view` *(13/51 commits)*
- `tag-assignment` *(legacy-built; 0/23 commits in extracted repo)*
- `tag-chip` *(5/22 commits)*
- `tag-chooser-menu` *(6/15 commits)*
- `tag-chooser-popup` *(creator, 24/69 commits — top contributor)*
- `tag-chooser-rich-dropdown` *(5/13 commits)*
- `task-list` *(30/59 commits — top contributor)*
- `ticket-list` *(10/19 commits — top contributor)*
- `ui-kit` *(creator, 6/24 commits)*
- `user-chip` *(3/15 commits)*
- `user-selection` *(9/61 commits)*
- `view-manager` *(11/38 commits)*
- `web-form` *(10/17 commits — top contributor)*

### Contributed
- `auth` *(8/97 commits)*
- `bottom-taskbar` *(1/37 commits)*
- `content-loader` *(2/20 commits)*
- `core-cards` *(64/178 commits — top contributor)*
- `coreservices` *(1/25 commits)*
- `create-card-dialog` *(3/32 commits)*
- `dialogue` *(13/57 commits)*
- `dynamic-form` *(2/16 commits)*
- `ecommerce` *(1/188 commits)*
- `ecommerce-marketplace-admin` *(1/27 commits)*
- `ecommerce-product-details` *(1/65 commits)*
- `editor` *(8/39 commits)*
- `global-search` *(4/24 commits)*
- `hover-card` *(1/20 commits)*
- `meetnsync` *(1/443 commits)*
- `meetnsync-bookings` *(1/144 commits)*
- `meetnsync-dashboard` *(2/78 commits)*
- `meetnsync-standup` *(1/29 commits)*
- `menu-system` *(6/63 commits)*
- `notes` *(2/71 commits)*
- `pennyperfect` *(1/81 commits)*
- `profile-integration` *(2/45 commits)*
- `profile-settings` *(9/158 commits)*
- `release-planning` *(1/42 commits)*
- `section-header` *(3/21 commits)*
- `settings` *(11/79 commits)*
- `sites-docstash` *(1/77 commits)*
- `spreadheader` *(2/35 commits)*
- `tag-management` *(8/70 commits)*
- `time-entries` *(3/111 commits)*
- `tooltip` *(2/22 commits)*
- `webhook` *(2/24 commits)*
- `work` *(2/32 commits)*

---

## 4. My Involvement (Backend)

### Built / Primary Author
- `card-comments` *(legacy-built; 2/19 commits in extracted repo)*
- `core-attachments` *(legacy-built; 1/31 commits in extracted repo)*
- `notes` *(legacy-built; 0/21 commits in extracted repo)*
- `office-bounty` *(legacy-built; 0/26 commits in extracted repo)*
- `service-desk` *(122/137 commits — primary author)*

### Contributed
- `card-duplicate` *(2/20 commits — star-task fix)*
- `core-auth-accounts` *(2/39 commits — `tenant_preference` column/model, exclude blocked tenant members)*
- `core-auth-api` *(2/52 commits — service-desk mail brand for OTP emails, exclude blocked tenant members; plus legacy signup/logout/otp)*
- `core-auth-permissions` *(11/53 commits — service desk RBAC, team profile image, exclude blocked tenant members)*
- `core-cards` *(14/135 commits — tag-filter tree list with subtree hydrate, UI/API fixes)*
- `core-usarable` *(2/17 commits — conditional `watcher_ids` via `is_watcher` flag)*
- `itc-laravel-event-broker` *(2/19 commits — star-task fix)*
- `tag-management` *(2/83 commits — tag sort-by fix)*
- `view-manager` *(1/16 commits — service desk views, SLA, mailbox sync)*

### Root Backend App & Test Suites (`backend/`)
- `backend/tests/Feature/` & `backend/tests/Unit/` *(35 test files authored/updated: 22 Service Desk & IMAP/SLA/Widget/Cross-Env suites, 4 CoreCards suites, 5 Tenant/Member/User RBAC suites, `TagCategoryApiTest`, `ViewManagerApiTest`)*
- `backend/config/` & `backend/app/` *(`attachments.php` Comment media config, `cors.php`, `filesystems.php`, `LogApiRequests` middleware, `TestMailLogCmd`)*

---

## 5. Complete Module Inventory

### All Frontend Modules (`frontend/packages/*`)
- `access-tokens`
- `action-button-group` *(built)*
- `appchart`
- `attachment-previewer` *(built)*
- `auth` *(contributed)*
- `auth-logout`
- `auth-signup` *(built)*
- `bottom-taskbar` *(contributed)*
- `breadcrumb`
- `calendar`
- `card-comments` *(built)*
- `card-duplicate`
- `card-editor` *(built)*
- `card-preview` *(built)*
- `cards-tree-view` *(built)*
- `carousel` *(built)*
- `chat`
- `chip-dropdown` *(built)*
- `cms`
- `commontimecounter`
- `company-branding`
- `component-pkg-preview` *(built)*
- `connected-files`
- `contact-card` *(built)*
- `contacts`
- `content-loader` *(contributed)*
- `core-card-details` *(built)*
- `core-cards` *(contributed)*
- `core-global-components`
- `coreservices` *(contributed)*
- `create-card-dialog` *(contributed)*
- `custom-domain`
- `custom-fields` *(built)*
- `dashboard`
- `dialogue` *(contributed)*
- `docstash-preview`
- `draggablepopup`
- `dynamic-form` *(contributed)*
- `ecommerce` *(contributed)*
- `ecommerce-live-auction`
- `ecommerce-marketplace-admin` *(contributed)*
- `ecommerce-product-details` *(contributed)*
- `ecommerce-product-preview`
- `ecommerce-promotion`
- `ecommerce-shipping`
- `ecommerce-store-preview`
- `editor` *(contributed)*
- `email-templete` *(built)*
- `error-not-found`
- `file-management`
- `file-uploader` *(built)*
- `global-search` *(contributed)*
- `hover-card` *(contributed)*
- `inbox`
- `inventory`
- `list-item`
- `loading-component`
- `loadmore` *(built)*
- `meetnsync` *(contributed)*
- `meetnsync-bookings` *(contributed)*
- `meetnsync-dashboard` *(contributed)*
- `meetnsync-standup` *(contributed)*
- `meetnsync-workshop` *(built)*
- `menu-checkbox`
- `menu-system` *(contributed)*
- `myoffice`
- `notes` *(contributed)*
- `office-bounty` *(built)*
- `pennyperfect` *(contributed)*
- `pennyperfect-balancesheet` *(built)*
- `pennyperfect-chartofaccounts` *(built)*
- `pennyperfect-dashboard` *(built)*
- `pennyperfect-general-ledger` *(built)*
- `pennyperfect-generalledger` *(built)*
- `pennyperfect-incomestatement` *(built)*
- `pennyperfect-payroll`
- `pennyperfect-payroll-ca-on`
- `pennyperfect-reports` *(built)*
- `pennyperfect-settings` *(built)*
- `pennyperfect-transactions` *(built)*
- `pkg-gl-card`
- `profile-integration` *(contributed)*
- `profile-settings` *(contributed)*
- `rating-review`
- `release-planning` *(contributed)*
- `rocket-chat`
- `scholaris`
- `scholaris-billing`
- `scholaris-portal`
- `section-header` *(contributed)*
- `select`
- `service-desk` *(built)*
- `service-desk-widget` *(built)*
- `services`
- `settings` *(contributed)*
- `sites`
- `sites-docstash` *(contributed)*
- `spreadheader` *(contributed)*
- `table-view` *(built)*
- `tag-assignment` *(built)*
- `tag-chip` *(built)*
- `tag-chooser-menu` *(built)*
- `tag-chooser-popup` *(built)*
- `tag-chooser-rich-dropdown` *(built)*
- `tag-data`
- `tag-management` *(contributed)*
- `task-list` *(built)*
- `tenant-management`
- `ticket-list` *(built)*
- `time-entries` *(contributed)*
- `tools`
- `tooltip` *(contributed)*
- `ui-kit` *(built)*
- `uniquesluginput`
- `user-chip` *(built)*
- `user-selection` *(built)*
- `view-manager` *(built)*
- `weather-forecast`
- `web-form` *(built)*
- `webhook` *(contributed)*
- `work` *(contributed)*

### All Backend Modules (`backend/packages/itc/*`)
- `card-comments` *(built)*
- `card-duplicate` *(contributed)*
- `chat`
- `cms`
- `connected-files`
- `contact`
- `core-attachments` *(built)*
- `core-auth-accounts` *(contributed)*
- `core-auth-api` *(contributed: signup, logout, otp)*
- `core-auth-permissions` *(contributed)*
- `core-cards` *(contributed)*
- `core-usarable` *(contributed)*
- `custom-domain`
- `dashboard`
- `docstash`
- `ecommerce`
- `ecommerce-cart`
- `ecommerce-live-auction`
- `ecommerce-orders`
- `ecommerce-product-preview`
- `ecommerce-promotion`
- `ecommerce-shipping`
- `ecommerce-store-preview`
- `ecommerce-storefront`
- `ecommerce-storefront-cms`
- `ecommerce-storefront-web`
- `file-management`
- `inbox`
- `inventory`
- `itc-laravel-event-broker` *(contributed)*
- `job-hunt`
- `marketing`
- `meetnsync-bookings`
- `meetnsync-invitations`
- `meetnsync-preview`
- `myoffice`
- `notes` *(built)*
- `oauth-server`
- `office-bounty` *(built)*
- `outbound-mail`
- `pennyperfect`
- `pennyperfect-payroll`
- `pennyperfect-payroll-ca`
- `pennyperfect-payroll-ca-on`
- `professional-directory`
- `profile-integrations`
- `profile-settings`
- `quickbooks-web-connector`
- `rating-review`
- `rocket-chat`
- `scholaris`
- `service-desk` *(built)*
- `service-desk-agent`
- `services`
- `sites`
- `tag-assignment`
- `tag-management` *(contributed)*
- `tenant-oauth-credentials`
- `time-entries`
- `tools`
- `view-manager` *(contributed)*
- `weather-forecast`
- `webhook`
