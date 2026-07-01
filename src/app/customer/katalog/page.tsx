'use client'
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

interface IKopi {
    id: number
    name: string
    brand: string
    type: string
    strings: number
    price: number
    stock: number
    category: { id: number; name: string }
}

export default function KatalogPage() {
    const [kopis, setKopis] = useState<IKopi[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('kopi')
            setKopis(res.data.data as IKopi[])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <p className="text-muted">Memuat katalog...</p>

    return (
        <div>
            <h4>Katalog Kopi</h4>
            <p className="text-muted small">Pilih kopi yang Anda inginkan dan beli sekarang.</p>

            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>Nama Kopi</td>
                        <td>Brand</td>
                        <td>Jenis</td>
                        <td>Berat</td>
                        <td>Kategori</td>
                        <td>Harga</td>
                        <td>Stok</td>
                        <td>Aksi</td>
                    </tr>
                </thead>
                <tbody>
                    {kopis.map((kopi) => (
                        <tr key={kopi.id}>
                            <td>{kopi.name}</td>
                            <td>{kopi.brand}</td>
                            <td>{kopi.type}</td>
                            <td>{kopi.strings} Gram</td>
                            <td>{kopi.category?.name}</td>
                            <td>Rp {Number(kopi.price).toLocaleString('id-ID')}</td>
                            <td>
                                <span className={`badge ${kopi.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                                    {kopi.stock > 0 ? kopi.stock : 'Habis'}
                                </span>
                            </td>
                            <td>
                                {kopi.stock > 0 ? (
                                    <Link
                                        href={`/customer/katalog/beli/${kopi.id}`}
                                        className="btn btn-success btn-sm"
                                    >
                                        Beli
                                    </Link>
                                ) : (
                                    <button className="btn btn-secondary btn-sm" disabled>Habis</button>
                                )}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}
