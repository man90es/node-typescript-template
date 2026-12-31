import { describe, it, expect, vi, afterEach } from "vitest"
import index from "./index"

describe("index", () => {
	afterEach(() => {
		vi.restoreAllMocks()
	})

	it("logs \"Hello world!\" to the console", () => {
		const logSpy = vi.spyOn(console, "log").mockImplementation(() => { })

		index()

		expect(logSpy).toHaveBeenCalledTimes(1)
		expect(logSpy).toHaveBeenCalledWith("Hello world!")
	})
})
