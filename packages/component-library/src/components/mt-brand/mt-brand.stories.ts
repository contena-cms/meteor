import type { Meta, StoryObj } from "@storybook/vue3";
import MtBrand from "./mt-brand.vue";

export type MtBrandMeta = Meta<typeof MtBrand>;

const meta: MtBrandMeta = {
  title: "Components/Brand",
  component: MtBrand,
  parameters: {
    docs: {
      description: {
        component:
          "**Experimental:** This component is in a testing phase, and its API and behavior are not stable yet. Props, events, slots, visual behavior, or accessibility details may change without notice, and the component may be removed at any time.",
      },
    },
  },
  args: {
    title: "Meteor",
    subtitle: "Contena",
    variant: "contena",
    appearance: "dark",
    compact: false,
  },
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["contena", "copilot", "intelligence", "nexus", "payments"],
    },
    appearance: {
      control: { type: "select" },
      options: ["dark", "light"],
    },
  },
  render: (args) => ({
    components: { MtBrand },
    setup: () => ({ args }),
    template: `
<div style="width: 300px;">
  <mt-brand v-bind="args" />
</div>`,
  }),
};

export default meta;
export type MtBrandStory = StoryObj<MtBrandMeta>;

export const Default: MtBrandStory = {
  parameters: {
    docs: {
      source: {
        language: "html",
        code: `<mt-brand />`,
      },
    },
  },
};

export const WithoutSubtitle: MtBrandStory = {
  name: "Without subtitle",
  args: {
    subtitle: undefined,
  },
};

export const LongTitle: MtBrandStory = {
  name: "Long title",
  args: {
    title: "The demo shop with a very long name that does not fit",
  },
  parameters: {
    docs: {
      description: {
        story: "A title that does not fit is cut off with an ellipsis.",
      },
    },
  },
};

export const Variants: MtBrandStory = {
  args: {
    subtitle: undefined,
  },
  parameters: {
    docs: {
      description: {
        story: "The default variant shows the Contena logo. Other variants show a feature icon.",
      },
      source: {
        language: "html",
        code: `<mt-brand title="Contena Copilot" variant="copilot" />`,
      },
    },
  },
  render: (args) => ({
    components: { MtBrand },
    setup: () => ({ args }),
    template: `
<div style="display: flex; flex-direction: column; gap: 16px; width: 300px;">
  <mt-brand v-bind="args" variant="contena" title="Contena" />
  <mt-brand v-bind="args" variant="copilot" title="Contena Copilot" />
  <mt-brand v-bind="args" variant="intelligence" title="Contena Intelligence" />
  <mt-brand v-bind="args" variant="nexus" title="Contena Nexus" />
  <mt-brand v-bind="args" variant="payments" title="Contena Payments" />
</div>`,
  }),
};

export const Appearances: MtBrandStory = {
  args: {
    title: "Contena Payments",
    subtitle: undefined,
    variant: "payments",
  },
  parameters: {
    docs: {
      description: {
        story:
          "The dark appearance shows a white mark on a brand box, the light appearance a brand mark on a white box.",
      },
      source: {
        language: "html",
        code: `<mt-brand title="Contena Payments" variant="payments" appearance="light" />`,
      },
    },
  },
  render: (args) => ({
    components: { MtBrand },
    setup: () => ({ args }),
    template: `
<div style="display: flex; flex-direction: column; gap: 16px; width: 300px;">
  <mt-brand v-bind="args" appearance="dark" />
  <div style="padding: 16px; background: var(--color-background-tertiary-default);">
    <mt-brand v-bind="args" appearance="light" />
  </div>
</div>`,
  }),
};

export const Compact: MtBrandStory = {
  args: {
    compact: true,
  },
  parameters: {
    docs: {
      description: {
        story: "Shows only the logo. The title stays available to screen readers.",
      },
      source: {
        language: "html",
        code: `<mt-brand title="Demo shop" compact />`,
      },
    },
  },
};
