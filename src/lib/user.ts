import { doc, getDoc, setDoc } from 'firebase/firestore'
import { db } from './firebase'

export interface UserSettings {
  fullName: string
  targetRole: string
  preferredIndustry: string
}

export const defaultUserSettings: UserSettings = {
  fullName: '',
  targetRole: '',
  preferredIndustry: '',
}

export async function getUserSettings(userId: string): Promise<UserSettings> {
  try {
    const docRef = doc(db, 'users', userId)
    const docSnap = await getDoc(docRef)
    
    if (docSnap.exists()) {
      const data = docSnap.data()
      return {
        fullName: data.fullName || '',
        targetRole: data.targetRole || '',
        preferredIndustry: data.preferredIndustry || '',
      }
    }
    
    return defaultUserSettings
  } catch (error) {
    console.error('Error fetching user settings:', error)
    return defaultUserSettings
  }
}

export async function updateUserSettings(userId: string, settings: Partial<UserSettings>): Promise<void> {
  try {
    const docRef = doc(db, 'users', userId)
    await setDoc(docRef, settings, { merge: true })
  } catch (error) {
    console.error('Error updating user settings:', error)
    throw error
  }
}
