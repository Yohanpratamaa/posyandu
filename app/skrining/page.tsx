// app/skrining/page.tsx — Halaman Skrining Dini (route: "/skrining")
"use client";

import { useState } from "react";
import { ShieldAlert, AlertTriangle, CheckCircle, Info, Baby, Heart, PersonStanding, ChevronRight, Search, Loader2, CheckCircle2, X, Send } from "lucide-react";
import { toast } from "sonner";
import { hasilSkrining, type RisikoLevel, type KategoriPasien } from "@/lib/mockData";
import { Tooltip } from "@/components/Tooltip";

const risikoConfig: Record<RisikoLevel, { color: string; bg: string; border: string; icon: typeof AlertTriangle; label: string }> = {
  Tinggi: { color: "text-red-700", bg: "bg-red-50", border: "border-red-200", icon: AlertTriangle, label: "Risiko Tinggi" },
  Sedang: { color: "text-yellow-700", bg: "bg-yellow-50", border: "border-yellow-200", icon: Info, label: "Risiko Sedang" },
  Rendah: { color: "text-green-700", bg: "bg-green-50", border: "border-green-200", icon: CheckCircle, label: "Risiko Rendah" },
};

const kategoriIconMap: Record<KategoriPasien, typeof Baby> = { Balita: Baby, "Ibu Menyusui": Heart, Lansia: PersonStanding };
const kategoriColorMap: Record<KategoriPasien, string> = { Balita: "text-emerald-600 bg-emerald-50", "Ibu Menyusui": "text-pink-600 bg-pink-50", Lansia: "text-orange-600 bg-orange-50" };

