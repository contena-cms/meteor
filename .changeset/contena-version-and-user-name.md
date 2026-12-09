---
"@contena-cms/meteor-admin-sdk": major
"@contena-cms/meteor-component-library": major
---

Read the platform version with `context.getContenaVersion()` and `context.compareIsContenaVersion()`. Hosts must register the `contextContenaVersion` message. Use the Contena-prefixed message types when importing SDK channel types.

Read the user's full display name from `(await context.getUserInformation()).name`, and pass it to `MtAvatar` through the `name` prop.
