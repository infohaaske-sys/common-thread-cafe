import { clsx, type ClassValue } from 'clsx'
import { twMerge } from 'tailwind-merge'
import { SelectedModifiers, CartItem } from './store'
import { MenuItem, ModifierGroup } from './menu-data'

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

export function computeItemPrice(item: MenuItem, modifiers: SelectedModifiers): number {
  let price = item.price
  if (!item.modifiers) return price

  for (const group of item.modifiers) {
    const selected = modifiers[group.id]
    if (!selected) continue

    if (group.type === 'single') {
      const opt = group.options.find(o => o.id === selected)
      if (opt?.priceAdj) price += opt.priceAdj
    } else if (group.type === 'multi' && Array.isArray(selected)) {
      for (const selId of selected) {
        const opt = group.options.find(o => o.id === selId)
        if (opt?.priceAdj) price += opt.priceAdj
      }
    }
  }

  return Math.max(0, price)
}

export function getDefaultModifiers(item: MenuItem): SelectedModifiers {
  if (!item.modifiers) return {}
  const defaults: SelectedModifiers = {}
  for (const group of item.modifiers) {
    if (group.defaultId) {
      defaults[group.id] = group.defaultId
    } else if (group.type === 'multi') {
      defaults[group.id] = []
    }
  }
  return defaults
}

export function describeModifiers(item: MenuItem, modifiers: SelectedModifiers): string {
  if (!item.modifiers) return ''
  const parts: string[] = []

  for (const group of item.modifiers) {
    const selected = modifiers[group.id]
    if (!selected) continue

    if (group.type === 'single' && typeof selected === 'string') {
      const opt = group.options.find(o => o.id === selected)
      if (opt) parts.push(opt.label)
    } else if (group.type === 'multi' && Array.isArray(selected) && selected.length > 0) {
      const labels = selected.map(s => group.options.find(o => o.id === s)?.label).filter(Boolean)
      parts.push(...(labels as string[]))
    } else if (group.type === 'toggle' && selected) {
      const opt = group.options.find(o => o.id === selected)
      if (opt) parts.push(opt.label)
    }
  }

  return parts.join(' · ')
}

export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(amount)
}

export function formatTime(minutes: number): string {
  if (minutes < 60) return `${minutes} min`
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return m > 0 ? `${h}h ${m}m` : `${h}h`
}

export function getCartItemSummary(cartItem: CartItem): string {
  return describeModifiers(cartItem.item, cartItem.modifiers)
}

export function pluralize(count: number, word: string): string {
  return `${count} ${word}${count === 1 ? '' : 's'}`
}
