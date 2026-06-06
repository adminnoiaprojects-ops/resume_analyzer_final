import { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Input } from '../components/ui/Input'
import { Toggle } from '../components/ui/Toggle'
import { Button } from '../components/ui/Button'
import { PageTransition } from '../components/ui/Animations'

export function SettingsPage() {
  const [notifications, setNotifications] = useState({
    email: true,
    analysis: true,
    marketing: false,
  })
  const [appearance, setAppearance] = useState({
    animations: true,
    compactMode: false,
  })

  return (
    <PageTransition>
      <h1 className="mb-2 text-2xl font-light tracking-tight">Settings</h1>
      <p className="mb-8 text-white/50">Manage your account and preferences</p>

      <div className="mx-auto max-w-2xl space-y-6">
        {/* Profile */}
        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
          <Card>
            <h3 className="mb-4 font-medium">Profile</h3>
            <div className="space-y-4">
              <Input label="Full Name" id="name" defaultValue="Alex Morgan" />
              <Input label="Email" id="email" type="email" defaultValue="alex@example.com" />
              <Input label="Job Title" id="title" defaultValue="Senior Software Engineer" />
              <Button size="sm">Save Changes</Button>
            </div>
          </Card>
        </motion.div>

        {/* Preferences */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card>
            <h3 className="mb-4 font-medium">Preferences</h3>
            <div className="space-y-4">
              <Input label="Target Role" id="role" defaultValue="Software Engineer" />
              <Input label="Industry" id="industry" defaultValue="Technology" />
              <Input label="Experience Level" id="level" defaultValue="Senior (5+ years)" />
            </div>
          </Card>
        </motion.div>

        {/* Notifications */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card>
            <h3 className="mb-4 font-medium">Notifications</h3>
            <div className="space-y-4">
              <Toggle
                label="Email notifications"
                checked={notifications.email}
                onChange={(v) => setNotifications({ ...notifications, email: v })}
              />
              <Toggle
                label="Analysis complete alerts"
                checked={notifications.analysis}
                onChange={(v) => setNotifications({ ...notifications, analysis: v })}
              />
              <Toggle
                label="Marketing emails"
                checked={notifications.marketing}
                onChange={(v) => setNotifications({ ...notifications, marketing: v })}
              />
            </div>
          </Card>
        </motion.div>

        {/* Appearance */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card>
            <h3 className="mb-4 font-medium">Appearance</h3>
            <div className="space-y-4">
              <Toggle
                label="Enable animations"
                checked={appearance.animations}
                onChange={(v) => setAppearance({ ...appearance, animations: v })}
              />
              <Toggle
                label="Compact mode"
                checked={appearance.compactMode}
                onChange={(v) => setAppearance({ ...appearance, compactMode: v })}
              />
            </div>
          </Card>
        </motion.div>

        {/* Subscription */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card>
            <h3 className="mb-4 font-medium">Subscription</h3>
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium">Free Plan</p>
                <p className="text-sm text-white/50">3 analyses remaining this month</p>
              </div>
              <Button size="sm">Upgrade to Pro</Button>
            </div>
          </Card>
        </motion.div>
      </div>
    </PageTransition>
  )
}
