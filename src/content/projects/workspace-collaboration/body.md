```mermaid
flowchart TD
    AUTH["<b>Auth &amp; Scopes</b><br/>5 scoped login doors &amp; guards"] -->|"Resolved session &amp; grants"| NAV["<b>Dashboard &amp; Navigation</b><br/>Today's Plan &amp; hub links"]
    NAV -->|"Deep links &amp; entity views"| CMT["<b>Comments</b><br/>Polymorphic record notes"]
    NAV -->|"Domain events &amp; alerts"| NTF["<b>Notifications</b><br/>Inbox, unread badge &amp; push"]
    NTF -->|"Link path back to record"| NAV
    NAV -->|"Help &amp; onboarding"| DOC["<b>Docs &amp; Operating Manual</b><br/>Public help &amp; SOP guides"]
```
