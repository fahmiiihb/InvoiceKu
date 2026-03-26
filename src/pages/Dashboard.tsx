import { useEffect, useState } from 'react'
import InvoiceForm from '../components/InvoiceForm'
import InvoiceTable from '../components/InvoiceTable'
import type { Invoice } from '../types'
import { supabase } from '../lib/supabase'

function Dashboard() {
  const [invoices, setInvoices] = useState<Invoice[]>([])
  const [showForm, setShowForm] = useState(false)
  const [loading, setLoading] = useState(true)

  // fetch data dari Supabase saat pertama kali halaman dibuka

  useEffect(() => {
    async function fetchInvoices() {
        setLoading(true)

        const { data, error } = await supabase
          .from('invoices')
          .select('*')
          .order('created_at', { ascending: false })
    
        if (error) {
          console.error('Error:', error)
        } else {
          setInvoices(
            data.map((item) => ({
              id: item.id,
              client: item.client,
              amount: item.amount,
              status: item.status,
              statusLabel: item.status_label,
            }))
          )
        }
        setLoading(false)
      }
      fetchInvoices()
  }, [])

  async function tambahInvoice(namaKlien: string, jumlah: string) {
    const {data:{user}} = await supabase.auth.getUser()
    const { data,error } = await supabase.from('invoices').insert({
      client: namaKlien,
      amount: Number(jumlah),
      status: 'yellow',
      status_label: 'Menunggu',
      user_id : user?.id,
    })
    .select()
    .single()


    if (error) {
      console.error('Error:', error)
    } else {
      setInvoices([{
        id : data.id,
        client : data.client,
        amount : data.amount,
        status : data.status,
        statusLabel : data.status_label,

      }, ...invoices]) 
      setShowForm(false)
    }
  }

  async function ubahStatus(
    id: string,
    status: 'green' | 'red' | 'yellow',
    statusLabel: string
  ) {
    const { error } = await supabase
      .from('invoices')
      .update({ status, status_label: statusLabel })
      .eq('id', id)

    if (error) {
      console.error('Error', error)
    } else {
      setInvoices(invoices.map((invoice) => invoice.id === id ? {...invoice, status, statusLabel} : invoice))
    }
  }

  async function hapusInvoice(id: string) {
    const { error } = await supabase.from('invoices').delete().eq('id', id)
    if (error) {
      console.error('Error:', error)
    } else {
        setInvoices(invoices.filter((invoice) => invoice.id !== id))
    }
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

      {loading ? (
        <div className="text-center py-12 text-gray-400">Memuat Data...</div>
      ) : (
        <InvoiceTable
          invoices={invoices}
          onHapus={hapusInvoice}
          onUbahStatus={ubahStatus}
        />
      )}

      {/* Tabel Invoice */}
    </div>
  )
}

export default Dashboard
