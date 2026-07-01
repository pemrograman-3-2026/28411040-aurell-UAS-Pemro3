'use client'
import { api } from "@/lib/axios"
import { useEffect, useState } from "react"

export default function AdminDashboardPage() {
    const [totalGitar, setTotalGitar] = useState(0)
    const [totalKategori, setTotalKategori] = useState(0)
    const [totalSupplier, setTotalSupplier] = useState(0)
    const [totalTransaksi, setTotalTransaksi] = useState(0)
    const [stokMenipis, setStokMenipis] = useState<any[]>([])
    const [transaksiTerbaru, setTransaksiTerbaru] = useState<any[]>([])

    useEffect(() => {
        fetchData()
    }, [])

    const fetchData = async () => {
        try {
            const [gitarRes, kategoriRes, supplierRes, transaksiRes] = await Promise.all([
                api.get('guitar'),
                api.get('kategori'),
                api.get('supplier'),
                api.get('transaction'),
            ])
            const gitars = gitarRes.data.data || []
            const transaksis = transaksiRes.data.data || []

            setTotalGitar(gitars.length)
            setTotalKategori((kategoriRes.data.data || []).length)
            setTotalSupplier((supplierRes.data.data || []).length)
            setTotalTransaksi(transaksis.length)
            setStokMenipis(gitars.filter((g: any) => g.stock <= 5))
            setTransaksiTerbaru(transaksis.slice(0, 5))
        } catch (error) {
            console.log(error)
        }
    }

    return (
        <>
            <h4>Admin Dashboard</h4>
            <p className="text-muted small">Ringkasan data toko gitar Anda.</p>

            {/* Summary Cards */}
            <div className="row g-3 mt-2">
                <div className="col-md-3 col-sm-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Total Gitar</p>
                            <h3 className="fw-bold mb-0">{totalGitar}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Total Kategori</p>
                            <h3 className="fw-bold mb-0">{totalKategori}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Total Supplier</p>
                            <h3 className="fw-bold mb-0">{totalSupplier}</h3>
                        </div>
                    </div>
                </div>
                <div className="col-md-3 col-sm-6">
                    <div className="card border-0 shadow-sm">
                        <div className="card-body">
                            <p className="text-muted small mb-1">Total Transaksi</p>
                            <h3 className="fw-bold mb-0">{totalTransaksi}</h3>
                        </div>
                    </div>
                </div>
            </div>

            <div className="row g-3 mt-3">
                {/* Stok Menipis */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white fw-semibold small">Stok Menipis (≤ 5)</div>
                        <div className="card-body p-0">
                            {stokMenipis.length === 0 ? (
                                <p className="text-muted small p-3 mb-0">Semua stok aman.</p>
                            ) : (
                                <table className="table table-sm mb-0">
                                    <thead>
                                        <tr>
                                            <td className="small fw-semibold">Nama</td>
                                            <td className="small fw-semibold">Brand</td>
                                            <td className="small fw-semibold">Stok</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {stokMenipis.map((g: any) => (
                                            <tr key={g.id}>
                                                <td className="small">{g.name}</td>
                                                <td className="small">{g.brand}</td>
                                                <td>
                                                    <span className={`badge ${g.stock === 0 ? 'bg-danger' : 'bg-warning text-dark'}`}>
                                                        {g.stock}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>

                {/* Transaksi Terbaru */}
                <div className="col-md-6">
                    <div className="card border-0 shadow-sm h-100">
                        <div className="card-header bg-white fw-semibold small">Transaksi Terbaru</div>
                        <div className="card-body p-0">
                            {transaksiTerbaru.length === 0 ? (
                                <p className="text-muted small p-3 mb-0">Belum ada transaksi.</p>
                            ) : (
                                <table className="table table-sm mb-0">
                                    <thead>
                                        <tr>
                                            <td className="small fw-semibold">ID</td>
                                            <td className="small fw-semibold">User</td>
                                            <td className="small fw-semibold">Total</td>
                                            <td className="small fw-semibold">Status</td>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {transaksiTerbaru.map((trx: any) => (
                                            <tr key={trx.id}>
                                                <td className="small">#{trx.id}</td>
                                                <td className="small">{trx.user?.name || '-'}</td>
                                                <td className="small">Rp {Number(trx.totalPrice).toLocaleString('id-ID')}</td>
                                                <td>
                                                    <span className={`badge ${trx.status === 'pending' ? 'bg-warning text-dark' : trx.status === 'paid' ? 'bg-success' : 'bg-secondary'}`}>
                                                        {trx.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}