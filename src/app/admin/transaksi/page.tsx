'use client'
import { api } from "@/lib/axios"
import { showToast } from "@/components/toast/toast"
import { useEffect, useState } from "react"

interface ITransactionItem {
    id: number
    quantity: number
    price: number
    subtotal: number
    guitar: {
        id: number
        name: string
        brand: string
    }
}

interface ITransaction {
    id: number
    totalPrice: number
    status: string
    createdAt: string
    user: {
        id: number
        name: string
        email: string
    }
    items: ITransactionItem[]
}

const statusBadge: Record<string, string> = {
    pending: 'bg-warning text-dark',
    paid: 'bg-success',
    cancelled: 'bg-danger',
    shipped: 'bg-info',
    delivered: 'bg-primary',
}

export default function AdminTransaksiPage() {
    const [transactions, setTransactions] = useState<ITransaction[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getTransactions()
    }, [])

    const getTransactions = async () => {
        try {
            const res = await api.get('transaction')
            setTransactions(res.data.data as ITransaction[])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const updateStatus = async (id: number, status: string) => {
        try {
            const res = await api.put(`transaction/${id}`, { status })
            showToast(res.data.message, 'success')
            getTransactions()
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal update status', 'danger')
        }
    }

    if (loading) return <p className="text-muted">Memuat transaksi...</p>

    return (
        <div>
            <h4>Data Transaksi</h4>
            <p className="text-muted small">Kelola seluruh transaksi customer di toko gitar.</p>

            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Customer</td>
                        <td>Tanggal</td>
                        <td>Daftar Gitar</td>
                        <td>Total Harga</td>
                        <td>Status</td>
                        <td>Ubah Status</td>
                    </tr>
                </thead>
                <tbody>
                    {transactions.length === 0 ? (
                        <tr><td colSpan={7} className="text-center text-muted py-3">Belum ada transaksi.</td></tr>
                    ) : transactions.map((trx) => (
                        <tr key={trx.id}>
                            <td>#{trx.id}</td>
                            <td>
                                <div><strong>{trx.user?.name}</strong></div>
                                <div className="text-muted small">{trx.user?.email}</div>
                            </td>
                            <td>{new Date(trx.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                            <td>
                                {trx.items?.map((item) => (
                                    <div key={item.id} className="small">
                                        {item.guitar?.name} ({item.guitar?.brand}) x {item.quantity}
                                    </div>
                                ))}
                            </td>
                            <td>Rp {Number(trx.totalPrice).toLocaleString('id-ID')}</td>
                            <td>
                                <span className={`badge ${statusBadge[trx.status] ?? 'bg-secondary'}`}>
                                    {trx.status}
                                </span>
                            </td>
                            <td>
                                <select
                                    className="form-select form-select-sm"
                                    value={trx.status}
                                    onChange={(e) => updateStatus(trx.id, e.target.value)}
                                    style={{ width: '130px' }}
                                >
                                    <option value="pending">Pending</option>
                                    <option value="paid">Paid</option>
                                    <option value="shipped">Shipped</option>
                                    <option value="delivered">Delivered</option>
                                    <option value="cancelled">Cancelled</option>
                                </select>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
