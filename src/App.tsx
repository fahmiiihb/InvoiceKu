import Sidebar from "./components/Sidebar"
import Dashboard from "./pages/Dashboard"

function App() {
  
  return (
    <div className="flex h-screen bg-red-100">
        <Sidebar/>
        <main className="flex-1 overflow-auto">
            <Dashboard/>
        </main>
    </div>
  )
}

export default App
