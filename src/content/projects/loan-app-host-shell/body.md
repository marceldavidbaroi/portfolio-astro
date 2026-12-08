## Host Shell & Auth Flow

The **Mobile Host Shell & Auth Integration** layer boots the shared API client, state stores, and Android safe-area rules, then coordinates login, branch selection, and navigation across all LoanCollect modules.

```mermaid
flowchart LR
  B["<b>App Startup</b><br/>Shared API client, stores &amp; Android safe-area"] --> G{"<b>Token &amp; Route Guard</b><br/>Valid token present?"}
  G -->|"No"| L["<b>Login Screen</b><br/>Clear stale state &amp; authenticate"]
  L -->|"Login success"| S["<b>Tenant &amp; Branch Context</b><br/>Confirm organization &amp; branch"]
  G -->|"Yes"| S
  S -->|"Go"| M["<b>Lending Shell</b><br/>Collections List · Entry · Account Menu"]
  M -->|"401 or Logout"| L
```

## Core Capabilities

- **Token-Validated Route Guards:** Checks both authentication status and token presence on every navigation, keeping password-recovery routes accessible while redirecting unauthenticated traffic to login.
- **Unified API & 401 Handling:** Configures one tenant-aware API client at startup for all modular packages, automatically signing out and returning to login if the backend returns an unauthorized response.
- **Context-Aware Mobile Header:** Displays the active page title, conditional back navigation (hidden on the main collections list and initial post-login setup), and an account popover showing the user's avatar, name, email, active tenant, active branch, settings shortcut, and sign-out action.
- **Production Bundle & Android Safe-Area Reliability:** Deduplicates the state-management runtime across all linked packages into a single vendor chunk and configures Capacitor Android status-bar non-overlay and safe-area padding.
