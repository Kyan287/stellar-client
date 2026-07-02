import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function formatNumber(num: number): string {
  if (num >= 1000000) {
    return (num / 1000000).toFixed(1) + 'M'
  }
  if (num >= 1000) {
    return (num / 1000).toFixed(1) + 'K'
  }
  return num.toString()
}

export function formatVersion(version: string): string {
  return version.replace(/^v/, '')
}

export function getDownloadUrl(platform: 'windows' | 'macos' | 'linux', version: string): string {
  const base = 'https://github.com/stellar-client/stellar-client/releases/download'
  const ext = platform === 'windows' ? 'exe' : platform === 'macos' ? 'dmg' : 'AppImage'
  return `${base}/v${version}/Stellar-Client-${version}-${platform}.${ext}`
}

export const PLATFORMS = [
  { id: 'windows', name: 'Windows', icon: 'monitor', color: 'text-blue-400' },
  { id: 'macos', name: 'macOS', icon: 'apple', color: 'text-gray-400' },
  { id: 'linux', name: 'Linux', icon: 'terminal', color: 'text-orange-400' },
] as const