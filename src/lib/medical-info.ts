// "My medical info": what a paramedic or nurse needs to know, saved only in this browser.
import { readStored, removeStored, writeStored } from './storage'

export type MedicalInfo = {
  name: string
  birthDate: string
  medicines: string
  allergies: string
  conditions: string
  contactName: string
  contactPhone: string
  other: string
  /** Show "needs an interpreter" on the card. */
  interpreter: boolean
  /** When it was last saved (ISO date). */
  updated: string
}

export const emptyMedicalInfo: MedicalInfo = {
  name: '',
  birthDate: '',
  medicines: '',
  allergies: '',
  conditions: '',
  contactName: '',
  contactPhone: '',
  other: '',
  interpreter: false,
  updated: '',
}

export function readMedicalInfo(): MedicalInfo | null {
  const raw = readStored('medical-info')
  if (!raw) return null
  try {
    const value = JSON.parse(raw) as Partial<MedicalInfo>
    return { ...emptyMedicalInfo, ...value }
  } catch {
    return null
  }
}

export function saveMedicalInfo(info: MedicalInfo) {
  writeStored('medical-info', JSON.stringify({ ...info, updated: new Date().toISOString() }))
}

export function deleteMedicalInfo() {
  removeStored('medical-info')
}

/** True when there is anything worth showing on the card. */
export function hasMedicalInfo(info: MedicalInfo | null): info is MedicalInfo {
  if (!info) return false
  return [info.name, info.medicines, info.allergies, info.conditions, info.contactName, info.contactPhone, info.other].some(
    (value) => value.trim(),
  )
}
