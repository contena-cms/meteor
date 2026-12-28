import { within, userEvent } from "@storybook/test";
import { expect } from "@storybook/test";

import MtTextField from "./mt-text-field.vue";
import MtButton from "../mt-button/mt-button.vue";
import MtSelect from "../mt-select/mt-select.vue";
import meta, { type MtTextFieldMeta, type MtTextFieldStory } from "./mt-text-field.stories";
import {
  expectHintIconAlignedWithFirstLine,
  multiLinePropHint,
} from "@/components/_internal/mt-field-hint/mt-field-hint.story-helper";

export default {
  ...meta,
  title: "Components/Text Field/Interaction tests",
  tags: ["!autodocs"],
} as MtTextFieldMeta;

export const TestControlHeight: MtTextFieldStory = {
  name: "Align default fields and buttons with Chinese labels",
  render: () => ({
    components: { MtTextField, MtSelect, MtButton },
    template: `
      <div>
        <mt-text-field label="客户名称" />
        <mt-select
          label="归属机构"
          :options="[{ label: '上海分公司', value: 'sh' }]"
          model-value="sh"
        />
        <mt-button>保存</mt-button>
        <div class="mt-compact-controls">
          <mt-text-field label="筛选客户" size="small" />
          <mt-button>查询</mt-button>
        </div>
        <mt-button size="small">取消</mt-button>
      </div>
    `,
  }),
  play: ({ canvasElement }) => {
    const rootSize = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const touch = window.matchMedia("(pointer: coarse)").matches;
    const controlHeight = rootSize * (touch ? 2.75 : 2.25);
    const compactHeight = rootSize * (touch ? 2.75 : 2);
    const smallHeight = rootSize * (touch ? 2.5 : 2);
    const canvas = within(canvasElement);
    const fields = canvasElement.querySelectorAll(".mt-block-field__block");

    expect(fields).toHaveLength(3);
    const [customer, branch, filter] = fields;
    const customerField = canvasElement.querySelector(".mt-text-field") as HTMLElement;
    const fieldGap = parseFloat(getComputedStyle(customerField).marginBottom);
    expect(fieldGap).toBeCloseTo(rootSize, 1);
    expect(customer.getBoundingClientRect().height).toBeCloseTo(controlHeight, 1);
    expect(branch.getBoundingClientRect().height).toBeCloseTo(controlHeight, 1);
    expect(filter.getBoundingClientRect().height).toBeCloseTo(compactHeight, 1);

    const saveButton = canvas.getByRole("button", { name: "保存" });
    const searchButton = canvas.getByRole("button", { name: "查询" });
    const cancelButton = canvas.getByRole("button", { name: "取消" });
    expect(saveButton.getBoundingClientRect().height).toBeCloseTo(controlHeight, 1);
    expect(searchButton.getBoundingClientRect().height).toBeCloseTo(compactHeight, 1);
    expect(cancelButton.getBoundingClientRect().height).toBeCloseTo(smallHeight, 1);
  },
};

export const TestInputValue: MtTextFieldStory = {
  name: "Should keep input value",
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole("textbox"), "Shopware");
    await userEvent.click(canvas.getByText("hidden"));

    expect((canvas.getByRole("textbox") as HTMLInputElement).value).toBe("Shopware");

    expect(args.change).toHaveBeenCalledWith("Shopware");
  },
};

export const VisualTestPrefix: MtTextFieldStory = {
  name: "Should display prefix",
  args: {
    prefix: "prefix",
  },
  play: ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText(args.prefix)).toBeDefined();
  },
};

export const VisualTestSuffix: MtTextFieldStory = {
  name: "Should display suffix",
  args: {
    suffix: "suffix",
  },
  play: ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText(args.suffix)).toBeDefined();
  },
};

export const VisualTestEmptyCharacterCount: MtTextFieldStory = {
  name: "Should display empty character count",
  args: {
    maxLength: 60,
  },
  play: ({ canvasElement }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText("0/60")).toBeDefined();
  },
};

export const VisualTestCharacterCount: MtTextFieldStory = {
  name: "Should display character count with text",
  args: {
    maxLength: 60,
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole("textbox"), "Shopware");
    await userEvent.click(canvas.getByText("hidden"));

    expect(canvas.getByText("8/60")).toBeDefined();
  },
};

export const VisualTestFieldIsRequired: MtTextFieldStory = {
  name: "Should display an indicator that the field id required",
  args: {
    required: true,
  },
};

export const VisualTestCharacterCountExceeding: MtTextFieldStory = {
  name: "Should display error when character count exceeds max value",
  args: {
    maxLength: 60,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.type(
      canvas.getByRole("textbox"),
      "Shopware is a trendsetting ecommerce platform to power your online business.",
    );
    await userEvent.click(canvas.getByText("hidden"));

    expect(canvas.getByText("60/60")).toBeDefined();

    expect(args.updateModelValue).toHaveBeenCalledWith(
      "Shopware is a trendsetting ecommerce platform to power your ",
    );

    expect((canvas.getByRole("textbox") as HTMLInputElement).value).toBe(
      "Shopware is a trendsetting ecommerce platform to power your ",
    );
  },
};

