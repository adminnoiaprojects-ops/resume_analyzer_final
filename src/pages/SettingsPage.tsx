import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { User as UserIcon, Save, Mail, Key, Shield } from 'lucide-react'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/ui/Animations'
import { useAuth } from '../contexts/AuthContext'
import { getUserSettings, updateUserSettings, type UserSettings } from '../lib/user'
import { updateProfile } from 'firebase/auth'

export function SettingsPage() {
  const { user } = useAuth()
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const [success, setSuccess] = useState('')

  const [settings, setSettings] = useState<UserSettings>({
    fullName: '',
    targetRole: '',
    preferredIndustry: '',
  })

  useEffect(() => {
    async function loadSettings() {
      if (!user) return
      setLoading(true)
      try {
        const data = await getUserSettings(user.uid)
        setSettings({
          fullName: data.fullName || user.displayName || '',
          targetRole: data.targetRole || '',
          preferredIndustry: data.preferredIndustry || '',
        })
      } catch (err) {
        console.error('Failed to load settings', err)
        setError('Failed to load your preferences.')
      } finally {
        setLoading(false)
      }
    }
    loadSettings()
  }, [user])

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!user) return

    setSaving(true)
    setError('')
    setSuccess('')

    try {
      // Save to Firestore
      await updateUserSettings(user.uid, settings)
      
      // Update Auth Profile if name changed
      if (settings.fullName !== user.displayName) {
        await updateProfile(user, { displayName: settings.fullName })
      }

      setSuccess('Settings saved successfully!')
      setTimeout(() => setSuccess(''), 3000)
    } catch (err) {
      console.error('Failed to save settings', err)
      setError('Failed to save changes. Please try again.')
    } finally {
      setSaving(false)
    }
  }

  if (!user) return null

  const providerId = user.providerData[0]?.providerId || 'password'

  return (
    <PageTransition>
      <div className="mb-8">
        <h1 className="text-2xl font-light tracking-tight">Account Settings</h1>
        <p className="mt-1 text-white/50">Manage your profile and career preferences</p>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        {error && (
          <div className="rounded-xl border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-300">
            {error}
          </div>
        )}
        {success && (
          <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-300">
            {success}
          </div>
        )}

        <form onSubmit={handleSave} className="space-y-6">
          {/* Read-Only Account Information */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
            <Card>
              <h3 className="mb-4 font-medium flex items-center gap-2">
                <Shield size={18} className="text-indigo-400" />
                Account Details
              </h3>
              <div className="mb-6 flex items-center gap-4">
                <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/5 overflow-hidden border border-white/10">
                  {user.photoURL ? (
                    <img src={user.photoURL} alt="Profile" className="h-full w-full object-cover" />
                  ) : (
                    <UserIcon size={24} className="text-white/40" />
                  )}
                </div>
                <div>
                  <p className="font-medium">{user.displayName || 'No Name Set'}</p>
                  <p className="text-sm text-white/50">{user.email}</p>
                </div>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="text-xs font-medium text-white/40 uppercase tracking-wider mb-1 block">Email Address</label>
                  <div className="flex items-center gap-2 rounded-xl bg-white/[0.02] border border-white/5 px-4 py-3 text-sm text-white/60">
                    <Mail size={16} className="text-white/30" />
                    {user.email}
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider mb-1 block">User ID</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/[0.02] border border-white/5 px-4 py-3 text-xs text-white/60 truncate">
                      {user.uid}
                    </div>
                  </div>
                  <div>
                    <label className="text-xs font-medium text-white/40 uppercase tracking-wider mb-1 block">Login Provider</label>
                    <div className="flex items-center gap-2 rounded-xl bg-white/[0.02] border border-white/5 px-4 py-3 text-xs text-white/60 capitalize">
                      <Key size={14} className="text-white/30" />
                      {providerId.replace('.com', '')}
                    </div>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Editable Profile Information */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1 }}>
            <Card>
              <h3 className="mb-4 font-medium flex items-center gap-2">
                <UserIcon size={18} className="text-indigo-400" />
                Profile Information
              </h3>
              <div className="space-y-4 relative">
                {loading && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-xl">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500/50 border-t-indigo-500" />
                  </div>
                )}
                <Input 
                  label="Full Name" 
                  id="fullName" 
                  value={settings.fullName}
                  onChange={(e) => setSettings({ ...settings, fullName: e.target.value })}
                  placeholder="e.g. Alex Morgan"
                />
              </div>
            </Card>
          </motion.div>

          {/* Editable Career Preferences */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
            <Card>
              <h3 className="mb-4 font-medium text-indigo-100">Career Preferences</h3>
              <div className="space-y-4 relative">
                {loading && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-black/50 backdrop-blur-sm rounded-xl">
                    <div className="h-6 w-6 animate-spin rounded-full border-2 border-indigo-500/50 border-t-indigo-500" />
                  </div>
                )}
                <Input 
                  label="Target Role" 
                  id="targetRole" 
                  value={settings.targetRole}
                  onChange={(e) => setSettings({ ...settings, targetRole: e.target.value })}
                  placeholder="e.g. Senior Frontend Developer"
                />
                <Input 
                  label="Preferred Industry" 
                  id="preferredIndustry" 
                  value={settings.preferredIndustry}
                  onChange={(e) => setSettings({ ...settings, preferredIndustry: e.target.value })}
                  placeholder="e.g. Technology, Finance, Healthcare"
                />
              </div>
            </Card>
          </motion.div>

          {/* Actions */}
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }} className="flex justify-end">
            <Button type="submit" disabled={loading || saving} className="bg-indigo-600 hover:bg-indigo-500 min-w-[140px]">
              {saving ? (
                <div className="flex items-center gap-2">
                  <div className="h-4 w-4 animate-spin rounded-full border-2 border-white/20 border-t-white" />
                  Saving...
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <Save size={16} />
                  Save Changes
                </div>
              )}
            </Button>
          </motion.div>

        </form>
      </div>
    </PageTransition>
  )
}
