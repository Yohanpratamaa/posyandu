"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  TrendingUp,
  ShieldAlert,
  FileBarChart2,
  Menu,
  X,
  Heart,
  Bell,
  ChevronRight,
  LogOut,
  AlertTriangle,
  Baby,
  PersonStanding,
} from "lucide-react";
import { toast } from "sonner";
import { Tooltip } from "./Tooltip";

const navItems = [
  { path: "/", label: "Dashboard", icon: LayoutDashboard, end: true },
  { path: "/pasien", label: "Data Pasien", icon: Users, end: false },
  { path: "/monitoring", label: "Monitoring", icon: TrendingUp, end: false },
  { path: "/skrining", label: "Skrining Dini", icon: ShieldAlert, end: false },
  { path: "/laporan", label: "Laporan", icon: FileBarChart2, end: false },
];

const notifikasi = [
  {
    icon: AlertTriangle,
    color: "text-red-500 bg-red-50",
    pesan: "Bpk. Slamet Riyadi perlu dirujuk ke Puskesmas (HT Grade II)",
    waktu: "Baru saja",
  },
  {
    icon: Baby,
    color: "text-emerald-600 bg-emerald-50",
    pesan: "Cahaya Putri Lestari — risiko stunting terdeteksi",
    waktu: "2 jam lalu",
  },
  {
    icon: PersonStanding,
    color: "text-orange-600 bg-orange-50",
    pesan: "Hj. Sutinem — tekanan darah perlu dipantau",
    waktu: "Hari ini",
  },
];

function isNavActive(pathname: string, path: string, end: boolean) {
  if (end) return pathname === path;
  return pathname.startsWith(path);
}

