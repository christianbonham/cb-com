import { render } from "@testing-library/react";
import { expect, test } from "vitest";
import { inline } from "./inline";

test("bold markers become strong elements", () => {
  const { container } = render(<p>{inline("**Lead:** did a thing.")}</p>);
  expect(container.querySelector("strong")?.textContent).toBe("Lead:");
  expect(container.textContent).toBe("Lead: did a thing.");
});

test("plain text passes through", () => {
  const { container } = render(<p>{inline("No emphasis here.")}</p>);
  expect(container.querySelector("strong")).toBeNull();
});
