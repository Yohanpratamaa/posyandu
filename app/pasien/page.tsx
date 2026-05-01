// app/pasien/page.tsx — Halaman Data Pasien (route: "/pasien")
// Taruh file ini di: src/app/pasien/page.tsx  (atau app/pasien/page.tsx)
// PERHATIAN: Ganti semua import "@/..." sesuai path alias project Next.js Anda

"use client";

import { useState } from "react";
import {
  Search, Plus, Filter, Baby, Heart, PersonStanding,
  User, X, Save, ChevronDown, Eye, Trash2,
  Loader2, AlertCircle, CheckCircle2, XCircle,
} from "lucide-react";
import { toast } from "sonner";
import { dataPasien, type Pasien, type KategoriPasien } from "@/lib/mockData";
import { Tooltip } from "@/components/Tooltip";

// ─── Config ──────────────────────────────────────────────────────────────────
const kategoriConfig = {
  Balita: { icon: Baby, color: "text-emerald-600", bg: "bg-emerald-50", border: "border-emerald-200" },
  "Ibu Menyusui": { icon: Heart, color: "text-pink-600", bg: "bg-pink-50", border: "border-pink-200" },
  Lansia: { icon: PersonStanding, color: "text-orange-600", bg: "bg-orange-50", border: "border-orange-200" },
};

const statusGiziConfig: Record<string, { color: string; bg: string }> = {
  Baik: { color: "text-green-700", bg: "bg-green-100" },
  Kurang: { color: "text-yellow-700", bg: "bg-yellow-100" },
  Lebih: { color: "text-orange-700", bg: "bg-orange-100" },
  Buruk: { color: "text-red-700", bg: "bg-red-100" },
};

function hitungUmur(tanggalLahir: string) {
  const today = new Date(2026, 3, 28);
  const birth = new Date(tanggalLahir);
  const diffMs = today.getTime() - birth.getTime();
  const diffYears = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 365.25));
  const diffMonths = Math.floor(diffMs / (1000 * 60 * 60 * 24 * 30.44));
  if (diffYears < 5) return `${diffMonths} bln`;
  return `${diffYears} thn`;
}

// ─── Types ────────────────────────────────────────────────────────────────────
interface FormData {
  nama: string; nik: string; tanggalLahir: string; jenisKelamin: string;
  alamat: string; namaWali: string; bb: string; tb: string; lk: string;
  bbIbu: string; sistolik: string; diastolik: string;
}
type FormErrors = Partial<Record<keyof FormData, string>>;

function validate(data: FormData, kategori: KategoriPasien): FormErrors {
  const errs: FormErrors = {};
  if (!data.nama.trim()) errs.nama = "Nama lengkap wajib diisi";
  else if (data.nama.trim().length < 3) errs.nama = "Nama minimal 3 karakter";
  if (!data.nik.trim()) errs.nik = "NIK wajib diisi";
  else if (!/^\d{16}$/.test(data.nik)) errs.nik = "NIK harus tepat 16 digit angka";
  if (!data.tanggalLahir) errs.tanggalLahir = "Tanggal lahir wajib diisi";
  if (!data.alamat.trim()) errs.alamat = "Alamat wajib diisi";
  if (kategori === "Balita") {
    if (!data.namaWali.trim()) errs.namaWali = "Nama wali wajib diisi";
    if (!data.bb || parseFloat(data.bb) <= 0 || parseFloat(data.bb) > 60) errs.bb = "Berat badan tidak valid (0–60 kg)";
    if (!data.tb || parseFloat(data.tb) <= 0 || parseFloat(data.tb) > 130) errs.tb = "Tinggi badan tidak valid (0–130 cm)";
  }
  if (kategori === "Ibu Menyusui") {
    if (!data.bbIbu || parseFloat(data.bbIbu) <= 0) errs.bbIbu = "Berat badan tidak valid";
  }
  if (kategori === "Lansia") {
    if (!data.sistolik || parseInt(data.sistolik) < 60) errs.sistolik = "Sistolik tidak valid";
    if (!data.diastolik || parseInt(data.diastolik) < 40) errs.diastolik = "Diastolik tidak valid";
  }
  return errs;
}

// ─── Sub-components ───────────────────────────────────────────────────────────
interface FieldProps {
  label: string; placeholder?: string; type?: string;
  value: string; onChange: (v: string) => void; onBlur?: () => void;
  error?: string; required?: boolean; hint?: string;
}

