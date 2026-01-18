import { useState } from 'react'
import AppRoutes from './routes/AppRoutes'
import Header from './components/common/Header'

function App() {

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <AppRoutes />
      </main>
    </div>
  )
}

export default App
