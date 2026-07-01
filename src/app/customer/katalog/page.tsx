'use client'
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

interface IGitar {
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
    const [gitars, setGitars] = useState<IGitar[]>([])
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('guitar')
            setGitars(res.data.data as IGitar[])
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    if (loading) return <p className="text-muted">Memuat katalog...</p>

    return (
        <div>
            <h4>Katalog Gitar</h4>
            <p className="text-muted small">Pilih gitar yang Anda inginkan dan beli sekarang.</p>

            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>Nama Gitar</td>
                        <td>Brand</td>
                        <td>Tipe</td>
                        <td>Senar</td>
                        <td>Kategori</td>
                        <td>Harga</td>
                        <td>Stok</td>
                        <td>Aksi</td>
                    </tr>
                </thead>
                <tbody>
                    {gitars.map((gitar) => (
                        <tr key={gitar.id}>
                            <td>{gitar.name}</td>
                            <td>{gitar.brand}</td>
                            <td>{gitar.type}</td>
                            <td>{gitar.strings} Senar</td>
                            <td>{gitar.category?.name}</td>
                            <td>Rp {Number(gitar.price).toLocaleString('id-ID')}</td>
                            <td>
                                <span className={`badge ${gitar.stock > 0 ? 'bg-success' : 'bg-danger'}`}>
                                    {gitar.stock > 0 ? gitar.stock : 'Habis'}
                                </span>
                            </td>
                            <td>
                                {gitar.stock > 0 ? (
                                    <Link
                                        href={`/customer/katalog/beli/${gitar.id}`}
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
