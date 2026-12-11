---
"@contena-cms/meteor-admin-sdk": major
---

Extensions must replace `context.getShopId()` with `context.getInstallationId()` and use a host that handles the `contextInstallationId` message. The installation identifier in extension iframe URLs now uses the `installation-id` query parameter. The app information response type also includes `inAppPurchases`.
