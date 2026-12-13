import { describe, expect, it } from 'vitest';
import { formatDays, formatTime, hoursSentence, hoursTable, openStatus, openingHoursSpecification } from '@/utils/hours';
import type { OpeningPeriod } from '@/types/content';

const loja01: OpeningPeriod[] = [
  { days: [1, 2, 3, 4, 5], opens: '08:00', closes: '18:00' },
  { days: [6], opens: '09:00', closes: '13:00' },
];

/** Datas em UTC; Jales fica em UTC−3 (sem horário de verão desde 2019). */
const at = (iso: string) => new Date(iso);

describe('horários', () => {
  it('formata horas e dias', () => {
    expect(formatTime('08:00')).toBe('8h');
    expect(formatTime('13:30')).toBe('13h30');
    expect(formatDays([1, 2, 3, 4, 5])).toBe('Segunda a sexta');
    expect(formatDays([6])).toBe('Sábado');
    expect(formatDays([1, 3])).toBe('Segunda e quarta');
  });

  it('monta a tabela incluindo o domingo fechado', () => {
    expect(hoursTable(loja01)).toEqual([
      { days: 'Segunda a sexta', hours: '8h às 18h' },
      { days: 'Sábado', hours: '9h às 13h' },
      { days: 'Domingo', hours: 'Fechado' },
    ]);
    expect(hoursSentence(loja01)).toBe('segunda a sexta, das 8h às 18h; sábado, das 9h às 13h');
  });

  it('calcula "aberta agora" no fuso de Brasília, não no do servidor', () => {
    // Quarta, 10h em Jales = 13h UTC
    expect(openStatus(loja01, at('2026-12-02T13:00:00Z'))).toEqual({ open: true, label: 'Aberta agora · até 18h' });
    // Quarta, 18h em Jales (fecha às 18h) = 21h UTC
    expect(openStatus(loja01, at('2026-12-02T21:00:00Z'))).toEqual({ open: false, label: 'Fechada · abre amanhã às 8h' });
    // Quarta, 7h em Jales = 10h UTC
    expect(openStatus(loja01, at('2026-12-02T10:00:00Z')).label).toBe('Fechada · abre hoje às 8h');
  });

  it('trata sábado e domingo', () => {
    // Sábado, 12h em Jales
    expect(openStatus(loja01, at('2026-12-05T15:00:00Z'))).toEqual({ open: true, label: 'Aberta agora · até 13h' });
    // Sábado, 14h → só abre segunda
    expect(openStatus(loja01, at('2026-12-05T17:00:00Z')).label).toBe('Fechada · abre segunda às 8h');
    // Domingo, 10h → abre amanhã (segunda)
    expect(openStatus(loja01, at('2026-12-06T13:00:00Z')).label).toBe('Fechada · abre amanhã às 8h');
  });

  it('a virada do dia em UTC não confunde o dia da semana local', () => {
    // Sexta 22h em Jales = sábado 01h UTC → ainda é sexta à noite
    expect(openStatus(loja01, at('2026-12-05T01:00:00Z')).label).toBe('Fechada · abre amanhã às 9h');
  });

  it('gera OpeningHoursSpecification do Schema.org', () => {
    expect(openingHoursSpecification(loja01)[0]).toEqual({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'],
      opens: '08:00',
      closes: '18:00',
    });
  });
});
