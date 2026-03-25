import { useState } from 'react'
import Badge from './Badge'

interface Invoice {
  id: string
  client: string
  amount: number
  status:  'green' | 'yellow' | 'red'
  statusLabel: string
}

interface InvoiceTableProps {
  invoices: Invoice[]
  onUbahStatus: (
    id: string,
    status:  | 'green' | 'yellow' | 'red',
    statusLabel: string
  ) => void
  onHapus: (id: string) => void
}

function InvoiceTable({ invoices, onUbahStatus, onHapus }: InvoiceTableProps) {
  const [activeBadgeId, setActiveBadgeId] = useState<string | null>(null)

  return (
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
                        onUbahStatus(invoice.id, 'green', 'Lunas')
                        setActiveBadgeId(null)
                      }}
                    >
                      <Badge label="Lunas" color="green" />
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                        onUbahStatus(invoice.id, 'red', 'Terlambat')
                        setActiveBadgeId(null)
                      }}
                    >
                      <Badge label="Terlambat" color="red" />
                    </div>
                    <div
                      onClick={(e) => {
                        e.stopPropagation()
                        onUbahStatus(invoice.id, 'yellow', 'Menunggu')
                        setActiveBadgeId(null)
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
                  onClick={() => onHapus(invoice.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default InvoiceTable
