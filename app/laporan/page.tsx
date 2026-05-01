// app/laporan/page.tsx — Halaman Laporan (route: "/laporan")
"use client";

import { useState } from "react";
import { FileBarChart2, Download, Printer, Calendar, Users, Baby, Heart, PersonStanding, CheckCircle, AlertTriangle, ChevronDown, TrendingUp, Loader2, CheckCircle2, Send } from "lucide-react";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid, Legend } from "recharts";
import { toast } from "sonner";
import { statistikKunjungan, dataPasien, hasilSkrining } from "@/lib/mockData";
import { Tooltip as UITooltip } from "@/components/Tooltip";

const bulanOptions = ["April 2026", "Maret 2026", "Februari 2026", "Januari 2026"];

const dataGizi = [
  { name: "Gizi Baik", value: 4, color: "#10b981" },
  { name: "Gizi Kurang", value: 2, color: "#f59e0b" },
  { name: "Berisiko", value: 0, color: "#ef4444" },
];

export default function LaporanPage() {
  const [bulan, setBulan] = useState("April 2026");
  const [isDownloading, setIsDownloading] = useState(false);
  const [isPrinting, setIsPrinting] = useState(false);
  const [isFinalizing, setIsFinalizing] = useState(false);
  const [isFinalized, setIsFinalized] = useState(false);
  const [catatanKader, setCatatanKader] = useState("Kegiatan posyandu bulan April 2026 berjalan lancar. Antusiasme warga cukup tinggi. Perlu perhatian lebih pada 2 balita berisiko stunting dan 1 lansia dengan tekanan darah tinggi yang perlu segera dirujuk ke Puskesmas.");

  const totalBalita = dataPasien.filter((p) => p.kategori === "Balita").length;
  const totalRisikoTinggi = hasilSkrining.filter((s) => s.risiko === "Tinggi").length;
  const totalRisikoSedang = hasilSkrining.filter((s) => s.risiko === "Sedang").length;

  const handleDownload = async () => {
    setIsDownloading(true);
    const toastId = toast.loading("Mempersiapkan laporan...", { description: "Mohon tunggu sebentar." });
    await new Promise((r) => setTimeout(r, 800));
    toast.loading("Mengompilasi data...", { id: toastId, description: "75% selesai" });
    await new Promise((r) => setTimeout(r, 800));
    setIsDownloading(false);
    toast.success("Laporan berhasil diunduh!", { id: toastId, description: `Laporan_Posyandu_${bulan.replace(" ", "_")}.pdf` });
  };

  const handlePrint = async () => {
    setIsPrinting(true);
    await new Promise((r) => setTimeout(r, 1000));
    setIsPrinting(false);
    toast.success("Dokumen dikirim ke printer", { description: "Periksa antrian cetak Anda." });
  };

  const handleFinalize = async () => {
    if (!catatanKader.trim()) { toast.error("Catatan kader kosong", { description: "Isi catatan kader sebelum memfinalisasi laporan." }); return; }
    setIsFinalizing(true);
    const toastId = toast.loading("Memfinalisasi laporan...", { description: "Mengirim ke Puskesmas Kecamatan." });
    await new Promise((r) => setTimeout(r, 2000));
    setIsFinalizing(false);
    setIsFinalized(true);
    toast.success("Laporan berhasil dikirim!", { id: toastId, description: `Laporan ${bulan} telah diterima oleh Puskesmas.`, duration: 6000 });
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-green-50 flex items-center justify-center"><FileBarChart2 className="w-5 h-5 text-green-600" /></div>
            <div>
              <h3 className="text-gray-800 font-semibold">Laporan Kegiatan Posyandu</h3>
              <p className="text-gray-400 text-xs">Posyandu Melati Jaya — RT 02 / RW 05</p>
            </div>
            {isFinalized && <span className="flex items-center gap-1 text-xs text-green-700 bg-green-100 border border-green-200 px-2 py-1 rounded-full"><CheckCircle2 className="w-3 h-3" />Terkirim</span>}
          </div>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <select value={bulan} onChange={(e) => { setBulan(e.target.value); setIsFinalized(false); toast(`Laporan ${e.target.value} dimuat`, { icon: "📋", duration: 1500 }); }} className="pl-9 pr-8 py-2 border border-gray-200 rounded-lg text-sm text-gray-700 bg-white focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 hover:border-gray-300 appearance-none cursor-pointer transition-all">
                {bulanOptions.map((b) => <option key={b} value={b}>{b}</option>)}
              </select>
              <ChevronDown className="absolute right-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 pointer-events-none" />
            </div>
            <UITooltip label="Cetak laporan">
              <button onClick={handlePrint} disabled={isPrinting || isDownloading} className="flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-lg text-sm text-gray-600 hover:bg-gray-50 hover:border-gray-300 active:scale-95 transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer">
                {isPrinting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Printer className="w-4 h-4" />}
                <span className="hidden sm:inline">{isPrinting ? "Mencetak..." : "Cetak"}</span>
              </button>
            </UITooltip>
            <UITooltip label="Unduh sebagai PDF">
              <button onClick={handleDownload} disabled={isDownloading || isPrinting} className="flex items-center gap-2 px-3 py-2 rounded-lg text-sm text-white transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 cursor-pointer" style={{ backgroundColor: "#15803d" }}>
                {isDownloading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}
                <span className="hidden sm:inline">{isDownloading ? "Mengunduh..." : "Unduh"}</span>
              </button>
            </UITooltip>
          </div>
        </div>
      </div>

      {/* Rekap */}
      <div>
        <h3 className="text-gray-700 font-semibold mb-3">Rekap Kunjungan — {bulan}</h3>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "Total Kunjungan", value: 67, icon: Users, color: "blue", sub: "+12% dari bulan lalu" },
            { label: "Balita", value: 38, icon: Baby, color: "emerald", sub: "2 tidak hadir" },
            { label: "Ibu Menyusui", value: 16, icon: Heart, color: "pink", sub: "Semua hadir" },
            { label: "Lansia", value: 13, icon: PersonStanding, color: "orange", sub: "1 tidak hadir" },
          ].map((card) => {
            const colors: Record<string, { text: string; light: string }> = { blue: { text: "text-blue-600", light: "bg-blue-50" }, emerald: { text: "text-emerald-600", light: "bg-emerald-50" }, pink: { text: "text-pink-600", light: "bg-pink-50" }, orange: { text: "text-orange-600", light: "bg-orange-50" } };
            const c = colors[card.color];
            return (
              <div key={card.label} className="bg-white rounded-xl border border-gray-100 shadow-sm p-4 hover:shadow-md transition-shadow">
                <div className={`w-9 h-9 rounded-lg ${c.light} flex items-center justify-center mb-3`}><card.icon className={`w-4 h-4 ${c.text}`} /></div>
                <p className="text-2xl font-bold text-gray-800">{card.value}</p>
                <p className="text-sm text-gray-600">{card.label}</p>
                <p className="text-xs text-gray-400 mt-0.5">{card.sub}</p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="flex items-center justify-between mb-4">
            <div><h3 className="text-gray-800 font-semibold">Tren Kunjungan</h3><p className="text-gray-400 text-xs">6 bulan terakhir</p></div>
            <TrendingUp className="w-4 h-4 text-green-500" />
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={statistikKunjungan} barSize={10}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
              <XAxis dataKey="bulan" tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <YAxis tick={{ fontSize: 11, fill: "#9ca3af" }} axisLine={false} tickLine={false} />
              <Tooltip contentStyle={{ borderRadius: "8px", border: "1px solid #e5e7eb", fontSize: "11px" }} />
              <Legend iconType="circle" iconSize={8} wrapperStyle={{ fontSize: "10px" }} />
              <Bar dataKey="balita" name="Balita" fill="#10b981" radius={[4, 4, 0, 0]} />
              <Bar dataKey="ibu" name="Ibu Menyusui" fill="#ec4899" radius={[4, 4, 0, 0]} />
              <Bar dataKey="lansia" name="Lansia" fill="#f97316" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
          <div className="mb-4"><h3 className="text-gray-800 font-semibold">Status Gizi Balita</h3><p className="text-gray-400 text-xs">Distribusi kondisi gizi</p></div>
          <div className="flex items-center gap-4">
            <ResponsiveContainer width="50%" height={180}>
              <PieChart>
                <Pie data={dataGizi.filter((d) => d.value > 0)} cx="50%" cy="50%" innerRadius={45} outerRadius={70} paddingAngle={3} dataKey="value">
                  {dataGizi.filter((d) => d.value > 0).map((entry, index) => <Cell key={index} fill={entry.color} />)}
                </Pie>
                <Tooltip contentStyle={{ borderRadius: "8px", fontSize: "11px" }} />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex-1 space-y-2">
              {dataGizi.map((d) => (
                <div key={d.name} className="flex items-center justify-between">
                  <div className="flex items-center gap-2"><div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: d.color }} /><span className="text-xs text-gray-600">{d.name}</span></div>
                  <span className="text-sm font-semibold text-gray-700">{d.value}</span>
                </div>
              ))}
              <div className="pt-2 border-t border-gray-100"><p className="text-xs text-gray-400">Total: {totalBalita} balita</p></div>
            </div>
          </div>
        </div>
      </div>

      {/* Skrining */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-gray-800 font-semibold mb-4">Ringkasan Temuan Skrining</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="flex items-start gap-3 p-4 bg-red-50 rounded-lg border border-red-100">
            <AlertTriangle className="w-5 h-5 text-red-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-red-700">{totalRisikoTinggi} Kasus Risiko Tinggi</p>
              <ul className="mt-1.5 space-y-1">{hasilSkrining.filter((s) => s.risiko === "Tinggi").map((s, i) => <li key={i} className="text-xs text-red-600">• {s.nama} — {s.kondisi}</li>)}</ul>
            </div>
          </div>
          <div className="flex items-start gap-3 p-4 bg-yellow-50 rounded-lg border border-yellow-100">
            <AlertTriangle className="w-5 h-5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold text-yellow-700">{totalRisikoSedang} Kasus Risiko Sedang</p>
              <ul className="mt-1.5 space-y-1">{hasilSkrining.filter((s) => s.risiko === "Sedang").map((s, i) => <li key={i} className="text-xs text-yellow-700">• {s.nama} — {s.kondisi}</li>)}</ul>
            </div>
          </div>
        </div>
        <div className="bg-green-50 border border-green-100 rounded-lg p-4">
          <div className="flex items-center gap-2 mb-2"><CheckCircle className="w-4 h-4 text-green-600" /><p className="text-sm font-semibold text-green-700">Tindak Lanjut yang Telah Dilakukan</p></div>
          <ul className="space-y-1">
            <li className="text-xs text-green-700">✓ PMT diberikan kepada 2 balita dengan gizi kurang</li>
            <li className="text-xs text-green-700">✓ Rujukan ke Puskesmas untuk 1 lansia dengan HT Grade II</li>
            <li className="text-xs text-green-700">✓ Konseling gizi kepada 3 ibu menyusui</li>
            <li className="text-xs text-green-700">✓ Penyuluhan PHBS dilakukan kepada 45 warga</li>
          </ul>
        </div>
      </div>

      {/* Catatan Kader */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
        <h3 className="text-gray-800 font-semibold mb-3">Catatan Kader</h3>
        <textarea rows={4} value={catatanKader} onChange={(e) => setCatatanKader(e.target.value)} disabled={isFinalized}
          className={`w-full border rounded-lg px-4 py-3 text-sm transition-all focus:outline-none focus:ring-2 resize-none ${isFinalized ? "bg-green-50 border-green-200 text-green-700 cursor-not-allowed" : "border-gray-200 bg-gray-50 focus:ring-green-400 focus:border-green-400 text-gray-700 hover:border-gray-300"}`}
        />
        <div className="mt-1 flex items-center justify-between">
          <p className="text-xs text-gray-400">{catatanKader.length} karakter</p>
          {isFinalized && <p className="text-xs text-green-600 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" />Laporan telah dikirim</p>}
        </div>
        <div className="mt-3 flex justify-end">
          <UITooltip label={isFinalized ? "Laporan sudah terkirim" : !catatanKader.trim() ? "Isi catatan dahulu" : "Finalisasi dan kirim ke Puskesmas"}>
            <button onClick={handleFinalize} disabled={isFinalizing || isFinalized} className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm text-white transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 cursor-pointer" style={{ backgroundColor: isFinalized ? "#16a34a" : "#15803d" }}>
              {isFinalizing ? <><Loader2 className="w-4 h-4 animate-spin" />Mengirim...</> : isFinalized ? <><CheckCircle2 className="w-4 h-4" />Laporan Terkirim</> : <><Send className="w-4 h-4" />Finalisasi & Kirim Laporan</>}
            </button>
          </UITooltip>
        </div>
      </div>
    </div>
  );
}
