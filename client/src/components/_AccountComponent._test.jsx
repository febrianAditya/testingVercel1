import { render, screen } from "@testing-library/react";
import { describe, test, expect, vi, afterEach } from "vitest";
import { AccountComponent } from "./AccountComponent";

// Ini penting
afterEach(() => {
  vi.restoreAllMocks();
});

describe("AccountComponent", () => {
  test("menampilkan nama dari API", async () => {
    // Arrange
    vi.spyOn(globalThis, "fetch").mockResolvedValue({
      json: async () => ({
        name: "Budi",
      }),
    });

    // Act
    render(<AccountComponent />);

    // Assert
    expect(
      await screen.findByText("Budi")
    ).toBeInTheDocument();
  });
});