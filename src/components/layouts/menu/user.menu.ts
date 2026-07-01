import { Coffee, Home, ShoppingBag } from "lucide-react";

export const userMenu = [
    { to: "/customer", icon: Home, label: "Dashboard" },
    { to: "/customer/katalog", icon: Coffee, label: "Katalog Kopi" },
    { to: "/customer/transaksi", icon: ShoppingBag, label: "Transaksi Saya" },
];