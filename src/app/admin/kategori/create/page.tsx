'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import React, { useState } from "react"
import { useRouter } from "next/navigation"

export default function CreateKategoriPage() {
    const [name, setName] = useState<string>('')
    const router = useRouter()

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault();
        try {
            const res = await api.post('kategori', { name });
            showToast(res.data.message, 'success');
            router.push('/admin/kategori')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal menambah', 'danger');
        }
    }

    return (
        <div>
            <h4>Tambah Kategori Gitar</h4>

            <div className="row">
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
                        <button type="submit" className="btn btn-primary">Simpan</button>
                    </form>
                </div>
            </div>
        </div>
    )
}