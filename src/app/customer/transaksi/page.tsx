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
    items: ITransactionItem[]
}

const statusBadge: Record<string, string> = {
    pending: 'bg-warning text-dark',
    paid: 'bg-success',
    cancelled: 'bg-danger',
    shipped: 'bg-info',
    delivered: 'bg-primary',
}

export default function TransaksiPage() {
    const [transactions, setTransactions] = useState<ITransaction[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getUserAndFetch()
    }, [])

    const getUserFromCookie = () => {
        const match = document.cookie.match(/user=([^;]+)/)
        if (match) {
            try { return JSON.parse(decodeURIComponent(match[1])) } catch { return null }
        }
        return null
    }

    const getUserAndFetch = async () => {
        const user = getUserFromCookie()
        if (!user) return setLoading(false)
        try {
            const res = await api.get(`transaction/user/${user.id_user}`)
            setTransactions(res.data.data as ITransaction[])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <p className="text-muted">Memuat transaksi...</p>

    return (
        <div>
            <h4>Transaksi Saya</h4>
            <p className="text-muted small">Riwayat pembelian gitar Anda.</p>

            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>ID Transaksi</td>
                        <td>Tanggal</td>
                        <td>Daftar Gitar</td>
                        <td>Total Harga</td>
                        <td>Status</td>
                    </tr>
                </thead>
                <tbody>
                    {transactions.length === 0 ? (
                        <tr><td colSpan={5} className="text-center text-muted py-3">Belum ada transaksi.</td></tr>
                    ) : transactions.map((trx) => (
                        <tr key={trx.id}>
                            <td>#{trx.id}</td>
                            <td>{new Date(trx.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' })}</td>
                            <td>
                                {trx.items.map((item) => (
                                    <div key={item.id}>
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
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
