This repository contains the Design Tokens for the Meteor Design System at Contena.

## Installation

```sh
npm install @contena-cms/meteor-tokens
```

## Usage

This packages exposes a handful of files to consume:

- Primitive tokens
- Tokens for the Contena CMS Administration (light & dark)

As an example we'll show you how to make use of the tokens
for the Contena CMS Administration.

Import the CSS files that contain the corresponding tokens.

```js
import '@contena-cms/meteor-tokens/administration/light.css';

// If you want to support dark mode
import '@contena-cms/meteor-tokens/administration/dark.css';
```

Now, you're able to make use of the Design Tokens trough
CSS custom properties, like this:

```css
.sw-button {
  background-color: var(--color-interaction-primary-default);
}
```

To switch to the dark mode add the attribute `data-theme="dark"` to
a DOM element as far up in the DOM tree as possible.

```html
<body data-theme="dark">
  <!-- Your application -->
</body>
```

## License

Contena CMS is completely free and released under the [MIT License](./LICENSE.md).
