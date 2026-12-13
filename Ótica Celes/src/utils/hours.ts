import type { OpeningPeriod, Weekday } from '@/types/content';

/**
 * Horários de funcionamento. Funções puras: rodam no build (textos) e no
 * navegador (status "aberta agora"), sempre no fuso de Brasília.
 * Feriados não são considerados — o site avisa que podem variar.
 */

export const WEEKDAY_NAMES = ['domingo', 'segunda', 'terça', 'quarta', 'quinta', 'sexta', 'sábado'] as const;
const WEEKDAY_LABELS = ['Domingo', 'Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta', 'Sábado'] as const;
const SCHEMA_DAYS = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'] as const;

const toMinutes = (time: string): number => {
  const [h = '0', m = '0'] = time.split(':');
  return Number(h) * 60 + Number(m);
};

/** "08:00" → "8h" · "08:30" → "8h30" */
export function formatTime(time: string): string {
  const [h = '0', m = '00'] = time.split(':');
  return `${Number(h)}h${m === '00' ? '' : m}`;
}

/** [1,2,3,4,5] → "Segunda a sexta" · [6] → "Sábado" · [1,3] → "Segunda e quarta" */
export function formatDays(days: readonly Weekday[]): string {
  const sorted = [...days].sort((a, b) => a - b);
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  if (first === undefined || last === undefined) return '';
  const consecutive = sorted.every((d, i) => i === 0 || d === (sorted[i - 1] ?? -2) + 1);
  if (sorted.length === 1) return WEEKDAY_LABELS[first];
  if (consecutive) return `${WEEKDAY_LABELS[first]} a ${WEEKDAY_NAMES[last]}`;
  const names = sorted.map((d, i) => (i === 0 ? WEEKDAY_LABELS[d] : WEEKDAY_NAMES[d]));
  return `${names.slice(0, -1).join(', ')} e ${names[names.length - 1]}`;
}

export interface HoursRow {
  days: string;
  hours: string;
}

/** Linhas da tabela de horários, incluindo os dias fechados. */
export function hoursTable(periods: readonly OpeningPeriod[]): HoursRow[] {
  const rows: HoursRow[] = periods.map((p) => ({
    days: formatDays(p.days),
    hours: `${formatTime(p.opens)} às ${formatTime(p.closes)}`,
  }));
  const openDays = new Set(periods.flatMap((p) => p.days));
  const closed = ([0, 1, 2, 3, 4, 5, 6] as Weekday[]).filter((d) => !openDays.has(d));
  if (closed.length) rows.push({ days: formatDays(closed), hours: 'Fechado' });
  return rows;
}

/** "segunda a sexta, das 8h às 18h; sábado, das 9h às 13h" */
export function hoursSentence(periods: readonly OpeningPeriod[]): string {
  return periods
    .map((p) => `${formatDays(p.days).toLowerCase()}, das ${formatTime(p.opens)} às ${formatTime(p.closes)}`)
    .join('; ');
}

/** Dia da semana e minutos do dia em um fuso horário. */
export function zonedNow(date: Date, timeZone: string): { day: Weekday; minutes: number } {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone,
    weekday: 'short',
    hour: '2-digit',
    minute: '2-digit',
    hourCycle: 'h23',
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? '0';
  const day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(get('weekday')) as Weekday;
  return { day, minutes: Number(get('hour')) * 60 + Number(get('minute')) };
}

export interface OpenStatus {
  open: boolean;
  /** Texto curto, ex.: "Aberta agora · até 18h" */
  label: string;
}

export function openStatus(periods: readonly OpeningPeriod[], date: Date, timeZone = 'America/Sao_Paulo'): OpenStatus {
  const { day, minutes } = zonedNow(date, timeZone);

  const current = periods.find((p) => p.days.includes(day) && minutes >= toMinutes(p.opens) && minutes < toMinutes(p.closes));
  if (current) return { open: true, label: `Aberta agora · até ${formatTime(current.closes)}` };

  for (let offset = 0; offset < 8; offset++) {
    const target = ((day + offset) % 7) as Weekday;
    const next = periods
      .filter((p) => p.days.includes(target) && (offset > 0 || toMinutes(p.opens) > minutes))
      .sort((a, b) => toMinutes(a.opens) - toMinutes(b.opens))[0];
    if (!next) continue;
    const when = offset === 0 ? 'hoje' : offset === 1 ? 'amanhã' : WEEKDAY_NAMES[target];
    return { open: false, label: `Fechada · abre ${when} às ${formatTime(next.opens)}` };
  }
  return { open: false, label: 'Fechada' };
}

/** Estrutura OpeningHoursSpecification do Schema.org. */
export function openingHoursSpecification(periods: readonly OpeningPeriod[]) {
  return periods.map((p) => ({
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: p.days.map((d) => SCHEMA_DAYS[d]),
    opens: p.opens,
    closes: p.closes,
  }));
}
