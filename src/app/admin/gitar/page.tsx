'use client'
import { api, imageURL } from "@/lib/axios";
import Link from "next/link";
import { useEffect, useState } from "react";
import { IKategori } from "../kategori/page";
import { showToast } from "@/components/toast/toast";
import Image from "next/image";

export interface ISupplier {
    id: number
    name: string
    city?: string
    phone?: string
}

interface IGitar {
    id: number
    name: string
    description?: string
    brand: string
    type: string
    strings: number
    price: number
    stock: number
    imageUrl?: string
    id_category: number
    id_supplier: number
    category: IKategori
    supplier: ISupplier
}

export default function AdminGitarPage() {
    const [gitars, setGitars] = useState<IGitar[]>([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('guitar')
            setGitars(res.data.data as IGitar[])
        } catch (error) {
            console.log(error)
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Yakin ingin menghapus gitar ini?')
        if (isAgree) {
            try {
                const res = await api.delete(`guitar/${id}`);
                showToast(res.data.message, 'success');
                getData()
            } catch (error: any) {
                showToast(error.response?.data?.message || 'Gagal menghapus', 'danger');
            }
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Gitar</h4>
                <Link href={'/admin/gitar/create'}>
                    <button type="button" className="btn btn-success">Tambah Gitar</button>
                </Link>
            </div>

            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>Nama</td>
                        <td>Brand</td>
                        <td>Tipe</td>
                        <td>Senar</td>
                        <td>Kategori</td>
                        <td>Supplier</td>
                        <td>Harga</td>
                        <td>Stok</td>
                        <td>Gambar</td>
                        <td>Aksi</td>
                    </tr>
                </thead>
                <tbody>
                    {gitars.map((item) => {
                        return (
                            <tr key={item.id}>
                                <td>{item.name}</td>
                                <td>{item.brand}</td>
                                <td>{item.type}</td>
                                <td>{item.strings} Senar</td>
                                <td>{item.category?.name}</td>
                                <td>{item.supplier?.name}</td>
                                <td>Rp {Number(item.price).toLocaleString()}</td>
                                <td>{item.stock}</td>
                                <td>
                                    {item.imageUrl ? (
                                        <Image
                                            src={item.imageUrl.startsWith('http') ? item.imageUrl : `${imageURL}/uploads/${item.imageUrl}`}
                                            width={80}
                                            height={80}
                                            alt={item.name}
                                            unoptimized
                                            style={{ objectFit: 'cover', borderRadius: '6px' }}
                                        />
                                    ) : '-'}
                                </td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/gitar/edit/${item.id}`}>
                                            <button type="button" className="btn btn-primary btn-sm">Edit</button>
                                        </Link>
                                        <button onClick={() => deleteData(item.id)} type="button" className="btn btn-danger btn-sm">Delete</button>
                                    </div>
                                </td>
                            </tr>
                        )
                    })}
                </tbody>
            </table>
        </div>
    )
}