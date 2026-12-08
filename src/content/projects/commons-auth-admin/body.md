Invite-only authentication and access-control layer inside **The Commons**, protecting private member workspaces and the admin console.

## Scope & Core Capabilities

- **Dual-Door Google OAuth:** Separate member (`/login`) and admin (`/admin/login`) sign-in flows with account selection (`select_account`) routing through a unified callback verifier.
- **Role & Whitelist Gatekeeper:** Callback verification checks profile role (`admin` vs. `member`) and queries the active `allowed_members` whitelist—automatically signing out unauthorized or non-whitelisted users.
- **Isolated Admin Console:** Dedicated admin layout shell stripped of member app navigation, where admins list and approve whitelisted member emails with audit attribution (`added_by`) and notes.

## Callback Clearance Flow

```mermaid
flowchart LR
  OAuth["<b>Google OAuth Callback</b><br/>Verify active user session"] --> Target{"<b>Target Route?</b>"}
  Target -->|/admin| CheckAdmin["<b>Admin Role Check</b><br/>Require admin profile role"]
  Target -->|Member App| CheckMember["<b>Admin or Whitelist</b><br/>Require active allowed email"]
  CheckAdmin -->|Fail| SignOut["<b>Immediate Sign-Out</b><br/>Redirect with error state"]
  CheckMember -->|Fail| SignOut
```