export const VisualTestCharacterCountWithHint: MtTextFieldStory = {
  name: "Should display character count with text and hint",
  args: {
    maxLength: 60,
    hint: "hint",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole("textbox"), "Shopware");
    await userEvent.click(canvas.getByText("hidden"));

    expect(canvas.getByText("8/60")).toBeDefined();
    expect(canvas.getByText(args.hint)).toBeDefined();
  },
};

export const TestLabel: MtTextFieldStory = {
  name: "Should display label",
  args: {
    label: "label",
  },
  play: ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText(args.label)).toBeDefined();
  },
};

export const VisualTestDisabled: MtTextFieldStory = {
  name: "Should disable",
  args: {
    disabled: true,
    modelValue: "Shopware",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);

    await userEvent.type(canvas.getByRole("textbox"), "1337");

    expect((canvas.getByRole("textbox") as HTMLInputElement).value).toBe("Shopware");
  },
};

export const TestPlaceholder: MtTextFieldStory = {
  name: "Should display placeholder",
  args: {
    placeholder: "Placeholder",
  },
  play: ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByPlaceholderText(args.placeholder)).toBeDefined();
  },
};

export const VisualTestError: MtTextFieldStory = {
  name: "Should display error",
  args: {
    error: {
      code: 500,
      detail: "Error while saving!",
    },
  },
  play: ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText(args.error.detail)).toBeDefined();
  },
};

export const TestCopyable: MtTextFieldStory = {
  name: "Should be able to copy",
  args: {
    copyable: true,
  },
  play: async () => {
    // TODO: Currently it is not possible to test Clipboard copying
    //  @see https://github.com/microsoft/playwright/issues/8114
  },
};

export const VisualTestInheritance: MtTextFieldStory = {
  name: "Should remove and restore inheritance",
  args: {
    isInheritanceField: true,
    isInherited: false,
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);

    await userEvent.click(canvas.getByTestId("mt-icon__regular-link-horizontal-slash"));

    expect(args.inheritanceRestore).toBeCalled();

    expect(canvas.getByTestId("mt-inheritance-switch-icon")).toBeDefined();

    await userEvent.click(canvas.getByTestId("mt-inheritance-switch-icon"));

    expect(args.inheritanceRemove).toBeCalled();

    expect(canvas.getByTestId("mt-icon__regular-link-horizontal-slash")).toBeDefined();
  },
};

export const VisualTestInheritanceActive: MtTextFieldStory = {
  name: "Should show inheritance",
  args: {
    isInheritanceField: true,
    isInherited: true,
  },
};
export const VisualTestHandleFocus: MtTextFieldStory = {
  name: "Should emit focus event",
  args: {
    placeholder: "Focus here",
  },
  play: async ({ canvasElement, args }) => {
    const canvas = within(canvasElement);
    const input = canvas.getByPlaceholderText(args.placeholder);

    // Simulate user click to focus the input
    await userEvent.click(input);

    // Wait for the focus event to be emitted
    await new Promise((resolve) => setTimeout(resolve, 1000));

    // Check if the focus event was emitted
    expect(args.focus).toHaveBeenCalledOnce();
  },
};

export const VisualTestHintProp: MtTextFieldStory = {
  name: "Should display hint via prop",
  args: {
    hint: "Hint via prop",
  },
  render: (args) => ({
    components: { MtTextField },
    setup: () => ({ args }),
    template: `<mt-text-field :label="args.label" :hint="args.hint" />`,
  }),
  play: ({ canvasElement }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText("Hint via prop")).toBeDefined();
  },
};

export const VisualTestMultiLinePropHint: MtTextFieldStory = {
  name: "Should display multi line prop hint",
  args: {
    hint: multiLinePropHint,
  },
  render: (args) => ({
    components: { MtTextField },
    setup: () => ({ args }),
    template: `<div style="max-width: 320px"><mt-text-field :label="args.label" :hint="args.hint" /></div>`,
  }),
  play: ({ canvasElement }) => {
    expectHintIconAlignedWithFirstLine(canvasElement);
  },
};

export const VisualTestHintSlot: MtTextFieldStory = {
  name: "Should display hint via slot",
  render: (args) => ({
    components: { MtTextField },
    setup: () => ({ args }),
    template: `<mt-text-field :label="args.label"><template #hint>Hint via slot</template></mt-text-field>`,
  }),
  play: ({ canvasElement }) => {
    const canvas = within(canvasElement);

    expect(canvas.getByText("Hint via slot")).toBeDefined();
  },
};
