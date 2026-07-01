'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface IKategori {
    id: number
    name: string
}

export default function KategoriPage() {
    const [data, setData] = useState<IKategori[]>([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('kategori')
            setData(res.data.data as IKategori[])
        } catch (error) {
            console.log(error)
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Yakin ingin menghapus kategori ini?')
        if (isAgree) {
            try {
                const res = await api.delete(`kategori/${id}`);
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
                <h4>Data Kategori Gitar</h4>
                <Link href={'/admin/kategori/create'}>
                    <button type="button" className="btn btn-primary">Tambah Kategori</button>
                </Link>
            </div>
            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>ID Kategori</td>
                        <td>Nama Kategori</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {data.map((d) => {
                        return (
                            <tr key={d.id}>
                                <td>{d.id}</td>
                                <td>{d.name}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/kategori/edit/${d.id}`}>
                                            <button type="button" className="btn btn-primary btn-sm">Edit</button>
                                        </Link>
                                        <button onClick={() => deleteData(d.id)} type="button" className="btn btn-danger btn-sm">Delete</button>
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