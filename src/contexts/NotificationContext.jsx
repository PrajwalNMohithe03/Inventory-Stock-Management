import { createContext, useCallback, useContext, useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const NotificationContext = createContext()

const uniqueId = () =>
  (globalThis.crypto?.randomUUID?.() ?? Math.random().toString(36).slice(2, 11))

const variants = {
  initial: { opacity: 0, y: 20, scale: 0.95 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.95 },
}

const colors = {
  success: 'border-emerald-500 bg-emerald-50 text-emerald-900',
  error: 'border-rose-500 bg-rose-50 text-rose-900',
  info: 'border-brand-500 bg-brand-50 text-brand-900',
  warning: 'border-amber-500 bg-amber-50 text-amber-900',
}

export const NotificationProvider = ({ children }) => {
  const [notifications, setNotifications] = useState([])

  const removeNotification = useCallback((id) => {
    setNotifications((current) => current.filter((note) => note.id !== id))
  }, [])

  const pushNotification = useCallback((payload) => {
    const id = uniqueId()
    setNotifications((current) => [...current, { id, ...payload }])
    if (!payload.persistent) {
      setTimeout(() => removeNotification(id), payload.duration ?? 4000)
    }
    return id
  }, [removeNotification])

  const notify = useMemo(
    () => ({
      success: (message, title = 'Success') =>
        pushNotification({ title, message, type: 'success' }),
      error: (message, title = 'Error') => pushNotification({ title, message, type: 'error' }),
      info: (message, title = 'Heads up') => pushNotification({ title, message, type: 'info' }),
      warning: (message, title = 'Warning') =>
        pushNotification({ title, message, type: 'warning' }),
    }),
    [pushNotification]
  )

  const value = useMemo(
    () => ({
      notify,
      removeNotification,
    }),
    [notify, removeNotification]
  )

  return (
    <NotificationContext.Provider value={value}>
      {children}
      <div className="fixed right-4 top-4 z-50 flex w-full max-w-sm flex-col gap-3">
        <AnimatePresence>
          {notifications.map(({ id, title, message, type }) => (
            <motion.div
              key={id}
              initial="initial"
              animate="animate"
              exit="exit"
              variants={variants}
              transition={{ duration: 0.25 }}
              className={`glass border-l-4 p-4 shadow-lg ${colors[type] ?? colors.info}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="font-semibold">{title}</p>
                  <p className="text-sm opacity-80">{message}</p>
                </div>
                <button
                  type="button"
                  aria-label="Dismiss"
                  className="text-sm font-semibold opacity-60 transition hover:opacity-100"
                  onClick={() => removeNotification(id)}
                >
                </button>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </NotificationContext.Provider>
  )
}

export const useNotifications = () => {
  const context = useContext(NotificationContext)
  if (!context) {
    throw new Error('useNotifications must be used within NotificationProvider')
  }
  return context.notify
}

