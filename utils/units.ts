export type TempUnit = 'C' | 'F' | 'K'

export function celsiusToFahrenheit(c: number): number {
  return Math.round(c * 9 / 5 + 32)
}

export function celsiusToKelvin(c: number): number {
  return Math.round(c + 273.15)
}

export function convertTemp(celsius: number, unit: TempUnit): number {
  switch (unit) {
    case 'F':
      return celsiusToFahrenheit(celsius)
    case 'K':
      return celsiusToKelvin(celsius)
    default:
      return Math.round(celsius)
  }
}

export function convertWindSpeed(ms: number, unit: TempUnit): number {
  // m/s to mph for imperial
  return unit === 'F' ? Math.round(ms * 2.237) : Math.round(ms)
}

export function getWindSpeedUnit(unit: TempUnit): string {
  return unit === 'F' ? 'mph' : 'm/s'
}

export function getTempSymbol(unit: TempUnit): string {
  return unit
}
