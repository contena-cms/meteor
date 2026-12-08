# Meteor

Meteor is Contena’s open-source design system for its administration and extensions.

## How to navigate through this project

This repository contains the packages for the Contena Meteor Design System.

```shell
meteor/
└── packages
    ├── admin-sdk               # SDK to build Apps for the Contena CMS Administration
    ├── component-library       # Collection of the Meteor Vue.js components
    ├── icon-kit                # Meteor icons in one single place
    └── tokens                  # Design Tokens powering the Meteor Design System
```

## Local development

Install the dependencies, build the packages and start Storybook:

```shell
pnpm install --frozen-lockfile
pnpm build
pnpm dev
```

This serves Storybook on `http://localhost:6006`.

## GitHub Actions

Pushes to `main` and pull requests run the tests, bundle size checks and Storybook visual tests. To enable npm releases, configure npm publishing for this repository and set the GitHub Actions repository variable `NPM_RELEASE_ENABLED` to `true`. To publish PR previews, install the pkg.pr.new GitHub App and set `PREVIEW_RELEASE_ENABLED` to `true`.

## License

See [LICENSE](LICENSE), [NOTE](NOTE) and the license included in each npm package.
