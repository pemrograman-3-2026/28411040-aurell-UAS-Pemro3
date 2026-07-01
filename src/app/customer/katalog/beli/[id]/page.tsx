'use client'
import { showToast } from "@/components/toast/toast"
import { api, imageURL } from "@/lib/axios"
import Image from "next/image"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

interface IKopi {
    id: number
    name: string
    brand: string
    type: string
    strings: number
    price: number
    stock: number
    imageUrl?: string
    category: { id: number; name: string }
    supplier: { id: number; name: string }
}

export default function BeliKopiPage() {
    const { id } = useParams()
    const router = useRouter()
    const [kopi, setKopi] = useState<IKopi | null>(null)
    const [quantity, setQuantity] = useState(1)
    const [loading, setLoading] = useState(true)
    const [submitting, setSubmitting] = useState(false)

    useEffect(() => {
        getKopi()
    }, [])

    const getKopi = async () => {
        try {
            const res = await api.get(`kopi/${id}`)
            setKopi(res.data.data as IKopi)
        } catch (error) {
            console.log(error)
        } finally {
            setLoading(false)
        }
    }

    const getUserFromCookie = () => {
        const match = document.cookie.match(/user=([^;]+)/)
        if (match) {
            try { return JSON.parse(decodeURIComponent(match[1])) } catch { return null }
        }
        return null
    }

    const onBeli = async (e: React.SubmitEvent) => {
        e.preventDefault()
        const user = getUserFromCookie()
        if (!user) {
            showToast('Sesi tidak valid, silakan login kembali', 'danger')
            return
        }

        setSubmitting(true)
        try {
            const res = await api.post('transaction', {
                id_user: user.id_user,
                items: [{ id_kopi: kopi!.id, quantity }]
            })
            showToast(res.data.message, 'success')
            router.push('/customer/transaksi')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal melakukan pembelian', 'danger')
        } finally {
            setSubmitting(false)
        }
    }

    if (loading) return <p className="text-muted">Memuat data kopi...</p>
    if (!kopi) return <p className="text-danger">Kopi tidak ditemukan.</p>

    const subtotal = kopi.price * quantity

    return (
        <div>
            <h4>Beli Kopi</h4>

            <div className="row mt-3 g-4">
                <div className="col-md-5">
                    {kopi.imageUrl ? (
                        <Image
                            src={kopi.imageUrl.startsWith('http') ? kopi.imageUrl : `${imageURL}/uploads/${kopi.imageUrl}`}
                            alt={kopi.name}
                            width={400}
                            height={300}
                            unoptimized
                            style={{ objectFit: 'cover', borderRadius: '12px', width: '100%', height: '300px' }}
                        />
                    ) : (
                        <div
                            className="d-flex align-items-center justify-content-center bg-secondary text-white"
                            style={{ height: '300px', borderRadius: '12px', fontSize: '4rem' }}
                        >
                        </div>
                    )}
                </div>

                <div className="col-md-7">
                    <h5 className="fw-bold">{kopi.name}</h5>
                    <p className="text-muted mb-1">{kopi.brand} • {kopi.type}</p>
                    <p className="text-muted small mb-1">{kopi.strings} Gram</p>
                    <p className="text-muted small mb-2">Kategori: {kopi.category?.name}</p>
                    <h4 className="text-success fw-bold mb-3">Rp {Number(kopi.price).toLocaleString('id-ID')}</h4>
                    <p className="small text-muted mb-3">Stok tersedia: <strong>{kopi.stock}</strong></p>

                    <form onSubmit={onBeli}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Jumlah</label>
                            <input
                                type="number"
                                className="form-control"
                                value={quantity}
                                min={1}
                                max={kopi.stock}
                                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                required
                            />
                        </div>
                        <div className="mb-3 p-3 bg-light rounded">
                            <div className="d-flex justify-content-between">
                                <span className="text-muted">Subtotal:</span>
                                <span className="fw-bold text-success fs-5">Rp {subtotal.toLocaleString('id-ID')}</span>
                            </div>
                        </div>
                        <div className="d-flex gap-2">
                            <button
                                type="button"
                                className="btn btn-secondary"
                                onClick={() => router.back()}
                            >
                                Kembali
                            </button>
                            <button
                                type="submit"
                                className="btn text-white flex-grow-1"
                                style={{ background: "#6f4e37" }}
                                disabled={submitting}
                            >
                                {submitting ? 'Memproses...' : 'Konfirmasi Pembelian'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
