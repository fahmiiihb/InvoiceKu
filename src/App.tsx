import {useState, useEffect} from 'react'
import type { Session } from '@supabase/supabase-js'
import { supabase } from './lib/supabase'
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import Payments from './pages/Payments'
import InvoicePages from './pages/InvoicePages'
import Login from './pages/Login'


function App() {
    const [session, setSession] = useState <Session | null>(null)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // cek session yang sudah ada
        supabase.auth.getSession().then(({ data : {session}}) => {
            setSession(session)
            setLoading(false)
        })

        // dengerin perubahan auth - login/logout otomatis update session
        const {data : {subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
            setSession(session)
        })
        return () => subscription.unsubscribe()
    }, [])

    if(loading){
        return (
            <div className='min-h-screen flex items-center justify-center text-gray-400 '>
                Memuat...
            </div>
        )
    }

    // belum logi -> tampilkan app
    if(!session){
        return <Login/>
    }

  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/payments" element={<Payments />} />
            <Route path="/invoice" element={<InvoicePages />} />
            <Route path="/login" element={<Login />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
