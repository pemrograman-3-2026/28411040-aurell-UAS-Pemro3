'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import React, { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateSupplierPage() {
    const router = useRouter()
    const [name, setName] = useState<string>('')
    const [city, setCity] = useState<string>('')
    const [phone, setPhone] = useState<string>('')

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const res = await api.post('supplier', { name, city, phone })
            showToast(res.data.message, 'success')
            router.push('/admin/supplier')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal menambah', 'danger')
        }
    }

    return (
        <div>
            <h4>Tambah Supplier</h4>

            <div className="row">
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
                        <button type="submit" className="btn btn-primary">Simpan</button>
                    </form>
                </div>
            </div>
        </div>
    )
}
