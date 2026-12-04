import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BRAND_COLOR } from './config'

// config.js의 대표 색상을 CSS 변수로 넣어 Tailwind brand 클래스 전체에 적용
document.documentElement.style.setProperty('--color-brand', BRAND_COLOR)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