function getPageTitle(pathname: string) {
  const item = navItems.find((n) =>
    n.end ? pathname === n.path : pathname.startsWith(n.path)
  );
  return item?.label ?? "Posyandu";
}

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [notifRead, setNotifRead] = useState(false);

  const handleNotifClick = () => {
    setNotifOpen((v) => !v);
    if (!notifRead) setNotifRead(true);
  };

  const handleLogout = () => {
    toast("Sesi berakhir", {
      description: "Anda telah keluar dari sistem.",
      icon: "👋",
      duration: 3000,
    });
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      {/* Overlay */}
      {(sidebarOpen || notifOpen) && (
        <div
          className="fixed inset-0 bg-black/40 z-20 lg:hidden"
          onClick={() => {
            setSidebarOpen(false);
            setNotifOpen(false);
          }}
        />
      )}
      {notifOpen && (
        <div
          className="fixed inset-0 z-30 hidden lg:block"
          onClick={() => setNotifOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 z-30 transition-transform duration-300 lg:relative lg:translate-x-0 flex flex-col ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{ backgroundColor: "#15803d" }}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 px-6 py-5 border-b border-white/20 flex-shrink-0">
          <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center flex-shrink-0">
            <Heart className="w-5 h-5 text-white" fill="white" />
          </div>
          <div>
            <p className="text-white font-semibold text-sm leading-tight">SIPANDU</p>
            <p className="text-white/70 text-xs leading-tight">Posyandu Melati Jaya</p>
          </div>
          <button
            className="ml-auto lg:hidden text-white/70 hover:text-white p-1 rounded-lg hover:bg-white/20 transition-all active:scale-90 cursor-pointer"
            onClick={() => setSidebarOpen(false)}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
          <p className="text-white/50 text-xs px-2 mb-3 tracking-widest uppercase">
            Menu Utama
          </p>
          {navItems.map((item) => {
            const active = isNavActive(pathname, item.path, item.end);
            return (
              <Link
                key={item.path}
                href={item.path}
                onClick={() => setSidebarOpen(false)}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group cursor-pointer ${
                  active
                    ? "bg-white text-green-800 shadow-sm"
                    : "text-white/80 hover:bg-white/15 hover:text-white active:bg-white/25"
                }`}
              >
                <item.icon
                  className={`w-5 h-5 flex-shrink-0 transition-transform group-hover:scale-110 ${
                    active ? "text-green-700" : ""
                  }`}
                />
                <span className="text-sm flex-1">{item.label}</span>
                {active && <ChevronRight className="w-4 h-4 text-green-600" />}
              </Link>
            );
          })}
        </nav>

        {/* User Info */}
        <div className="px-4 py-4 border-t border-white/20 flex-shrink-0">
          <div className="flex items-center gap-3 px-3 py-2 rounded-lg bg-white/10">
            <div className="w-8 h-8 rounded-full bg-white/30 flex items-center justify-center flex-shrink-0">
              <span className="text-white text-xs font-semibold">KP</span>
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-white text-xs font-medium truncate">Kader Posyandu</p>
              <p className="text-white/60 text-xs truncate">Melati Jaya</p>
            </div>
            <Tooltip label="Keluar dari sistem">
              <button
                onClick={handleLogout}
                className="text-white/50 hover:text-white p-1 rounded-lg hover:bg-white/20 transition-all active:scale-90 cursor-pointer flex-shrink-0"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </Tooltip>
          </div>
        </div>
      </aside>

      {/* Main content */}
      <div className="flex-1 flex flex-col overflow-hidden min-w-0">
        {/* Header */}
        <header className="bg-white border-b border-gray-200 px-4 lg:px-6 py-4 flex items-center gap-4 flex-shrink-0">
          <Tooltip label="Buka menu">
            <button
              className="lg:hidden text-gray-500 hover:text-gray-700 hover:bg-gray-100 p-1.5 rounded-lg transition-all active:scale-90 cursor-pointer"
              onClick={() => setSidebarOpen(true)}
            >
              <Menu className="w-6 h-6" />
            </button>
          </Tooltip>

          <div>
            <h1 className="text-gray-800 font-semibold">{getPageTitle(pathname)}</h1>
            <p className="text-gray-400 text-xs">
              Posyandu Melati Jaya — Selasa, 28 April 2026
            </p>
          </div>

          <div className="ml-auto flex items-center gap-3">
            {/* Bell */}
            <div className="relative">
              <Tooltip label="Notifikasi sistem">
                <button
                  onClick={handleNotifClick}
                  className="relative p-2 rounded-lg hover:bg-gray-100 text-gray-500 hover:text-gray-700 active:scale-90 transition-all cursor-pointer"
                >
                  <Bell className="w-5 h-5" />
                  {!notifRead && (
                    <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                  )}
                </button>
              </Tooltip>

              {notifOpen && (
                <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-100 z-40 overflow-hidden">
                  <div className="px-4 py-3 border-b border-gray-100 flex items-center justify-between">
                    <p className="text-sm font-semibold text-gray-800">Notifikasi</p>
                    <span className="text-xs text-gray-400">{notifikasi.length} baru</span>
                  </div>
                  <div className="divide-y divide-gray-50">
                    {notifikasi.map((n, i) => (
                      <button
                        key={i}
                        onClick={() => {
                          setNotifOpen(false);
                          toast(n.pesan, { icon: "🔔", duration: 3000 });
                        }}
                        className="w-full flex items-start gap-3 px-4 py-3 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer text-left"
                      >
                        <div
                          className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 mt-0.5 ${n.color}`}
                        >
                          <n.icon className="w-4 h-4" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-gray-700 leading-relaxed">{n.pesan}</p>
                          <p className="text-xs text-gray-400 mt-0.5">{n.waktu}</p>
                        </div>
                      </button>
                    ))}
                  </div>
                  <div className="px-4 py-2.5 border-t border-gray-100 bg-gray-50">
                    <button
                      onClick={() => {
                        setNotifOpen(false);
                        toast.success("Semua notifikasi telah ditandai dibaca");
                      }}
                      className="w-full text-xs text-green-600 hover:text-green-700 text-center cursor-pointer hover:underline underline-offset-2 transition-colors"
                    >
                      Tandai semua telah dibaca
                    </button>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-2 bg-green-50 border border-green-200 rounded-lg px-3 py-1.5">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-green-700 text-xs">Sesi Aktif</span>
            </div>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">{children}</main>
      </div>
    </div>
  );
}
