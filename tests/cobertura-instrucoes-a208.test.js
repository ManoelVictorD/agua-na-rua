// Cobertura de instrucoes (ESP-14, ISTQB CTFL v4.0, baseline A208).
// Inventario, modulo src/lib/core.js: nivelAlerta vermelho no limiar,
// laranja por razao, laranja por minutos ate o limiar, amarelo e verde;
// minutosAteLimiar ja no limiar, sem subida e com subida; validarEntrada
// ausente, cada campo fora da faixa e entrada valida. Nivel aceito:
// toda instrucao das tres decisoes ao menos uma vez.
import { describe, it, expect } from 'vitest';
import { minutosAteLimiar, nivelAlerta, validarEntrada } from '../src/lib/core.js';

const base = { nivelCm: 10, taxaCmH: 1, limiarCm: 100, bateriaPct: 80, tipoLocal: 'rua' };

describe('cobertura de instrucoes do alerta de rua', () => {
  it('nivelAlerta e minutosAteLimiar executam cada destino', () => {
    expect(nivelAlerta({ ...base, nivelCm: 100 })).toBe('vermelho');
    expect(nivelAlerta({ ...base, nivelCm: 80 })).toBe('laranja');
    expect(nivelAlerta({ ...base, nivelCm: 60, taxaCmH: 40 })).toBe('laranja');
    expect(nivelAlerta({ ...base, nivelCm: 50, taxaCmH: 1 })).toBe('amarelo');
    expect(nivelAlerta(base)).toBe('verde');
    expect(minutosAteLimiar({ ...base, nivelCm: 120 })).toBe(0);
    expect(minutosAteLimiar({ ...base, taxaCmH: 0 })).toBeNull();
    expect(minutosAteLimiar({ ...base, nivelCm: 90, taxaCmH: 10 })).toBe(60);
  });
  it('validarEntrada executa cada recusa e a aceitacao', () => {
    expect(validarEntrada(null)).toEqual(['Entrada ausente.']);
    expect(validarEntrada('texto')).toEqual(['Entrada ausente.']);
    expect(validarEntrada({ ...base, nivelCm: -1 }).length).toBe(1);
    expect(validarEntrada({ ...base, taxaCmH: 999 }).length).toBe(1);
    expect(validarEntrada({ ...base, limiarCm: 0 }).length).toBe(1);
    expect(validarEntrada({ ...base, bateriaPct: 101 }).length).toBe(1);
    expect(validarEntrada({ ...base, tipoLocal: 'marte' }).length).toBe(1);
    expect(validarEntrada(base)).toEqual([]);
  });
});
