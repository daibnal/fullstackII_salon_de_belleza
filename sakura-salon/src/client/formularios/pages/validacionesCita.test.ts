import { afterEach, describe, expect, it, vi } from "vitest";
import { fechaNoAnterior, slotSolapaReservas, type RangoCita } from "./validacionesCita";

const FECHA = "2026-12-04";

function reserva(parcial: Partial<RangoCita> = {}): RangoCita {
	return {
		fecha: FECHA,
		horaInicio: "10:00",
		horaFin: "11:00",
		estado: "CONFIRMADA",
		...parcial,
	};
}

describe("slotSolapaReservas", () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it("detecta un cruce de horario el mismo día", () => {
		const reservas = [reserva()];
		expect(slotSolapaReservas(FECHA, "10:30", 60, reservas)).toBe(true);
	});

	it("no marca solape cuando el horario es contiguo o cae en otra fecha", () => {
		const reservas = [reserva()];
		expect(slotSolapaReservas(FECHA, "11:00", 60, reservas)).toBe(false);
		expect(slotSolapaReservas("2026-12-05", "10:30", 60, reservas)).toBe(false);
	});

	it("solo bloquea las reservas que siguen ocupando el cupo", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2026, 10, 30, 12, 0, 0));

		const cancelada = reserva({ estado: "CANCELADA" });
		const vencida = reserva({
			estado: "PENDIENTE_PAGO",
			expiraEn: "2026-11-29T12:00:00",
		});
		const vigente = reserva({
			estado: "PENDIENTE_PAGO",
			expiraEn: "2026-12-01T12:00:00",
		});
		const sinEstado = reserva({ estado: undefined });

		expect(slotSolapaReservas(FECHA, "10:30", 60, [cancelada])).toBe(false);
		expect(slotSolapaReservas(FECHA, "10:30", 60, [vencida])).toBe(false);
		expect(slotSolapaReservas(FECHA, "10:30", 60, [vigente])).toBe(true);
		expect(slotSolapaReservas(FECHA, "10:30", 60, [sinEstado])).toBe(true);
	});
});

describe("fechaNoAnterior", () => {
	afterEach(() => {
		vi.useRealTimers();
	});

	it("acepta hoy y una fecha futura, y rechaza el pasado y un formato inválido", () => {
		vi.useFakeTimers();
		vi.setSystemTime(new Date(2026, 10, 30, 12, 0, 0));

		expect(fechaNoAnterior("2026-11-30")).toBe(true);
		expect(fechaNoAnterior("2026-12-01")).toBe(true);
		expect(fechaNoAnterior("2026-11-29")).toBe(false);
		expect(fechaNoAnterior("31-11-2026")).toBe(false);
	});
});
