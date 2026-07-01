'use client'
import { showToast } from "@/components/toast/toast"
import { api, imageURL } from "@/lib/axios"
import React, { useEffect, useState } from "react"
import { useParams, useRouter } from "next/navigation"
import Image from "next/image"
import { IKategori } from "@/app/admin/kategori/page"
import { ISupplier } from "@/app/admin/supplier/page"

export default function EditGitarPage() {
    const { id } = useParams()
    const router = useRouter()
    const [kategoris, setKategoris] = useState<IKategori[]>([])
    const [suppliers, setSuppliers] = useState<ISupplier[]>([])

    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [brand, setBrand] = useState('')
    const [type, setType] = useState('')
    const [strings, setStrings] = useState('')
    const [price, setPrice] = useState('')
    const [stock, setStock] = useState('')
    const [idCategory, setIdCategory] = useState('')
    const [idSupplier, setIdSupplier] = useState('')
    const [image, setImage] = useState<File | null>(null)
    const [existingImageUrl, setExistingImageUrl] = useState<string | null>(null)

    const loadDropdownData = async () => {
        try {
            const resKat = await api.get('kategori')
            const resSup = await api.get('supplier')
            setKategoris(resKat.data.data as IKategori[])
            setSuppliers(resSup.data.data as ISupplier[])
        } catch (error) {
            console.log(error)
        }
    }

    const getGuitar = async () => {
        try {
            const res = await api.get(`guitar/${id}`)
            const data = res.data.data
            setName(data.name || '')
            setDescription(data.description || '')
            setBrand(data.brand || '')
            setType(data.type || '')
            setStrings(data.strings !== undefined ? String(data.strings) : '')
            setPrice(data.price !== undefined ? String(data.price) : '')
            setStock(data.stock !== undefined ? String(data.stock) : '')
            setIdCategory(data.id_kategori !== undefined ? String(data.id_kategori) : '')
            setIdSupplier(data.id_supplier !== undefined ? String(data.id_supplier) : '')
            setExistingImageUrl(data.imageUrl || null)
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal memuat data gitar', 'danger')
        }
    }

    useEffect(() => {
        const init = async () => {
            await loadDropdownData()
            if (id) {
                await getGuitar()
            }
        }
        init()
    }, [id])

    const onSubmit = async (e: React.SubmitEvent) => {
        e.preventDefault()

        const formData = new FormData()
        formData.append('name', name)
        formData.append('description', description)
        formData.append('brand', brand)
        formData.append('type', type)
        formData.append('strings', strings)
        formData.append('price', price)
        formData.append('stock', stock)
        formData.append('id_kategori', idCategory)
        formData.append('id_supplier', idSupplier)
        if (image) {
            formData.append('image', image)
        }

        try {
            const res = await api.put(`guitar/${id}`, formData)
            showToast(res.data.message, 'success')
            router.push('/admin/gitar')
        } catch (error: any) {
            showToast(error.response?.data?.message || 'Gagal menyimpan perubahan', 'danger')
        }
    }

    return (
        <>
            <h4>Edit Produk Gitar</h4>
            <div className="row mt-4">
                <div className="col-md-6">
                    <form onSubmit={onSubmit}>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Nama Gitar</label>
                            <input type="text" className="form-control" value={name} onChange={(e) => setName(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Brand / Merek</label>
                            <input type="text" className="form-control" value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Contoh: Fender, Gibson, Yamaha" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Tipe Gitar</label>
                            <input type="text" className="form-control" value={type} onChange={(e) => setType(e.target.value)} placeholder="Contoh: Stratocaster, Dreadnought, Jazz Bass" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Jumlah Senar</label>
                            <input type="number" className="form-control" value={strings} onChange={(e) => setStrings(e.target.value)} placeholder="Contoh: 6, 7, 12" required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Kategori</label>
                            <select className="form-select" value={idCategory} onChange={(e) => setIdCategory(e.target.value)} required>
                                <option value="">Pilih Kategori</option>
                                {kategoris.map(kat => (
                                    <option key={kat.id} value={kat.id}>{kat.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Supplier</label>
                            <select className="form-select" value={idSupplier} onChange={(e) => setIdSupplier(e.target.value)} required>
                                <option value="">Pilih Supplier</option>
                                {suppliers.map(sup => (
                                    <option key={sup.id} value={sup.id}>{sup.name}</option>
                                ))}
                            </select>
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Deskripsi</label>
                            <textarea className="form-control" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Harga</label>
                            <input type="number" className="form-control" value={price} onChange={(e) => setPrice(e.target.value)} required />
                        </div>
                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Jumlah Stok</label>
                            <input type="number" className="form-control" value={stock} onChange={(e) => setStock(e.target.value)} required />
                        </div>

                        <div className="mb-3">
                            <label className="form-label small fw-semibold">Foto Saat Ini</label>
                            <div className="mb-2">
                                {existingImageUrl ? (
                                    <Image
                                        src={`${imageURL}/uploads/${existingImageUrl}`}
                                        width={120}
                                        height={120}
                                        alt={name}
                                        unoptimized
                                        style={{ objectFit: 'cover', borderRadius: '6px' }}
                                    />
                                ) : (
                                    <span className="text-muted small">Tidak ada foto</span>
                                )}
                            </div>
                            <label className="form-label small fw-semibold">Upload Foto Baru (Opsional)</label>
                            <input type="file" className="form-control" accept="image/*" onChange={(e) => setImage(e.target.files?.[0] || null)} />
                        </div>

                        <div className="d-flex gap-2 mt-4">
                            <button type="submit" className="btn btn-success">Simpan Perubahan</button>
                            <button type="button" className="btn btn-secondary" onClick={() => router.push('/admin/gitar')}>Batal</button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    )
}
