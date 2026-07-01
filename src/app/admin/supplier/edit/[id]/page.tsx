'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"

export default function EditSupplierPage() {
    const { id } = useParams()
    const router = useRouter()
    const [name, setName] = useState<string>('')
    const [city, setCity] = useState<string>('')
    const [phone, setPhone] = useState<string>('')

    useEffect(() => {
        if (id) {
            getSupplier()
        }
    }, [id])

    const getSupplier = async () => {
        try {
            const res = await api.get(`supplier/${id}`)
            const data = res.data.data
            setName(data.name || '')
            setCity(data.city || '')
            setPhone(data.phone || '')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal memuat data supplier', 'danger')
        }
    }

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const res = await api.put(`supplier/${id}`, { name, city, phone })
            showToast(res.data.message, 'success')
            router.push('/admin/supplier')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal mengupdate supplier', 'danger')
        }
    }

    return (
        <div>
            <h4>Edit Supplier</h4>

            <div className="row mt-4">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Supplier</label>
                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Contoh: PT. Gitar Nusantara"
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Kota</label>
                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={city}
                                onChange={(e) => setCity(e.target.value)}
                                placeholder="Contoh: Jakarta, Bandung, Surabaya"
                            />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">No. Telepon</label>
                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Contoh: 08123456789"
                            />
                        </div>
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-primary">Simpan Perubahan</button>
                            <button type="button" className="btn btn-secondary" onClick={() => router.push('/admin/supplier')}>Batal</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
