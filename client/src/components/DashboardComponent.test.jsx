import { render, screen, cleanup } from "@testing-library/react"
import { describe, test, expect, afterEach } from "vitest"
import { DashboardComponent } from "./DashboardComponent"
import userEvent from "@testing-library/user-event"

afterEach(() => cleanup())


describe("Testing Dashboard Component", () => {
    test("Menampilkan Heading tidak?", () => {
        // INI ARRANGE
        render(<DashboardComponent/>)



        expect(
            screen.getByRole("heading", {
                name: /This is Dashboard/i
            })
        ).toBeInTheDocument()
    })


    test("Check load data?", async () => {
        // INI ARRANGE
        const userAction = userEvent.setup()
        render(<DashboardComponent/>)

        // ACT
        await userAction.click(
            screen.getByRole("button", {
                name: /load data/i
            })
        )

        expect(
            screen.getByText("Data berhasil dimuat")
        ).toBeInTheDocument()

    })

    test("Check Input Data", async () => {
        // Arrange
        const inputUser = userEvent.setup()
        render(<DashboardComponent/>)

        // Act
        const input = screen.getByLabelText("name-user")
        await inputUser.type(input, "Latif Klakson")

        expect(
            screen.getByText("Latif Klakson")
        ).toBeInTheDocument()
    })



})