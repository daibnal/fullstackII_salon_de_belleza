import { describe, expect, it } from "vitest";
import { mensajeFueraDeHorario, slotDentroDeHorario } from "./horarioSalon";

const VIERNES = "2026-12-04";
const SABADO = "2026-12-05";
const DOMINGO = "2026-12-06";

describe("horario del salón", () => {
	it("acepta un turno dentro del horario y rechaza el cierre, el sábado temprano y el domingo", () => {
		expect(slotDentroDeHorario(VIERNES, "09:00", 60)).toBe(true);
		expect(slotDentroDeHorario(VIERNES, "18:30", 60)).toBe(false);
		expect(slotDentroDeHorario(SABADO, "09:30", 60)).toBe(false);
		expect(slotDentroDeHorario(DOMINGO, "11:00", 60)).toBe(false);
	});

	it("describe el horario según sea domingo, sábado o día de semana", () => {
		expect(mensajeFueraDeHorario(DOMINGO)).toBe("El domingo el salón está cerrado.");
		expect(mensajeFueraDeHorario(SABADO)).toBe(
			"El sábado atendemos de 10:00 a 19:00. El servicio debe terminar a las 19:00 o antes.",
		);
		expect(mensajeFueraDeHorario(VIERNES)).toBe(
			"De lunes a viernes atendemos de 9:00 a 19:00. El servicio debe terminar a las 19:00 o antes.",
		);
	});
});
