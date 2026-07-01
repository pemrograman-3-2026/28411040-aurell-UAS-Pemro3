import { Guitar, Home, ShoppingBag } from "lucide-react";

export const userMenu = [
    { to: "/customer", icon: Home, label: "Dashboard" },
    { to: "/customer/katalog", icon: Guitar, label: "Katalog Gitar" },
    { to: "/customer/transaksi", icon: ShoppingBag, label: "Transaksi Saya" },
];