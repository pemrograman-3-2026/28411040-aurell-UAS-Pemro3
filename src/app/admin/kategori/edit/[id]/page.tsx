'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"

export default function EditKategoriPage() {
    const { id } = useParams()
    const [name, setName] = useState<string>('')
    const router = useRouter()

    useEffect(() => {
        if (id) {
            getKategori()
        }
    }, [id])

    const getKategori = async () => {
        try {
            const res = await api.get(`kategori/${id}`)
            setName(res.data.data.name)
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal memuat data kategori', 'danger')
        }
    }

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()
        try {
            const res = await api.put(`kategori/${id}`, { name })
            showToast(res.data.message, 'success')
            router.push('/admin/kategori')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal mengupdate kategori', 'danger')
        }
    }

    return (
        <div>
            <h4>Edit Kategori Gitar</h4>

            <div className="row mt-4">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Kategori</label>
                            <input
                                type="text"
                                className="form-control form-control-sm py-2"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Contoh: Akustik, Elektrik, Bass"
                                required
                            />
                        </div>
                        <div className="d-flex gap-2">
                            <button type="submit" className="btn btn-primary">Simpan Perubahan</button>
                            <button type="button" className="btn btn-secondary" onClick={() => router.push('/admin/kategori')}>Batal</button>
                        </div>
                    </form>
                </div>
            </div>
        </div>
    )
}
