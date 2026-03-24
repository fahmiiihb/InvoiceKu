import { useState } from 'react'
import InvoiceForm from '../components/InvoiceForm'
import InvoiceTable from '../components/InvoiceTable'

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

  const [showForm, setShowForm] = useState(false)
  const [nextId, setNextId] = useState(4)

  function tambahInvoice(namaKlien: string, jumlah: string) {
    setInvoices([
      ...invoices,
      {
        id: nextId,
        client: namaKlien,
        amount: Number(jumlah),
        status: 'yellow',
        statusLabel: 'Menunggu',
      },
    ])
    setNextId(nextId + 1)
    setShowForm(false)
  }

  function ubahStatus(
    id: number,
    status: 'green' | 'red' | 'yellow',
    statusLabel: string
  ) {
    setInvoices(
      invoices.map((invoice) =>
        invoice.id === id ? { ...invoice, status, statusLabel } : invoice
      )
    )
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
        <InvoiceForm
          onTambah={tambahInvoice}
          onBatal={() => setShowForm(false)}
        />
      )}

      {/* Tabel Invoice */}
      <InvoiceTable
        invoices={invoices}
        onHapus={hapusInvoice}
        onUbahStatus={ubahStatus}
      />
    </div>
  )
}

export default Dashboard
