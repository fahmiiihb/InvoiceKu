import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'
import Payments from './pages/Payments'
import InvoicePages from './pages/InvoicePages'

function App() {
  return (
    <BrowserRouter>
      <div className="flex h-screen bg-gray-100">
        <Sidebar />
        <main className="flex-1 overflow-auto">
          <Routes>
            <Route path='/' element={<Dashboard/>}/>
            <Route path='/clients' element={<Clients/>}/>
            <Route path='/payments' element={<Payments/>}/>
            <Route path='/invoice' element={<InvoicePages/>}/>

          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
