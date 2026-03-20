function Sidebar() {
  return (
    <aside className="w-56 bg-white border-r border-gray-200 p-4 h-screen">
      <h2 className="text-lg font-semibold mb-6">InvoiceKu</h2>
      <nav className="flex flex-col gap-1">
        <a href="#" className="px-3 py-2 rounded-lg bg-blue-50 text-blue-700 text-sm font-medium">Dashboard</a>
        <a href="#" className="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm">Invoice</a>
        <a href="#" className="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm">Client</a>
        <a href="#" className="px-3 py-2 rounded-lg text-gray-600 hover:bg-gray-100 text-sm">Payment</a>
      </nav>
    </aside>
  )
}

export default Sidebar
