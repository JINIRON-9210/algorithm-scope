import { useEffect, useState } from 'react'
import Home from './pages/Home'
import AlgorithmPage from './pages/AlgorithmPage'
import { LOGO_FONT_SIZE } from './config'

const getRoute = () => window.location.hash.replace(/^#\/?/, '')

function App() {
  const [route, setRoute] = useState(getRoute)

  useEffect(() => {
    const onChange = () => {
      setRoute(getRoute())
      window.scrollTo(0, 0)
    }
    window.addEventListener('hashchange', onChange)
    return () => window.removeEventListener('hashchange', onChange)
  }, [])

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="bg-white border-b">
        <div className="max-w-5xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* 줄 높이는 글자 크기의 4/3배 (기존 text-2xl과 같은 비율) */}
          <a href="#/" className="font-bold" style={{ fontSize: LOGO_FONT_SIZE, lineHeight: 4 / 3 }}>
            Algorithm<span className="text-blue-600">Scope</span>
          </a>
          <span className="hidden sm:block text-sm text-slate-500">눈으로 배우는 알고리즘·자료구조</span>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 pt-6 pb-100">
        {route ? <AlgorithmPage key={route} id={route} /> : <Home />}
      </main>
    </div>
  )
}

export default App