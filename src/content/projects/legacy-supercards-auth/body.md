## What This Module Owns

- **Sign-In & Tokenized Auth:** Standard login, tokenized login, and subscription-gated authentication.
- **Password Recovery & Verification:** Password recovery, reset, and verification code confirmation flows.

```mermaid
flowchart LR
    USR["<b>User Sign-In / Recovery</b><br/>Login or password reset request"] -->|"API call"| API["<b>Auth Backend</b><br/>Session &amp; recovery verification"]
    API -->|"Bootstrap"| TAG["<b>Workspace Init</b><br/>Active &amp; archived tag state"]
```
