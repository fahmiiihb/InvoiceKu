import { NavLink } from 'react-router-dom'
import { supabase } from '../lib/supabase'

function Sidebar() {
    async function handleLogout(){
        await supabase.auth.signOut()
    }
  return (
    <aside className="w-56 bg-white border-r border-gray-200 p-4 h-screen">
      <h2 className="text-lg font-semibold mb-6">InvoiceKu</h2>
      <nav className="flex flex-col gap-1">
        <NavLink
          to="/"
          end
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg text-sm font-medium ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Dashboard
        </NavLink>
        <NavLink
          to="/clients"
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg text-sm font-medium ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Client
        </NavLink>
        <NavLink
          to="/payments"
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg text-sm font-medium ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Payments
        </NavLink>
        <NavLink
          to="/invoice"
          className={({ isActive }) =>
            `px-3 py-2 rounded-lg text-sm font-medium ${
              isActive
                ? 'bg-blue-50 text-blue-700'
                : 'text-gray-600 hover:bg-gray-100'
            }`
          }
        >
          Invoice
        </NavLink>
      </nav>

      {/* navigasi Logout */}
      <button onClick={handleLogout} className='px-3 py-2 rounded-lg text-sm text-red-00 hover:bg-red-50 text-left'>
        Logout
      </button>
    </aside>
  )
}

export default Sidebar
