import { describe, expect, it } from "vitest";
import { coincideEspecialidad } from "./especialidades";

describe("coincideEspecialidad", () => {
	it("iguala alias y tildes, y no coincide si falta la especialidad", () => {
		expect(coincideEspecialidad("Pelo", "Cabello")).toBe(true);
		expect(coincideEspecialidad("Uñas", "Nails")).toBe(true);
		expect(coincideEspecialidad("", "cabello")).toBe(false);
	});
});
