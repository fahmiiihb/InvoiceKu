import { useState } from 'react'
import Badge from '../components/Badge'

interface Invoice {
  id: number
  client: string
  amount: number
  status: 'green' | 'yellow' | 'red'
  statusLabel: string
}

function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([
    {
      id: 1,
      client: 'PT Maju Bersama',
      amount: 3500000,
      status: 'green',
      statusLabel: 'Lunas',
    },
    {
      id: 2,
      client: 'Toko Sinar Jaya',
      amount: 1000000,
      status: 'yellow',
      statusLabel: 'Menunggu',
    },
    {
      id: 3,
      client: 'CV Berkah Abadi',
      amount: 2100000,
      status: 'red',
      statusLabel: 'Terlambat',
    },
  ])

  const [namaKlien, setNamaKlien] = useState('')
  const [jumlah, setJumlah] = useState('')
  const [showForm, setShowForm] = useState(false)
  const [nextId, setNextId] = useState(4)
  const [activeBadgeId, setActiveBadgeId] = useState<number | null>(null)

  function tambahInvoice() {
    if (!namaKlien || !jumlah) {
      return
    }

    const baru: Invoice = {
      id: nextId,
      client: namaKlien,
      amount: Number(jumlah),
      status: 'yellow',
      statusLabel: 'Menunggu',
    }
    setInvoices([...invoices, baru])
    setNextId(nextId + 1)

    // reset form
    setNamaKlien('')
    setJumlah('')
    setShowForm(false)
  }

  function ubahStatus(
    id: number,
    status: 'green' | 'red' | 'yellow',
    statusLabel: string
  ) {
    setInvoices(
      invoices.map((invoice) => {
        if (invoice.id === id) {
          return { ...invoice, status, statusLabel }
        }
        return invoice
      })
    )
    setActiveBadgeId(null)
  }

  function hapusInvoice(id: number) {
    setInvoices(invoices.filter((invoice) => invoice.id !== id))
  }

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-xl font-semibold ">Dashboard</h1>
        <button
          onClick={() => setShowForm(!showForm)}
          className="px-4 py-2 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
        >
          {showForm ? 'Batal' : '+ Tambah Invoice'}
        </button>
      </div>

      {/* Form Tambah Invoice */}
      {showForm && (
        <div className="bg-white rounded-xl border border-gray-200 p-4 mb-4 flex gap-3 items-end">
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500">Nama Klien</label>
            <input
              type="text"
              value={namaKlien}
              onChange={(e) => setNamaKlien(e.target.value)}
              placeholder="contoh: PT Maju Bersama"
              className="border border-gray-500 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="flex flex-col gap-1">
            <label className="text-xs text-gray-500">Jumlah (Rp)</label>
            <input
              type="number"
              value={jumlah}
              onChange={(e) => setJumlah(e.target.value)}
              placeholder="contoh:1500000"
              className="border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={tambahInvoice}
            className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
          >
            Simpan
          </button>
        </div>
      )}

      {/* Tabel Invoice */}
      <div className="bg-white rounded-xl border border-gray-200 ">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="text-left px-4 py-3 text-gray-600 font-medium rounded-tl-xl">
                Klien
              </th>
              <th className="text-left px-4 py-3 text-gray-600 font-medium text-base">
                Jumlah
              </th>
              <th className="text-left px-4 py-3 text-gray-600 font-medium text-base">
                Status
              </th>
              <th className="text-left px-4 py-3 text-gray-600 font-medium rounded-tr-xl">
                Aksi
              </th>
            </tr>
          </thead>
          <tbody>
            {invoices.map((invoice) => (
              <tr
                key={invoice.id}
                className="border-b border-gray-100 last:border-0"
              >
                <td className="px-4 py-3">{invoice.client}</td>
                <td className="px-4 py-3">
                  {invoice.amount.toLocaleString('id-ID')}
                </td>
                <td
                  className="px-4 py-3 cursor-pointer relative"
                  onClick={(e) => {
                    e.stopPropagation()
                    setActiveBadgeId(
                      activeBadgeId === invoice.id ? null : invoice.id
                    )
                  }}
                >
                  <Badge label={invoice.statusLabel} color={invoice.status} />
                  {activeBadgeId === invoice.id && (
                    <div className="absolute bg-white border border-gray-200 rounded-lg shadow-md p-3 flex flex-col gap-3 mt-1 z-10">
                      <div
                        onClick={(e) => {
                          e.stopPropagation()
                          ubahStatus(invoice.id, 'green', 'Lunas')
                        }}
                      >
                        <Badge label="Lunas" color="green" />
                      </div>
                      <div
                        onClick={(e) => {
                          e.stopPropagation()
                          ubahStatus(invoice.id, 'red', 'Terlambat')
                        }}
                      >
                        <Badge label="Terlambat" color="red" />
                      </div>
                      <div
                        onClick={(e) => {
                          e.stopPropagation()
                          ubahStatus(invoice.id, 'yellow', 'Menunggu')
                        }}
                      >
                        <Badge label="Menunggu" color="yellow" />
                      </div>
                    </div>
                  )}
                </td>
                <td className="rounded-tl-xl">
                  <button
                    className="px-4 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700 text-sm"
                    onClick={() => hapusInvoice(invoice.id)}
                  >
                    Hapus
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}

export default Dashboard
