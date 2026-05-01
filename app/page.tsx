// app/page.tsx — Halaman Dashboard (route: "/")
// Taruh file ini di: src/app/page.tsx  (atau app/page.tsx)

"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  Users, Baby, Heart, PersonStanding,
  TrendingUp, AlertTriangle, CheckCircle,
  ArrowRight, Activity, CalendarCheck, RefreshCw,
} from "lucide-react";
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, Legend, ResponsiveContainer,
} from "recharts";
import { toast } from "sonner";
import {
  statistikKunjungan,
  hasilSkrining,
  kegiatanTerbaru,
  dataPasien,
} from "@/lib/mockData";
import { Tooltip as UITooltip } from "@/components/Tooltip";

export default function DashboardPage() {
  const router = useRouter();
  const [isRefreshing, setIsRefreshing] = useState(false);

  const handleRefresh = async () => {
    setIsRefreshing(true);
    await new Promise((r) => setTimeout(r, 1500));
    setIsRefreshing(false);
    toast.success("Data berhasil diperbarui", {
      description: "Semua data posyandu sudah up-to-date.",
    });
  };

  const statCards = [
    { label: "Total Pasien", value: dataPasien.length, icon: Users, lightColor: "bg-blue-50", textColor: "text-blue-600", desc: "Terdaftar aktif", path: "/pasien", hint: "Lihat semua pasien" },
    { label: "Balita", value: dataPasien.filter((p) => p.kategori === "Balita").length, icon: Baby, lightColor: "bg-emerald-50", textColor: "text-emerald-600", desc: "Anak 0–5 tahun", path: "/pasien", hint: "Lihat data balita" },
    { label: "Ibu Menyusui", value: dataPasien.filter((p) => p.kategori === "Ibu Menyusui").length, icon: Heart, lightColor: "bg-pink-50", textColor: "text-pink-600", desc: "Aktif menyusui", path: "/pasien", hint: "Lihat ibu menyusui" },
    { label: "Lansia", value: dataPasien.filter((p) => p.kategori === "Lansia").length, icon: PersonStanding, lightColor: "bg-orange-50", textColor: "text-orange-600", desc: "Usia 60+ tahun", path: "/pasien", hint: "Lihat data lansia" },
  ];

  const risikoCount = {
    Tinggi: hasilSkrining.filter((s) => s.risiko === "Tinggi").length,
    Sedang: hasilSkrining.filter((s) => s.risiko === "Sedang").length,
    Rendah: hasilSkrining.filter((s) => s.risiko === "Rendah").length,
  };

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div
        className="rounded-2xl p-5 flex items-center gap-4 text-white overflow-hidden relative"
        style={{ background: "linear-gradient(135deg, #15803d 0%, #166534 60%, #14532d 100%)" }}
      >
        <div className="flex-1 z-10">
          <p className="text-white/80 text-sm">Selamat datang,</p>
          <h2 className="text-white text-lg font-semibold">Kader Posyandu Melati Jaya 👋</h2>
          <p className="text-white/70 text-xs mt-1">
            Jadwal posyandu hari ini aktif. 67 pasien terdaftar untuk kunjungan bulan ini.
          </p>
        </div>
        <div className="hidden sm:flex items-center gap-3 z-10 flex-shrink-0">
          <UITooltip label="Perbarui data">
            <button
              onClick={handleRefresh}
              disabled={isRefreshing}
              className="p-2 rounded-lg bg-white/15 hover:bg-white/25 active:scale-90 transition-all cursor-pointer disabled:cursor-not-allowed"
            >
              <RefreshCw className={`w-5 h-5 text-white ${isRefreshing ? "animate-spin" : ""}`} />
            </button>
          </UITooltip>
          <div className="w-16 h-16 rounded-2xl bg-white/15 flex items-center justify-center">
            <Activity className="w-9 h-9 text-white" />
          </div>
        </div>
        <div className="absolute -right-6 -top-6 w-32 h-32 rounded-full bg-white/5" />
        <div className="absolute -right-2 -bottom-8 w-24 h-24 rounded-full bg-white/5" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <UITooltip key={card.label} label={card.hint}>
            <button
              onClick={() => { router.push(card.path); toast(`Membuka: ${card.label}`, { duration: 1000, icon: "📋" }); }}
              className="bg-white rounded-xl p-4 border border-gray-100 shadow-sm hover:shadow-md hover:-translate-y-0.5 active:scale-95 transition-all text-left w-full cursor-pointer group"
            >
              <div className="flex items-start justify-between mb-3">
                <div className={`w-10 h-10 rounded-lg ${card.lightColor} flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <card.icon className={`w-5 h-5 ${card.textColor}`} />
                </div>
                <TrendingUp className="w-4 h-4 text-gray-200 group-hover:text-gray-400 transition-colors" />
              </div>
              <p className="text-2xl font-bold text-gray-800">{card.value}</p>
              <p className="text-gray-600 text-sm">{card.label}</p>
              <p className={`text-xs mt-0.5 ${card.textColor} opacity-70`}>{card.desc}</p>
            </button>
          </UITooltip>
        ))}
      </div>

      {/* Chart + Skrining */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-gray-800 font-semibold">Statistik Kunjungan Bulanan</h3>
              <p className="text-gray-400 text-xs">6 bulan terakhir</p>
            </div>
            <span className="text-xs text-green-600 bg-green-50 px-2 py-1 rounded-full border border-green-200">Nov 2025 – Apr 2026</span>
          </div>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={statistikKunjungan} barSize={12}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
              <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "12px" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "11px" }} />
              <Bar dataKey="balita" name="Balita" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ibu" name="Ibu Menyusui" fill="#ec4899" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lansia" name="Lansia" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800 font-semibold">Status Skrining</h3>
            <AlertTriangle className="w-4 h-4 text-orange-400" />
          </div>
          <div className="space-y-3 mb-4">
            {[
              { label: "Risiko Tinggi", count: risikoCount.Tinggi, dot: "bg-red-500", bg: "bg-red-50 border-red-100", text: "text-red-700" },
              { label: "Risiko Sedang", count: risikoCount.Sedang, dot: "bg-yellow-500", bg: "bg-yellow-50 border-yellow-100", text: "text-yellow-700" },
              { label: "Risiko Rendah", count: risikoCount.Rendah, dot: "bg-green-500", bg: "bg-green-50 border-green-100", text: "text-green-700" },
            ].map((item) => (
              <div key={item.label} className={`flex items-center justify-between p-3 rounded-lg border ${item.bg}`}>
                <div className="flex items-center gap-2">
                  <div className={`w-2.5 h-2.5 rounded-full ${item.dot}`} />
                  <span className={`text-sm ${item.text}`}>{item.label}</span>
                </div>
                <span className={`font-semibold ${item.text}`}>{item.count}</span>
              </div>
            ))}
          </div>
          <UITooltip label="Lihat semua hasil skrining">
            <button
              onClick={() => router.push("/skrining")}
              className="w-full py-2 rounded-lg text-sm text-green-700 bg-green-50 hover:bg-green-100 border border-green-200 active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              Lihat Detail Skrining
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </UITooltip>
        </div>
      </div>

      {/* Kegiatan + Perlu Perhatian */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800 font-semibold">Kegiatan Terbaru</h3>
            <CalendarCheck className="w-4 h-4 text-gray-400" />
          </div>
          <div className="space-y-3">
            {kegiatanTerbaru.map((k, i) => (
              <div key={i} className="flex items-start gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors">
                <div className="w-8 h-8 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0 mt-0.5">
                  <CheckCircle className="w-4 h-4 text-green-600" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700 font-medium truncate">{k.kegiatan}</p>
                  <p className="text-xs text-gray-400">{k.tanggal} · {k.peserta} peserta</p>
                </div>
                <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full flex-shrink-0">{k.keterangan}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-gray-800 font-semibold">Perlu Perhatian</h3>
            <AlertTriangle className="w-4 h-4 text-red-400" />
          </div>
          <div className="space-y-3">
            {hasilSkrining.filter((s) => s.risiko !== "Rendah").map((s, i) => (
              <UITooltip key={i} label="Klik untuk lihat detail skrining" position="left">
                <button
                  className="w-full flex items-center gap-3 p-2.5 rounded-lg bg-gray-50 hover:bg-gray-100 active:scale-[0.98] transition-all cursor-pointer text-left"
                  onClick={() => { router.push("/skrining"); toast(`Membuka: ${s.nama}`, { duration: 1000 }); }}
                >
                  <div className={`w-2 h-8 rounded-full flex-shrink-0 ${s.risiko === "Tinggi" ? "bg-red-500" : "bg-yellow-400"}`} />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-800 font-medium truncate">{s.nama}</p>
                    <p className="text-xs text-gray-500 truncate">{s.kondisi}</p>
                  </div>
                  <span className={`text-xs px-2 py-0.5 rounded-full flex-shrink-0 ${s.risiko === "Tinggi" ? "bg-red-100 text-red-600 border border-red-200" : "bg-yellow-100 text-yellow-700 border border-yellow-200"}`}>
                    {s.risiko}
                  </span>
                </button>
              </UITooltip>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
