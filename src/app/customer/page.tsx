'use client'
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export default function CustomerDashboardPage() {
    const [gitars, setGitars] = useState<any[]>([])
    const [transactions, setTransactions] = useState<any[]>([])

    useEffect(() => {
        fetchData()
    }, [])

    const getUserFromCookie = () => {
        const match = document.cookie.match(/user=([^;]+)/)
        if (match) {
            try { return JSON.parse(decodeURIComponent(match[1])) } catch { return null }
        }
        return null
    }

    const fetchData = async () => {
        try {
            const gitarRes = await api.get('guitar')
            setGitars((gitarRes.data.data || []).slice(0, 5))

            const user = getUserFromCookie()
            if (user) {
                const trxRes = await api.get(`transaction/user/${user.id_user}`)
                setTransactions((trxRes.data.data || []).slice(0, 5))
            }
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <h4>Selamat Datang</h4>
            <p className="text-muted small">Gunakan menu di samping untuk menjelajahi katalog gitar atau melihat riwayat transaksi Anda.</p>

            {/* Gitar Terbaru */}
            <div className="card border-0 shadow-sm mt-4">
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                    <span className="fw-semibold small">Gitar Terbaru</span>
                    <Link href="/customer/katalog" className="btn btn-success btn-sm">Lihat Semua</Link>
                </div>
                <div className="card-body p-0">
                    <table className="table table-striped table-hover mb-0">
                        <thead>
                            <tr>
                                <td>Nama</td>
                                <td>Brand</td>
                                <td>Tipe</td>
                                <td>Harga</td>
                                <td>Stok</td>
                                <td>Aksi</td>
                            </tr>
                        </thead>
                        <tbody>
                            {gitars.length === 0 ? (
                                <tr><td colSpan={6} className="text-muted text-center">Belum ada data gitar.</td></tr>
                            ) : gitars.map((g: any) => (
                                <tr key={g.id}>
                                    <td>{g.name}</td>
                                    <td>{g.brand}</td>
                                    <td>{g.type}</td>
                                    <td>Rp {Number(g.price).toLocaleString('id-ID')}</td>
                                    <td>
                                        <span className={`badge ${g.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                                            {g.stock > 0 ? g.stock : 'Habis'}
                                        </span>
                                    </td>
                                    <td>
                                        {g.stock > 0 ? (
                                            <Link href={`/customer/katalog/beli/${g.id}`} className="btn btn-success btn-sm">Beli</Link>
                                        ) : (
                                            <button className="btn btn-secondary btn-sm" disabled>Habis</button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Transaksi Terakhir */}
            <div className="card border-0 shadow-sm mt-4">
                <div className="card-header bg-white d-flex justify-content-between align-items-center">
                    <span className="fw-semibold small">Transaksi Terakhir Saya</span>
                    <Link href="/customer/transaksi" className="btn btn-primary btn-sm">Lihat Semua</Link>
                </div>
                <div className="card-body p-0">
                    <table className="table table-striped table-hover mb-0">
                        <thead>
                            <tr>
                                <td>ID</td>
                                <td>Tanggal</td>
                                <td>Item</td>
                                <td>Total</td>
                                <td>Status</td>
                            </tr>
                        </thead>
                        <tbody>
                            {transactions.length === 0 ? (
                                <tr><td colSpan={5} className="text-muted text-center">Belum ada transaksi.</td></tr>
                            ) : transactions.map((trx: any) => (
                                <tr key={trx.id}>
                                    <td>#{trx.id}</td>
                                    <td>{new Date(trx.createdAt).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}</td>
                                    <td>
                                        {trx.items?.map((item: any) => (
                                            <div key={item.id} className="small">
                                                {item.guitar?.name} x{item.quantity}
                                            </div>
                                        ))}
                                    </td>
                                    <td>Rp {Number(trx.totalPrice).toLocaleString('id-ID')}</td>
                                    <td>
                                        <span className={`badge ${trx.status === 'pending' ? 'bg-warning text-dark' : trx.status === 'paid' ? 'bg-success' : 'bg-secondary'}`}>
                                            {trx.status}
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </>
    )
}
