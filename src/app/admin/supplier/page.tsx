'use client'
import { showToast } from "@/components/toast/toast"
import { api } from "@/lib/axios"
import Link from "next/link"
import { useEffect, useState } from "react"

export interface ISupplier {
    id: number
    name: string
    city?: string
    phone?: string
}

export default function SupplierPage() {
    const [data, setData] = useState<ISupplier[]>([])

    useEffect(() => {
        getData()
    }, [])

    const getData = async () => {
        try {
            const res = await api.get('supplier')
            setData(res.data.data as ISupplier[])
        } catch (error) {
            console.log(error)
        }
    }

    const deleteData = async (id: number) => {
        const isAgree = confirm('Yakin ingin menghapus supplier ini?')
        if (isAgree) {
            try {
                const res = await api.delete(`supplier/${id}`)
                showToast(res.data.message, 'success')
                getData()
            } catch (error: any) {
                showToast(error.response?.data?.message || 'Gagal menghapus', 'danger')
            }
        }
    }

    return (
        <div>
            <div className="d-flex justify-content-between">
                <h4>Data Supplier</h4>
                <Link href={'/admin/supplier/create'}>
                    <button type="button" className="btn btn-primary">Tambah Supplier</button>
                </Link>
            </div>
            <table className="table mt-4 table-striped table-hover">
                <thead>
                    <tr>
                        <td>ID</td>
                        <td>Nama Supplier</td>
                        <td>Kota</td>
                        <td>No. Telepon</td>
                        <td>Aksi</td>
                    </tr>
                </thead>

                <tbody>
                    {data.map((d) => {
                        return (
                            <tr key={d.id}>
                                <td>{d.id}</td>
                                <td>{d.name}</td>
                                <td>{d.city || '-'}</td>
                                <td>{d.phone || '-'}</td>
                                <td>
                                    <div className="d-flex gap-2">
                                        <Link href={`/admin/supplier/edit/${d.id}`}>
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