const kriteriaData = [
  { judul: "Stunting", kategori: "Balita", icon: Baby, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200", kriteria: ["TB/U < -2 SD (WHO)", "BB tidak naik 2 bulan berturut", "Lingkar kepala <-2 SD"] },
  { judul: "Gizi Kurang", kategori: "Ibu Menyusui", icon: Heart, color: "text-pink-600", bg: "bg-pink-50", border: "border-pink-200", kriteria: ["IMT < 18.5 (Kurus)", "BB tidak sesuai standar", "Asupan kalori kurang"] },
  { judul: "Hipertensi", kategori: "Lansia", icon: PersonStanding, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200", kriteria: ["Sistolik ≥ 140 mmHg", "Diastolik ≥ 90 mmHg", "Pusing / nyeri kepala"] },
];

function DetailDrawer({ item, onClose }: { item: (typeof hasilSkrining)[0]; onClose: () => void }) {
  const cfg = risikoConfig[item.risiko];
  const KatIcon = kategoriIconMap[item.kategori];
  const [loading, setLoading] = useState(false);
  const [catatan, setCatatan] = useState("");
  const [saved, setSaved] = useState(false);

  const handleSimpan = async () => {
    if (!catatan.trim()) { toast.error("Catatan kosong", { description: "Tulis catatan tindak lanjut terlebih dahulu." }); return; }
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setLoading(false);
    setSaved(true);
    toast.success("Catatan berhasil disimpan!", { description: `Catatan untuk ${item.nama} telah dicatat.` });
    setTimeout(() => onClose(), 800);
  };

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-end sm:items-center justify-center p-0 sm:p-4">
      <div className="bg-white w-full sm:max-w-lg sm:rounded-2xl rounded-t-2xl shadow-2xl overflow-hidden">
        <div className={`p-5 border-b ${cfg.bg} ${cfg.border}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${cfg.bg} border ${cfg.border}`}><cfg.icon className={`w-5 h-5 ${cfg.color}`} /></div>
              <div><p className={`text-sm font-semibold ${cfg.color}`}>{cfg.label}</p><p className="text-gray-500 text-xs">{item.tanggal}</p></div>
            </div>
            <Tooltip label="Tutup"><button onClick={onClose} className="text-gray-400 hover:text-gray-600 p-1.5 rounded-lg hover:bg-gray-100 active:scale-90 transition-all cursor-pointer"><X className="w-5 h-5" /></button></Tooltip>
          </div>
        </div>
        <div className="p-5 space-y-4">
          <div className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
            <div className={`w-9 h-9 rounded-lg flex items-center justify-center ${kategoriColorMap[item.kategori]}`}><KatIcon className="w-4 h-4" /></div>
            <div><p className="text-sm font-medium text-gray-800">{item.nama}</p><p className="text-xs text-gray-400">{item.kategori} · ID: {item.pasienId}</p></div>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Kondisi Terdeteksi</p>
            <div className={`p-3 rounded-lg border ${cfg.bg} ${cfg.border}`}><p className={`text-sm ${cfg.color}`}>{item.kondisi}</p></div>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Rekomendasi Tindakan</p>
            <div className="bg-blue-50 border border-blue-100 p-3 rounded-lg"><p className="text-sm text-blue-700">{item.rekomendasi}</p></div>
          </div>
          <div>
            <p className="text-xs text-gray-400 uppercase tracking-wider mb-2">Catatan Tindak Lanjut</p>
            <textarea rows={3} placeholder="Tulis catatan tindak lanjut..." value={catatan} onChange={(e) => setCatatan(e.target.value)} disabled={saved}
              className={`w-full border rounded-lg px-3 py-2 text-sm resize-none transition-all focus:outline-none focus:ring-2 ${saved ? "bg-green-50 border-green-200 text-green-700 cursor-not-allowed" : "border-gray-200 bg-gray-50 focus:ring-green-400 focus:border-green-400 text-gray-700 hover:border-gray-300"}`}
            />
            {saved && <p className="text-xs text-green-600 mt-1 flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Catatan tersimpan</p>}
          </div>
        </div>
        <div className="px-5 pb-5 flex gap-3">
          <button onClick={onClose} className="flex-1 py-2.5 rounded-lg text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all cursor-pointer">Tutup</button>
          <Tooltip label={!catatan.trim() ? "Tulis catatan dahulu" : "Simpan catatan tindak lanjut"}>
            <button onClick={handleSimpan} disabled={loading || saved} className="flex-1 py-2.5 rounded-lg text-sm text-white flex items-center justify-center gap-2 transition-all active:scale-95 disabled:opacity-60 disabled:cursor-not-allowed hover:brightness-110 cursor-pointer" style={{ backgroundColor: saved ? "#16a34a" : "#15803d" }}>
              {loading ? <><Loader2 className="w-4 h-4 animate-spin" />Menyimpan...</> : saved ? <><CheckCircle2 className="w-4 h-4" />Tersimpan</> : <><Send className="w-4 h-4" />Simpan Catatan</>}
            </button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

function SummaryCard({ label, count, color, active, onClick }: { label: string; count: number; color: "red" | "yellow" | "green"; active: boolean; onClick: () => void }) {
  const configs = {
    red: { dot: "bg-red-500", bg: active ? "bg-red-600" : "bg-white", text: active ? "text-white" : "text-red-700", sub: active ? "text-red-200" : "text-red-400", border: "border-red-200", hover: "hover:bg-red-50 hover:border-red-300" },
    yellow: { dot: "bg-yellow-400", bg: active ? "bg-yellow-500" : "bg-white", text: active ? "text-white" : "text-yellow-700", sub: active ? "text-yellow-200" : "text-yellow-400", border: "border-yellow-200", hover: "hover:bg-yellow-50 hover:border-yellow-300" },
    green: { dot: "bg-green-500", bg: active ? "bg-green-600" : "bg-white", text: active ? "text-white" : "text-green-700", sub: active ? "text-green-200" : "text-green-400", border: "border-green-200", hover: "hover:bg-green-50 hover:border-green-300" },
  };
  const c = configs[color];
  return (
    <Tooltip label={active ? "Klik untuk hapus filter" : `Klik untuk filter ${label}`}>
      <button onClick={onClick} className={`rounded-xl border p-4 text-left transition-all shadow-sm hover:shadow-md active:scale-95 cursor-pointer w-full ${c.bg} ${c.border} ${!active ? c.hover : ""}`}>
        <div className="flex items-center gap-2 mb-1">
          <div className={`w-2.5 h-2.5 rounded-full ${c.dot} ${active ? "animate-pulse" : ""}`} />
          <span className={`text-xs ${c.sub}`}>{label}</span>
        </div>
        <p className={`text-3xl font-bold ${c.text}`}>{count}</p>
        <p className={`text-xs ${c.sub}`}>{active ? "aktif difilter" : "pasien"}</p>
      </button>
    </Tooltip>
  );
}

export default function SkriningPage() {
  const [filterRisiko, setFilterRisiko] = useState<RisikoLevel | "Semua">("Semua");
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<(typeof hasilSkrining)[0] | null>(null);

  const filtered = hasilSkrining.filter((s) => {
    const matchRisiko = filterRisiko === "Semua" || s.risiko === filterRisiko;
    const matchSearch = s.nama.toLowerCase().includes(search.toLowerCase());
    return matchRisiko && matchSearch;
  });

  const counts = {
    Tinggi: hasilSkrining.filter((s) => s.risiko === "Tinggi").length,
    Sedang: hasilSkrining.filter((s) => s.risiko === "Sedang").length,
    Rendah: hasilSkrining.filter((s) => s.risiko === "Rendah").length,
  };

  const handleFilter = (risiko: RisikoLevel | "Semua") => {
    const next = filterRisiko === risiko ? "Semua" : risiko;
    setFilterRisiko(next);
    if (next !== "Semua") toast(`Filter aktif: ${next}`, { icon: risiko === "Tinggi" ? "🔴" : risiko === "Sedang" ? "🟡" : "🟢", duration: 1500 });
  };

  return (
    <div className="space-y-5">
      <div className="grid grid-cols-3 gap-4">
        <SummaryCard label="Risiko Tinggi" count={counts.Tinggi} color="red" active={filterRisiko === "Tinggi"} onClick={() => handleFilter("Tinggi")} />
        <SummaryCard label="Risiko Sedang" count={counts.Sedang} color="yellow" active={filterRisiko === "Sedang"} onClick={() => handleFilter("Sedang")} />
        <SummaryCard label="Risiko Rendah" count={counts.Rendah} color="green" active={filterRisiko === "Rendah"} onClick={() => handleFilter("Rendah")} />
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 border-b border-gray-100">
          <div className="flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-green-600" />
            <h3 className="text-gray-800 font-semibold">Hasil Skrining — April 2026</h3>
            {filterRisiko !== "Semua" && (
              <span className="text-xs bg-green-100 text-green-700 px-2 py-0.5 rounded-full border border-green-200 flex items-center gap-1">
                Filter: {filterRisiko}
                <button onClick={() => setFilterRisiko("Semua")} className="hover:text-green-900 transition-colors ml-0.5 cursor-pointer"><X className="w-3 h-3" /></button>
              </span>
            )}
          </div>
          <div className="relative group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-green-500 transition-colors" />
            <input type="text" placeholder="Cari nama pasien..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 hover:border-gray-300 bg-gray-50 transition-all" />
          </div>
        </div>

        <div className="divide-y divide-gray-50">
          {filtered.map((item, i) => {
            const cfg = risikoConfig[item.risiko];
            const KatIcon = kategoriIconMap[item.kategori];
            return (
              <div key={i} className="flex items-center gap-4 px-5 py-4 hover:bg-gray-50 active:bg-gray-100 transition-colors cursor-pointer group/item" onClick={() => setSelected(item)}>
                <div className={`w-1 h-10 rounded-full flex-shrink-0 transition-all duration-200 group-hover/item:h-12 ${item.risiko === "Tinggi" ? "bg-red-500" : item.risiko === "Sedang" ? "bg-yellow-400" : "bg-green-500"}`} />
                <div className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 transition-transform duration-150 group-hover/item:scale-110 ${kategoriColorMap[item.kategori]}`}><KatIcon className="w-4 h-4" /></div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-800 group-hover/item:text-green-700 transition-colors">{item.nama}</p>
                  <p className="text-xs text-gray-500 truncate">{item.kondisi}</p>
                </div>
                <div className="flex items-center gap-3 flex-shrink-0">
                  <span className={`hidden sm:inline-flex items-center gap-1 text-xs px-2.5 py-1 rounded-full border ${cfg.bg} ${cfg.border} ${cfg.color}`}><cfg.icon className="w-3 h-3" />{cfg.label}</span>
                  <ChevronRight className="w-4 h-4 text-gray-300 group-hover/item:text-green-500 group-hover/item:translate-x-0.5 transition-all" />
                </div>
              </div>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="py-14 text-center">
            <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center mx-auto mb-3"><CheckCircle className="w-6 h-6 text-green-400" /></div>
            <p className="text-gray-500 text-sm font-medium">Tidak ada hasil yang sesuai</p>
            {(search || filterRisiko !== "Semua") && <button onClick={() => { setSearch(""); setFilterRisiko("Semua"); }} className="mt-3 text-xs text-green-600 hover:text-green-700 underline underline-offset-2 cursor-pointer">Reset filter</button>}
          </div>
        )}
      </div>

      <div>
        <h3 className="text-gray-700 font-semibold mb-3">Parameter Skrining</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {kriteriaData.map((k) => (
            <div key={k.judul} className={`bg-white rounded-xl border p-4 ${k.border} hover:shadow-md transition-shadow`}>
              <div className="flex items-center gap-2 mb-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${k.bg}`}><k.icon className={`w-4 h-4 ${k.color}`} /></div>
                <div><p className={`text-sm font-semibold ${k.color}`}>{k.judul}</p><p className="text-xs text-gray-400">{k.kategori}</p></div>
              </div>
              <ul className="space-y-1.5">
                {k.kriteria.map((kr, i) => (
                  <li key={i} className="flex items-start gap-2 text-xs text-gray-600">
                    <div className={`w-1.5 h-1.5 rounded-full mt-1.5 flex-shrink-0 ${k.color.replace("text-", "bg-")}`} />{kr}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {selected && <DetailDrawer item={selected} onClose={() => setSelected(null)} />}
    </div>
  );
}
