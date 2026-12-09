import { render, screen } from "@testing-library/vue";
import MtAvatar from "./mt-avatar.vue";

describe("mt-avatar", () => {
  it.each([
    ["John Doe", "JD"],
    [" 张小明 ", "张"],
    ["  Ana María  López ", "AL"],
    ["𠮷野", "𠮷"],
    ["   ", ""],
  ])("shows initials for %j", (name, initials) => {
    render(MtAvatar, { props: { name } });

    const result = screen.getByTestId("mt-avatar-initials");

    expect(result).toBeInTheDocument();
    expect(result.textContent?.trim()).toBe(initials);
  });
});
