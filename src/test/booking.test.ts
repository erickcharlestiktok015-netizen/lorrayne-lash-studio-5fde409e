import { describe, expect, it } from "vitest";
import { calcularSinal, horariosDoDia, telefoneValido } from "@/lib/booking";

describe("regras de agendamento", () => {
  it("sinal é 30% do valor: Angel R$ 135 → R$ 40,50", () => {
    expect(calcularSinal(135)).toBe(40.5);
  });
  it("sinal de R$ 125 é R$ 37,50", () => {
    expect(calcularSinal(125)).toBe(37.5);
  });
  it("domingo e segunda não têm horários", () => {
    expect(horariosDoDia(new Date(2026, 11, 6))).toEqual([]); // domingo
    expect(horariosDoDia(new Date(2026, 11, 7))).toEqual([]); // segunda
    expect(horariosDoDia(new Date(2026, 11, 8)).length).toBeGreaterThan(0);
  });
  it("WhatsApp precisa de DDD + número", () => {
    expect(telefoneValido("(31) 99999-9999")).toBe(true);
    expect(telefoneValido("9999")).toBe(false);
  });
});
