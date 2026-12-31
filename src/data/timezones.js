export const curatedTimeZones = [
  { id: 'UTC', label: 'UTC (Coordinated Universal Time)' },
  { id: 'Asia/Kolkata', label: 'Asia/Kolkata (India — IST)' },
  { id: 'America/New_York', label: 'America/New_York (US Eastern)' },
  { id: 'America/Chicago', label: 'America/Chicago (US Central)' },
  { id: 'America/Denver', label: 'America/Denver (US Mountain)' },
  { id: 'America/Los_Angeles', label: 'America/Los_Angeles (US Pacific)' },
  { id: 'America/Toronto', label: 'America/Toronto (Canada Eastern)' },
  { id: 'America/Sao_Paulo', label: 'America/Sao_Paulo (Brazil)' },
  { id: 'Europe/London', label: 'Europe/London (UK — GMT/BST)' },
  { id: 'Europe/Paris', label: 'Europe/Paris (Central Europe)' },
  { id: 'Europe/Berlin', label: 'Europe/Berlin (Central Europe)' },
  { id: 'Europe/Amsterdam', label: 'Europe/Amsterdam (Central Europe)' },
  { id: 'Europe/Zurich', label: 'Europe/Zurich (Switzerland)' },
  { id: 'Asia/Dubai', label: 'Asia/Dubai (Gulf — GST)' },
  { id: 'Asia/Singapore', label: 'Asia/Singapore (SGT)' },
  { id: 'Asia/Tokyo', label: 'Asia/Tokyo (Japan — JST)' },
  { id: 'Asia/Seoul', label: 'Asia/Seoul (Korea — KST)' },
  { id: 'Asia/Shanghai', label: 'Asia/Shanghai (China — CST)' },
  { id: 'Asia/Hong_Kong', label: 'Asia/Hong_Kong (HKT)' },
  { id: 'Australia/Sydney', label: 'Australia/Sydney (AEST/AEDT)' },
  { id: 'Pacific/Auckland', label: 'Pacific/Auckland (NZST/NZDT)' }
]

export function getAllZoneIds() {
  const curatedIds = curatedTimeZones.map((z) => z.id)
  if (typeof Intl !== 'undefined' && typeof Intl.supportedValuesOf === 'function') {
    try {
      const supported = Intl.supportedValuesOf('timeZone')
      const set = new Set([...curatedIds, ...supported])
      return Array.from(set).sort()
    } catch {
      return curatedIds
    }
  }
  return curatedIds
}
