import { useState } from 'react'

interface invoiceFormProps {
  onTambah: (namaKlien: string, jumlah: string) => void
  onBatal: () => void
}

function InvoiceForm({ onTambah, onBatal }: invoiceFormProps) {
  const [namaKlien, setNamaKlien] = useState('')
  const [jumlah, setJumlah] = useState('')

  function handleSimpan() {
    if (!namaKlien || !jumlah) {
      return
    }
    onTambah(namaKlien, jumlah)
    setNamaKlien('')
    setJumlah('')
  }

  return (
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
        onClick={handleSimpan}
        className="px-4 py-2 bg-green-600 text-white text-sm rounded-lg hover:bg-green-700"
      >
        Simpan
      </button>
      <button
        onClick={onBatal}
        className="px-4 py-2 bg-gray-100 text-gray-600 text-sm rounded-lg hover:bg-gray-200 "
      >
        Batak
      </button>
    </div>
  )
}

export default InvoiceForm
