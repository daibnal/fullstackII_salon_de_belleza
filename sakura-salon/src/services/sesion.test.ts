import { beforeEach, describe, expect, it } from "vitest";
import { CLAVE_SESION, guardarSesion, haySesionAdmin, leerSesion, type Sesion } from "./sesion";

const sesion: Sesion = {
	id: 1,
	token: "token-admin",
	rol: "ADMIN",
	correo: "admin@sakura.test",
	nombre: "Ada",
};

describe("sesión", () => {
	beforeEach(() => {
		sessionStorage.clear();
		localStorage.clear();
	});

	it("guarda según mantener sesión, descarta datos inválidos y reconoce al admin", () => {
		guardarSesion(sesion, false);
		expect(sessionStorage.getItem(CLAVE_SESION)).not.toBeNull();
		expect(localStorage.getItem(CLAVE_SESION)).toBeNull();
		expect(leerSesion()).toEqual(sesion);

		guardarSesion(sesion, true);
		expect(localStorage.getItem(CLAVE_SESION)).not.toBeNull();
		expect(sessionStorage.getItem(CLAVE_SESION)).toBeNull();
		expect(haySesionAdmin()).toBe(true);

		guardarSesion({ ...sesion, rol: "CLIENTE" }, true);
		expect(haySesionAdmin()).toBe(false);

		localStorage.setItem(CLAVE_SESION, "{");
		expect(leerSesion()).toBeNull();

		localStorage.setItem(CLAVE_SESION, JSON.stringify({ token: "solo-token" }));
		expect(leerSesion()).toBeNull();

		localStorage.setItem(CLAVE_SESION, JSON.stringify({ rol: "ADMIN" }));
		expect(leerSesion()).toBeNull();
	});
});
