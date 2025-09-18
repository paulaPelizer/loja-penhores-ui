import React from 'react'
export const formatCurrency = (v) =>
  v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' })

export function usePersistentTheme(defaultMode = 'light') {
  const [mode, setMode] = React.useState(() => {
    const saved = localStorage.getItem('theme-mode')
    return saved || defaultMode
  })

  React.useEffect(() => {
    localStorage.setItem('theme-mode', mode)
  }, [mode])

  const toggle = () => setMode((m) => (m === 'light' ? 'dark' : 'light'))
  return { mode, toggle, setMode }
}
