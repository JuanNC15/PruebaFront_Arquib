// Utilidades de formato para mostrar los datos de SWAPI en español.
// La API devuelve muchos campos en null, por eso casi todo tiene fallback.

export const NO_DATA = 'Sin datos';

const GENDER_LABELS: Record<string, string> = {
  male: 'Masculino',
  female: 'Femenino',
  hermaphrodite: 'Hermafrodita',
  'n/a': 'No aplica',
  none: 'Ninguno',
};

export function formatGender(gender: string | null | undefined): string {
  if (!gender) return NO_DATA;
  return GENDER_LABELS[gender.toLowerCase()] ?? gender;
}

export function formatText(value: string | null | undefined): string {
  if (!value || value === 'unknown') return NO_DATA;
  return value;
}

export function formatMeasure(value: number | null | undefined, unit: string): string {
  if (value == null) return NO_DATA;
  return `${value} ${unit}`;
}

export function hasValue(value: string | number | null | undefined): boolean {
  return value != null && value !== '' && value !== 'unknown';
}

const ROMAN = ['', 'I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX'];

export function formatEpisode(episode: number | null | undefined): string {
  if (episode == null) return 'Ep. ?';
  return `Ep. ${ROMAN[episode] ?? episode}`;
}

export function formatYear(date: string | null | undefined): string | null {
  if (!date) return null;
  return date.slice(0, 4);
}

export function getInitials(name: string | null | undefined): string {
  if (!name) return '?';
  const parts = name.trim().split(/\s+/);
  const first = parts[0]?.[0] ?? '';
  const last = parts.length > 1 ? (parts[parts.length - 1]?.[0] ?? '') : '';
  return (first + last).toUpperCase();
}
