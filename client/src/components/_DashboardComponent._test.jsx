import { render, screen, cleanup } from "@testing-library/react";
import { describe, test, expect, afterEach } from "vitest";
import { DashboardComponent } from "./DashboardComponent";
import userEvent from "@testing-library/user-event"

// Ini penting, karena setiap testing dia akan menambahkan html yang sudah ada, jadi harus di clean dulu
afterEach(() => cleanup())

describe("Dashboard Component", () => {
    test("menampilkan heading Dashboard Component", () => {
        // arrange
        // setUp userEvent = meniru aksi user sungguhan
        const user = userEvent.setup();
        // render
        render(<DashboardComponent />);

        expect(
        screen.getByRole("heading", {
            // name: "This is Dashboard Component",
            name: /this is/i // ini yang terkandung
        })
        ).toBeInTheDocument();
    });

    test("menampilkan pesan setelah tombol diklik", async () => {
        // 1. Arrange
        const user = userEvent.setup();
        render(<DashboardComponent />);

        // 2. Act
        await user.click(
        screen.getByRole("button", {
            name: "Load Data",
        })
        );

        // 3. Assert
        expect(
        screen.getByText("Data berhasil dimuat")
        ).toBeInTheDocument();
    });

    test("menampilkan nama yang diketik user", async () => {
        // Arrange
        const user = userEvent.setup();
        render(<DashboardComponent />);

        const input = screen.getByLabelText("name-user");
        await user.type(input, "Budi");

        expect(
        screen.getByText("Budi")
        ).toBeInTheDocument();
    });
});