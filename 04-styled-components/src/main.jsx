import React from 'react'
import ReactDOM from 'react-dom/client'
import { ThemeProvider, createGlobalStyle } from 'styled-components'
import App from './App.jsx'
import { usePersistentTheme } from './utils.js'

const Global = createGlobalStyle`
  :root{}
  *{ box-sizing: border-box; }
  html, body, #root{ height:100%; }
  body{ margin:0; font-family: system-ui, -apple-system, Segoe UI, Roboto, Ubuntu, Cantarell, Noto Sans, Arial; background: ${({theme})=>theme.colors.bg}; color: ${({theme})=>theme.colors.fg}; }
  :focus-visible{ outline: 3px solid ${({theme})=>theme.colors.primary}; outline-offset: 3px; border-radius: 10px; }
`

function Root(){
  const { mode, toggle, setMode } = usePersistentTheme('light')
  const theme = mode === 'dark' ? darkTheme : lightTheme
  React.useEffect(()=>{
    // ensure persistence also reflected at html attribute for potential user CSS tooling
    document.documentElement.setAttribute('data-theme', mode)
  }, [mode])
  return (
    <ThemeProvider theme={theme}>
      <Global />
      <App mode={mode} onToggle={toggle} />
    </ThemeProvider>
  )
}

const lightTheme = {
  colors: { bg:'#ffffff', fg:'#0f172a', muted:'#475569', card:'#ffffff', border:'#e2e8f0', primary:'#2563eb', primaryContrast:'#ffffff' },
  radius: '14px',
  shadow: '0 2px 10px rgba(2,6,23,.08)',
  shadowHover: '0 6px 24px rgba(2,6,23,.12)',
}
const darkTheme = {
  colors: { bg:'#0b1220', fg:'#e5e7eb', muted:'#9ca3af', card:'#0f172a', border:'#1f2937', primary:'#60a5fa', primaryContrast:'#0b1220' },
  radius: '14px',
  shadow: '0 4px 16px rgba(0,0,0,.5)',
  shadowHover: '0 8px 28px rgba(0,0,0,.6)',
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Root />
  </React.StrictMode>
)
