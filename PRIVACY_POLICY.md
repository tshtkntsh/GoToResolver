# Privacy Policy for GoToResolver

This Privacy Policy describes how **GoToResolver** (the "Extension") handles data.

## 1. Page Metadata and Link Resolver

The Extension runs on web pages you visit and reads supported academic paper metadata from the page, such as the DOI, title, journal, author, date, and ISSNs. It uses this information to create a link to the link resolver URL you configured. The Extension does not itself store this paper metadata or browsing history.

When you click the link, your browser opens the configured link resolver and sends the available paper metadata to it as URL query parameters. The resolver, any services it redirects you to, and your browser may handle or retain information according to their own policies and settings. The resolver may also receive information normally sent with a browser request, such as your IP address.

The link is added to the visited page, so the page itself can read or modify the link and its URL.

## 2. Settings Storage

The Extension uses Chrome's `chrome.storage.sync` API to save the link resolver URL you enter. Chrome stores this setting in your browser profile and may synchronize it through Google across devices, depending on your Chrome settings. The Extension's developer does not have access to this synchronized data.

## 3. Developer Data Collection

The Extension does not send data to the developer and does not use external analytics or third-party tracking scripts. Apart from storing the resolver URL through Chrome and opening the configured resolver when you click the link, the Extension does not transmit data to external servers.

## 4. Changes to This Privacy Policy

Changes to this policy will be reflected in this file in the official repository.

## 5. Contact

If you have questions about this policy, please contact the developer through the GitHub Issues page of this repository.

---
*Last updated: December 2026*
