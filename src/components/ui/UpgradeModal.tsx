import { motion, AnimatePresence } from 'framer-motion'
import { X, Check, Sparkles } from 'lucide-react'
import { Button } from './Button'
import { premiumFeatures } from '../../mock-data'

interface UpgradeModalProps {
  open: boolean
  onClose: () => void
}

export function UpgradeModal({ open, onClose }: UpgradeModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="glass-strong relative w-full max-w-md rounded-3xl p-8"
              initial={{ scale: 0.95, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 20 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={onClose}
                className="absolute top-4 right-4 rounded-full p-2 text-white/40 transition-colors hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>

              <div className="mb-6 flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
                  <Sparkles size={20} />
                </div>
                <div>
                  <h2 className="text-xl font-medium">Upgrade to Pro</h2>
                  <p className="text-sm text-white/50">Unlock the full power of ResumeFlow</p>
                </div>
              </div>

              <div className="mb-8 space-y-3">
                {premiumFeatures.map((feature, i) => (
                  <motion.div
                    key={feature}
                    className="flex items-center gap-3"
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.08 }}
                  >
                    <div className="flex h-5 w-5 items-center justify-center rounded-full bg-white/10">
                      <Check size={12} />
                    </div>
                    <span className="text-sm text-white/70">{feature}</span>
                  </motion.div>
                ))}
              </div>

              <div className="mb-6 text-center">
                <span className="text-4xl font-light">$12</span>
                <span className="text-white/50">/month</span>
              </div>

              <Button className="w-full" size="lg" onClick={onClose}>
                Upgrade to Pro
              </Button>
              <p className="mt-3 text-center text-xs text-white/30">
                No payment required — demo only
              </p>
            </motion.div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  )
}
