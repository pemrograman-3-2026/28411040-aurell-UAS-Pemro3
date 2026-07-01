"use client";

import { useState } from "react";
import Link from "next/link";
import { api } from "@/lib/axios";
import { showToast } from "@/components/toast/toast";
import { useRouter } from "next/navigation";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();

  const onLogin = async (e: React.SubmitEvent) => {
    e.preventDefault()
    try {
      const res = await api.post('/user/login', {
        email,
        password
      }, {
        withCredentials: true
      })
      showToast(res.data.message, 'success')
      document.cookie = `user=${JSON.stringify(res.data.data)}; path=/; max-age=86400`
      const role = res.data.data?.role
      if (role === 'admin') {
        router.push('/admin')
      } else {
        router.push('/customer')
      }
    } catch (error: any) {
      showToast(error.response?.data?.message || 'Login gagal', 'danger')
    }
  }

  return (
    <div className="min-vh-100 d-flex align-items-center justify-content-center bg-light">
      <div
        className="card border-0 shadow"
        style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}
      >
        <div className="card-body p-4 p-md-5">
          <div className="d-flex align-items-center justify-content-center flex-column">
            <h5 className="fw-bold mb-1">Toko Gitar</h5>
            <p className="text-muted small mb-4">Masuk ke Panel Admin</p>
          </div>

          <form onSubmit={onLogin}>
            <div className="mb-3">
              <label className="form-label small fw-semibold">Email</label>
              <input
                type="email"
                className="form-control form-control-sm py-2"
                placeholder="Masukkan Email Anda"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <div className="mb-4">
              <label className="form-label small fw-semibold">Password</label>
              <input
                type="password"
                className="form-control form-control-sm py-2"
                placeholder="••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                suppressHydrationWarning={true}
                required
              />
            </div>

            <button
              type="submit"
              className="btn w-100 py-2 text-white fw-semibold"
              style={{ background: "#10b981", borderRadius: "8px" }}
              suppressHydrationWarning={true}
            >
              Masuk
            </button>
          </form>

          <p className="text-center text-muted small mt-4 mb-0">
            Belum punya akun?
          </p>
          <Link
            href="/register"
            className="btn w-100 py-2 text-white fw-semibold mt-2 text-decoration-none text-center"
            style={{ background: "#6c757d", borderRadius: "8px" }}
          >
            Daftar
          </Link>
        </div>
      </div>
    </div>
  );
}