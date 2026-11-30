import { describe, expect, it } from "vitest";
import { rutEsValido } from "./validaciones";

describe("rutEsValido", () => {
	it("acepta un RUT chileno válido con y sin formato", () => {
		expect(rutEsValido("12.345.678-5")).toBe(true);
		expect(rutEsValido("123456785")).toBe(true);
	});

	it("rechaza un dígito verificador incorrecto, un cuerpo corto y un texto vacío", () => {
		expect(rutEsValido("12.345.678-K")).toBe(false);
		expect(rutEsValido("123456-5")).toBe(false);
		expect(rutEsValido("")).toBe(false);
	});
});
