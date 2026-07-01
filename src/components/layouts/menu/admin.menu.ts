import { ArrowDownUp, Coffee, Receipt, Tag, Truck } from "lucide-react";

export const adminMenu = [
    { to: "/admin", icon: ArrowDownUp, label: "Dashboard" },
    { to: "/admin/kategori", icon: Tag, label: "Kategori" },
    { to: "/admin/kopi", icon: Coffee, label: "Menu Kopi" },
    { to: "/admin/supplier", icon: Truck, label: "Supplier" },
    { to: "/admin/transaksi", icon: Receipt, label: "Transaksi" },
];

export type IMenu = typeof adminMenu