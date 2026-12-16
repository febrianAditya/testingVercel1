import { render, screen, cleanup } from "@testing-library/react"
import { describe, test, expect, afterEach, vi } from "vitest"
import { AccountComponent } from "./AccountComponent"
import userEvent from "@testing-library/user-event"


describe("Testing Account Component",  () => {
    test("Check API", async () => {
        // INI ARRANGE
        render(<AccountComponent/>)

        vi.spyOn(globalThis, "fetch").mockResolvedValue({
            json: async () => ({
                name: "Latif"
            }),
            
        },
    )


        // vi.spyOn

        // expect(
        //     screen.getByRole("heading", {
        //         name: /This is Dashboard/i
        //     })
        // ).toBeInTheDocument()


        expect(
            await screen.findByText("Latif")
        ).toBeInTheDocument()
    })



})