function FormField({ label, placeholder, type = "text", value, onChange, onBlur, error, required, hint }: FieldProps) {
  return (
    <div>
      <label className="block text-sm text-gray-600 mb-1">
        {label}{required && <span className="text-red-500 ml-0.5">*</span>}
      </label>
      <input
        type={type} placeholder={placeholder} value={value}
        onChange={(e) => onChange(e.target.value)} onBlur={onBlur}
        className={`w-full border rounded-lg px-3 py-2 text-sm transition-all focus:outline-none focus:ring-2 ${
          error
            ? "border-red-400 bg-red-50 focus:ring-red-300 text-red-800 placeholder:text-red-300"
            : "border-gray-200 bg-gray-50 focus:ring-green-400 focus:border-green-400 text-gray-700 hover:border-gray-300"
        }`}
      />
      {error && <p className="mt-1 text-xs text-red-500 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{error}</p>}
      {!error && hint && <p className="mt-1 text-xs text-gray-400">{hint}</p>}
    </div>
  );
}

function DetailModal({ pasien, onClose }: { pasien: Pasien; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b" style={{ background: "linear-gradient(135deg, #15803d, #166534)" }}>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center">
              <User className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-white font-semibold text-sm">{pasien.nama}</h3>
              <p className="text-white/70 text-xs">{pasien.id} · {pasien.kategori}</p>
            </div>
          </div>
          <button onClick={onClose} className="text-white/70 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-all active:scale-95 cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>
        <div className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div><p className="text-xs text-gray-400">NIK</p><p className="text-sm text-gray-700">{pasien.nik}</p></div>
            <div><p className="text-xs text-gray-400">Jenis Kelamin</p><p className="text-sm text-gray-700">{pasien.jenisKelamin === "L" ? "Laki-laki" : "Perempuan"}</p></div>
            <div><p className="text-xs text-gray-400">Tanggal Lahir</p><p className="text-sm text-gray-700">{pasien.tanggalLahir}</p></div>
            <div><p className="text-xs text-gray-400">Umur</p><p className="text-sm text-gray-700">{hitungUmur(pasien.tanggalLahir)}</p></div>
          </div>
          <div className="col-span-2"><p className="text-xs text-gray-400">Alamat</p><p className="text-sm text-gray-700">{pasien.alamat}</p></div>
          {pasien.namaWali && <div><p className="text-xs text-gray-400">Nama Wali</p><p className="text-sm text-gray-700">{pasien.namaWali}</p></div>}
          {pasien.kategori === "Balita" && (
            <div>
              <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Data Kesehatan Balita</p>
              <div className="grid grid-cols-3 gap-3">
                <div className="bg-emerald-50 text-emerald-700 rounded-lg p-3"><p className="text-xs opacity-70">Berat Badan</p><p className="text-sm font-semibold">{pasien.beratBadan} kg</p></div>
                <div className="bg-blue-50 text-blue-700 rounded-lg p-3"><p className="text-xs opacity-70">Tinggi Badan</p><p className="text-sm font-semibold">{pasien.tinggiBadan} cm</p></div>
                <div className="bg-purple-50 text-purple-700 rounded-lg p-3"><p className="text-xs opacity-70">Lingkar Kepala</p><p className="text-sm font-semibold">{pasien.lingkarKepala} cm</p></div>
              </div>
            </div>
          )}
          {pasien.kategori === "Lansia" && (
            <div>
              <p className="text-xs text-gray-400 mb-2 uppercase tracking-wider">Tekanan Darah</p>
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-orange-50 text-orange-700 rounded-lg p-3"><p className="text-xs opacity-70">Sistolik</p><p className="text-sm font-semibold">{pasien.tekananDarahSistolik} mmHg</p></div>
                <div className="bg-orange-50 text-orange-700 rounded-lg p-3"><p className="text-xs opacity-70">Diastolik</p><p className="text-sm font-semibold">{pasien.tekananDarahDiastolik} mmHg</p></div>
              </div>
            </div>
          )}
        </div>
        <div className="px-5 pb-5 flex justify-end">
          <button onClick={onClose} className="px-4 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 active:scale-95 rounded-lg transition-all cursor-pointer">Tutup</button>
        </div>
      </div>
    </div>
  );
}

function ConfirmDeleteModal({ pasien, onConfirm, onCancel, isDeleting }: { pasien: Pasien; onConfirm: () => void; onCancel: () => void; isDeleting: boolean }) {
  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl p-5">
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mx-auto mb-4">
          <Trash2 className="w-6 h-6 text-red-600" />
        </div>
        <h3 className="text-gray-800 font-semibold text-center mb-1">Hapus Data Pasien?</h3>
        <p className="text-center text-sm text-gray-800 font-medium">{pasien.nama}</p>
        <div className="bg-red-50 border border-red-100 rounded-lg p-3 mt-3">
          <p className="text-xs text-red-600 flex items-start gap-1.5">
            <AlertCircle className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" />
            Tindakan ini tidak dapat dibatalkan. Semua riwayat kesehatan pasien akan ikut terhapus.
          </p>
        </div>
        <div className="flex gap-3 mt-4">
          <button onClick={onCancel} disabled={isDeleting} className="flex-1 py-2.5 rounded-lg text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 active:scale-95 transition-all disabled:opacity-50 cursor-pointer">Batal</button>
          <button onClick={onConfirm} disabled={isDeleting} className="flex-1 py-2.5 rounded-lg text-sm text-white bg-red-600 hover:bg-red-700 active:scale-95 transition-all flex items-center justify-center gap-2 disabled:opacity-60 cursor-pointer">
            {isDeleting ? <><Loader2 className="w-4 h-4 animate-spin" />Menghapus...</> : <><Trash2 className="w-4 h-4" />Hapus</>}
          </button>
        </div>
      </div>
    </div>
  );
}

function TambahPasienModal({ onClose }: { onClose: () => void }) {
  const [kategori, setKategori] = useState<KategoriPasien>("Balita");
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormData, boolean>>>({});
  const [form, setForm] = useState<FormData>({ nama: "", nik: "", tanggalLahir: "", jenisKelamin: "Laki-laki", alamat: "", namaWali: "", bb: "", tb: "", lk: "", bbIbu: "", sistolik: "", diastolik: "" });

  const setField = (key: keyof FormData, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (touched[key]) {
      const errs = validate({ ...form, [key]: value }, kategori);
      setErrors((prev) => ({ ...prev, [key]: errs[key] }));
    }
  };
  const markTouched = (key: keyof FormData) => setTouched((prev) => ({ ...prev, [key]: true }));

  const handleSave = async () => {
    const allTouched = Object.keys(form).reduce((acc, k) => ({ ...acc, [k]: true }), {});
    setTouched(allTouched);
    const errs = validate(form, kategori);
    setErrors(errs);
    if (Object.keys(errs).length > 0) {
      toast.error("Data tidak lengkap", { description: `${Object.keys(errs).length} field perlu diperbaiki.` });
      return;
    }
    setIsLoading(true);
    await new Promise((r) => setTimeout(r, 1800));
    setIsLoading(false);
    toast.success("Pasien berhasil ditambahkan!", { description: `${form.nama} terdaftar sebagai ${kategori}.` });
    onClose();
  };

  const errorCount = Object.keys(errors).length;

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl w-full max-w-lg shadow-2xl overflow-hidden">
        <div className="flex items-center justify-between p-5 border-b" style={{ background: "linear-gradient(135deg, #15803d, #166534)" }}>
          <div>
            <h3 className="text-white font-semibold">Tambah Pasien Baru</h3>
            <p className="text-white/70 text-xs">Kolom bertanda <span className="text-red-300">*</span> wajib diisi</p>
          </div>
          <button onClick={onClose} disabled={isLoading} className="text-white/70 hover:text-white hover:bg-white/20 p-1.5 rounded-lg transition-all active:scale-95 disabled:cursor-not-allowed cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {errorCount > 0 && (
          <div className="mx-5 mt-4 px-3 py-2.5 bg-red-50 border border-red-200 rounded-lg flex items-center gap-2">
            <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
            <p className="text-xs text-red-600">{errorCount} field belum valid. Periksa kembali sebelum menyimpan.</p>
          </div>
        )}

        <div className="p-5 space-y-4 max-h-[60vh] overflow-y-auto">
          <FormField label="Nama Lengkap" placeholder="Masukkan nama lengkap pasien" value={form.nama} onChange={(v) => setField("nama", v)} onBlur={() => markTouched("nama")} error={errors.nama} required />
          <FormField label="NIK" placeholder="16 digit NIK" value={form.nik} onChange={(v) => setField("nik", v.replace(/\D/g, "").slice(0, 16))} onBlur={() => markTouched("nik")} error={errors.nik} hint={form.nik ? `${form.nik.length}/16 digit` : undefined} required />
          <div className="grid grid-cols-2 gap-3">
            <FormField label="Tanggal Lahir" type="date" value={form.tanggalLahir} onChange={(v) => setField("tanggalLahir", v)} onBlur={() => markTouched("tanggalLahir")} error={errors.tanggalLahir} required />
            <div>
              <label className="block text-sm text-gray-600 mb-1">Jenis Kelamin</label>
              <div className="relative">
                <select value={form.jenisKelamin} onChange={(e) => setField("jenisKelamin", e.target.value)} className="w-full border border-gray-200 rounded-lg px-3 py-2 text-sm bg-gray-50 appearance-none focus:outline-none focus:ring-2 focus:ring-green-400 hover:border-gray-300 transition-all cursor-pointer">
                  <option>Laki-laki</option><option>Perempuan</option>
                </select>
                <ChevronDown className="absolute right-3 top-2.5 w-4 h-4 text-gray-400 pointer-events-none" />
              </div>
            </div>
          </div>
          <div>
            <label className="block text-sm text-gray-600 mb-1">Kategori Pasien <span className="text-red-500">*</span></label>
            <div className="flex gap-2">
              {(["Balita", "Ibu Menyusui", "Lansia"] as KategoriPasien[]).map((k) => (
                <button key={k} onClick={() => { setKategori(k); setErrors({}); }} className={`flex-1 py-2 text-xs rounded-lg border transition-all active:scale-95 cursor-pointer ${kategori === k ? "bg-green-600 text-white border-green-600 shadow-sm" : "bg-white text-gray-600 border-gray-200 hover:border-green-300 hover:bg-green-50"}`}>{k}</button>
              ))}
            </div>
          </div>
          <FormField label="Alamat" placeholder="Jl. Contoh No. 1, RT/RW" value={form.alamat} onChange={(v) => setField("alamat", v)} onBlur={() => markTouched("alamat")} error={errors.alamat} required />
          {kategori === "Balita" && (
            <>
              <FormField label="Nama Wali / Orang Tua" placeholder="Nama ibu / ayah" value={form.namaWali} onChange={(v) => setField("namaWali", v)} onBlur={() => markTouched("namaWali")} error={errors.namaWali} required />
              <div className="grid grid-cols-3 gap-3">
                <FormField label="BB (kg)" placeholder="0.0" type="number" value={form.bb} onChange={(v) => setField("bb", v)} onBlur={() => markTouched("bb")} error={errors.bb} required />
                <FormField label="TB (cm)" placeholder="0" type="number" value={form.tb} onChange={(v) => setField("tb", v)} onBlur={() => markTouched("tb")} error={errors.tb} required />
                <FormField label="LK (cm)" placeholder="0" type="number" value={form.lk} onChange={(v) => setField("lk", v)} onBlur={() => markTouched("lk")} error={errors.lk} />
              </div>
            </>
          )}
          {kategori === "Ibu Menyusui" && <FormField label="Berat Badan (kg)" placeholder="55" type="number" value={form.bbIbu} onChange={(v) => setField("bbIbu", v)} onBlur={() => markTouched("bbIbu")} error={errors.bbIbu} required />}
          {kategori === "Lansia" && (
            <div className="grid grid-cols-2 gap-3">
              <FormField label="Sistolik (mmHg)" placeholder="120" type="number" value={form.sistolik} onChange={(v) => setField("sistolik", v)} onBlur={() => markTouched("sistolik")} error={errors.sistolik} required />
              <FormField label="Diastolik (mmHg)" placeholder="80" type="number" value={form.diastolik} onChange={(v) => setField("diastolik", v)} onBlur={() => markTouched("diastolik")} error={errors.diastolik} required />
            </div>
          )}
        </div>

        <div className="px-5 pb-5 flex gap-3 justify-end border-t border-gray-100 pt-4">
          <button onClick={onClose} disabled={isLoading} className="px-4 py-2 text-sm text-gray-600 bg-gray-100 hover:bg-gray-200 active:scale-95 rounded-lg transition-all disabled:opacity-50 cursor-pointer">Batal</button>
          <Tooltip label="Simpan data pasien">
            <button onClick={handleSave} disabled={isLoading} className="px-4 py-2 text-sm text-white rounded-lg flex items-center gap-2 transition-all active:scale-95 disabled:opacity-60 cursor-pointer hover:brightness-110" style={{ backgroundColor: "#15803d" }}>
              {isLoading ? <><Loader2 className="w-4 h-4 animate-spin" />Menyimpan...</> : <><Save className="w-4 h-4" />Simpan Data</>}
            </button>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function PasienPage() {
  const [search, setSearch] = useState("");
  const [filterKategori, setFilterKategori] = useState<KategoriPasien | "Semua">("Semua");
  const [selectedPasien, setSelectedPasien] = useState<Pasien | null>(null);
  const [showTambah, setShowTambah] = useState(false);
  const [deleteTarget, setDeleteTarget] = useState<Pasien | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);
  const [pasienList, setPasienList] = useState<Pasien[]>(dataPasien);
  const [hoveredRow, setHoveredRow] = useState<string | null>(null);

  const filtered = pasienList.filter((p) => {
    const matchSearch = p.nama.toLowerCase().includes(search.toLowerCase()) || p.id.includes(search);
    const matchKategori = filterKategori === "Semua" || p.kategori === filterKategori;
    return matchSearch && matchKategori;
  });

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setIsDeleting(true);
    await new Promise((r) => setTimeout(r, 1200));
    setPasienList((prev) => prev.filter((p) => p.id !== deleteTarget.id));
    setIsDeleting(false);
    toast.success("Data pasien dihapus", { description: `${deleteTarget.nama} telah dihapus dari sistem.` });
    setDeleteTarget(null);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 group">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-green-500 transition-colors" />
          <input type="text" placeholder="Cari nama atau ID pasien..." value={search} onChange={(e) => setSearch(e.target.value)} className="w-full pl-10 pr-9 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-green-400 focus:border-green-400 hover:border-gray-300 bg-white transition-all" />
          {search && <Tooltip label="Hapus pencarian"><button onClick={() => setSearch("")} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-300 hover:text-gray-600 transition-colors active:scale-90 cursor-pointer"><X className="w-4 h-4" /></button></Tooltip>}
        </div>
        <div className="flex gap-2">
          <div className="flex rounded-lg border border-gray-200 overflow-hidden bg-white">
            {(["Semua", "Balita", "Ibu Menyusui", "Lansia"] as const).map((k) => (
              <Tooltip key={k} label={`Filter: ${k}`}>
                <button onClick={() => { setFilterKategori(k); if (k !== "Semua") toast(`Menampilkan: ${k}`, { icon: "🔍", duration: 1500 }); }} className={`px-3 py-2 text-xs transition-all whitespace-nowrap active:scale-95 cursor-pointer ${filterKategori === k ? "bg-green-600 text-white" : "text-gray-600 hover:bg-green-50 hover:text-green-700"}`}>{k}</button>
              </Tooltip>
            ))}
          </div>
          <Tooltip label="Tambah pasien baru">
            <button onClick={() => setShowTambah(true)} className="flex items-center gap-2 px-4 py-2 text-sm text-white rounded-lg transition-all active:scale-95 hover:brightness-110 shadow-sm hover:shadow-md cursor-pointer" style={{ backgroundColor: "#15803d" }}>
              <Plus className="w-4 h-4" /><span className="hidden sm:inline">Tambah Pasien</span>
            </button>
          </Tooltip>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 border-b border-gray-100">
          <h3 className="text-gray-800 font-semibold">Daftar Pasien</h3>
          <div className="flex items-center gap-3">
            {search && <span className="text-xs text-blue-600 bg-blue-50 px-2 py-0.5 rounded-full border border-blue-200">Pencarian: "{search}"</span>}
            <span className="text-xs text-gray-400">{filtered.length} pasien ditemukan</span>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-50">
                <th className="text-left px-5 py-3 text-xs text-gray-500 font-medium">ID / Nama</th>
                <th className="text-left px-5 py-3 text-xs text-gray-500 font-medium">Kategori</th>
                <th className="text-left px-5 py-3 text-xs text-gray-500 font-medium hidden md:table-cell">Umur</th>
                <th className="text-left px-5 py-3 text-xs text-gray-500 font-medium hidden lg:table-cell">Data Utama</th>
                <th className="text-left px-5 py-3 text-xs text-gray-500 font-medium hidden md:table-cell">Status</th>
                <th className="px-5 py-3 text-xs text-gray-500 font-medium text-center">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filtered.map((p) => {
                const cfg = kategoriConfig[p.kategori];
                const isHovered = hoveredRow === p.id;
                return (
                  <tr key={p.id} className="transition-all duration-150 cursor-pointer group/row" style={{ backgroundColor: isHovered ? "#f0fdf4" : undefined }} onMouseEnter={() => setHoveredRow(p.id)} onMouseLeave={() => setHoveredRow(null)} onClick={() => setSelectedPasien(p)}>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${cfg.bg} flex items-center justify-center flex-shrink-0 transition-transform duration-150 ${isHovered ? "scale-110" : ""}`}>
                          <cfg.icon className={`w-4 h-4 ${cfg.color}`} />
                        </div>
                        <div>
                          <p className="text-sm text-gray-800 font-medium group-hover/row:text-green-700 transition-colors">{p.nama}</p>
                          <p className="text-xs text-gray-400">{p.id}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-5 py-3.5"><span className={`text-xs px-2 py-1 rounded-full border ${cfg.bg} ${cfg.color} ${cfg.border}`}>{p.kategori}</span></td>
                    <td className="px-5 py-3.5 hidden md:table-cell"><span className="text-sm text-gray-600">{hitungUmur(p.tanggalLahir)}</span></td>
                    <td className="px-5 py-3.5 hidden lg:table-cell">
                      {p.kategori === "Balita" && <span className="text-xs text-gray-500">{p.beratBadan} kg · {p.tinggiBadan} cm</span>}
                      {p.kategori === "Ibu Menyusui" && <span className="text-xs text-gray-500">{p.beratBadanIbu} kg · {p.statusLaktasi}</span>}
                      {p.kategori === "Lansia" && <span className="text-xs text-gray-500">{p.tekananDarahSistolik}/{p.tekananDarahDiastolik} mmHg</span>}
                    </td>
                    <td className="px-5 py-3.5 hidden md:table-cell">
                      {p.statusGizi ? <span className={`text-xs px-2 py-0.5 rounded-full ${statusGiziConfig[p.statusGizi]?.bg} ${statusGiziConfig[p.statusGizi]?.color}`}>{p.statusGizi}</span>
                        : p.kondisiUmum ? <span className="text-xs text-gray-500">{p.kondisiUmum}</span>
                        : <span className="text-xs text-green-600 bg-green-50 px-2 py-0.5 rounded-full">Aktif</span>}
                    </td>
                    <td className="px-5 py-3.5">
                      <div className="flex items-center justify-center gap-1" onClick={(e) => e.stopPropagation()}>
                        <Tooltip label="Lihat detail"><button onClick={() => setSelectedPasien(p)} className="p-1.5 rounded-lg text-gray-400 hover:text-green-600 hover:bg-green-50 active:scale-90 transition-all cursor-pointer"><Eye className="w-4 h-4" /></button></Tooltip>
                        <Tooltip label="Hapus pasien"><button onClick={() => setDeleteTarget(p)} className="p-1.5 rounded-lg text-gray-300 hover:text-red-600 hover:bg-red-50 active:scale-90 transition-all cursor-pointer"><Trash2 className="w-4 h-4" /></button></Tooltip>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {filtered.length === 0 && (
          <div className="py-14 text-center">
            <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center mx-auto mb-3"><Filter className="w-6 h-6 text-gray-300" /></div>
            <p className="text-gray-500 text-sm font-medium">Tidak ada data ditemukan</p>
            <p className="text-gray-400 text-xs mt-1">{search ? `Coba kata kunci lain selain "${search}"` : "Belum ada pasien dalam kategori ini"}</p>
            {search && <button onClick={() => setSearch("")} className="mt-3 text-xs text-green-600 hover:text-green-700 underline underline-offset-2 cursor-pointer">Hapus pencarian</button>}
          </div>
        )}
      </div>

      {selectedPasien && <DetailModal pasien={selectedPasien} onClose={() => setSelectedPasien(null)} />}
      {showTambah && <TambahPasienModal onClose={() => setShowTambah(false)} />}
      {deleteTarget && <ConfirmDeleteModal pasien={deleteTarget} onConfirm={handleDelete} onCancel={() => setDeleteTarget(null)} isDeleting={isDeleting} />}
    </div>
  );
}
