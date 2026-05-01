// app/monitoring/page.tsx — Halaman Monitoring (route: "/monitoring")
"use client";

import { useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import {
  TrendingUp,
  TrendingDown,
  Activity,
  Syringe,
  Baby,
  CheckCircle2,
  Clock,
} from "lucide-react";
import {
  riwayatPerkembanganP001,
  riwayatPerkembanganP003,
  standarWHO,
  dataPasien,
} from "@/lib/mockData";

const pasienBalita = dataPasien.filter((p) => p.kategori === "Balita");
const pasienLansia = dataPasien.filter((p) => p.kategori === "Lansia");

const riwayatTDLansia = [
  { bulan: "Nov", sistolik: 150, diastolik: 92 },
  { bulan: "Des", sistolik: 155, diastolik: 95 },
  { bulan: "Jan", sistolik: 148, diastolik: 90 },
  { bulan: "Feb", sistolik: 158, diastolik: 98 },
  { bulan: "Mar", sistolik: 162, diastolik: 100 },
  { bulan: "Apr", sistolik: 160, diastolik: 100 },
];

function buildChartDataBB(pasienId: string) {
  const riwayat =
    pasienId === "P001" ? riwayatPerkembanganP001 : riwayatPerkembanganP003;
  return riwayat.map((r, i) => ({
    bulan: r.bulan,
    aktual: r.beratBadan,
    min: standarWHO[i]?.bbMin ?? null,
    max: standarWHO[i]?.bbMax ?? null,
  }));
}

function buildChartDataTB(pasienId: string) {
  const riwayat =
    pasienId === "P001" ? riwayatPerkembanganP001 : riwayatPerkembanganP003;
  return riwayat.map((r, i) => ({
    bulan: r.bulan,
    aktual: r.tinggiBadan,
    min: standarWHO[i]?.tbMin ?? null,
    max: standarWHO[i]?.tbMax ?? null,
  }));
}

const imunisasiJadwal = [
  { vaksin: "HB0", jadwal: "0–7 hari", status: "Selesai" },
  { vaksin: "BCG + Polio 1", jadwal: "1 bulan", status: "Selesai" },
  { vaksin: "DPT-HB-Hib 1 + Polio 2", jadwal: "2 bulan", status: "Selesai" },
  { vaksin: "DPT-HB-Hib 2 + Polio 3", jadwal: "3 bulan", status: "Selesai" },
  {
    vaksin: "DPT-HB-Hib 3 + Polio 4 + IPV",
    jadwal: "4 bulan",
    status: "Selesai",
  },
  { vaksin: "Campak Rubella (MR)", jadwal: "9 bulan", status: "Selesai" },
  { vaksin: "DPT-HB-Hib Lanjutan", jadwal: "18 bulan", status: "Belum" },
  { vaksin: "Campak Rubella Lanjutan", jadwal: "24 bulan", status: "Belum" },
];

export default function MonitoringPage() {
  const [tab, setTab] = useState<"balita" | "lansia">("balita");
  const [selectedPasienId, setSelectedPasienId] = useState("P001");
  const [chartType, setChartType] = useState<"bb" | "tb">("bb");

  const selectedPasien = dataPasien.find((p) => p.id === selectedPasienId);
  const riwayat =
    selectedPasienId === "P001"
      ? riwayatPerkembanganP001
      : riwayatPerkembanganP003;
  const latestData = riwayat[riwayat.length - 1];
  const prevData = riwayat[riwayat.length - 2];
  const bbDiff =
    latestData && prevData
      ? (latestData.beratBadan - prevData.beratBadan).toFixed(1)
      : null;
  const tbDiff =
    latestData && prevData
      ? (latestData.tinggiBadan - prevData.tinggiBadan).toFixed(1)
      : null;
  const chartData =
    chartType === "bb"
      ? buildChartDataBB(selectedPasienId)
      : buildChartDataTB(selectedPasienId);

  return (
    <div className="space-y-5">
      {/* Tab */}
      <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-1.5 flex gap-1 w-fit">
        {[
          { key: "balita", label: "Pertumbuhan Balita", icon: Baby },
          { key: "lansia", label: "Tekanan Darah Lansia", icon: Activity },
        ].map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key as "balita" | "lansia")}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm transition-all active:scale-95 cursor-pointer ${tab === t.key ? "bg-green-600 text-white shadow-sm" : "text-gray-600 hover:bg-gray-50"}`}
          >
            <t.icon className="w-4 h-4" />
            {t.label}
          </button>
        ))}
      </div>

      {tab === "balita" && (
        <>
          {/* Pilih Pasien */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-4">
            <p className="text-xs text-gray-400 mb-3 uppercase tracking-wider">
              Pilih Pasien Balita
            </p>
            <div className="flex flex-wrap gap-2">
              {pasienBalita.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setSelectedPasienId(p.id)}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg border text-sm transition-all active:scale-95 cursor-pointer ${selectedPasienId === p.id ? "bg-green-600 text-white border-green-600" : "bg-white text-gray-600 border-gray-200 hover:border-green-300"}`}
                >
                  <Baby className="w-3.5 h-3.5" />
                  {p.nama.split(" ")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Mini Stats */}
          {latestData && (
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                {
                  label: "Berat Badan",
                  value: `${latestData.beratBadan} kg`,
                  diff: bbDiff ? `+${bbDiff} kg` : null,
                  positive: parseFloat(bbDiff ?? "0") > 0,
                  color: "emerald",
                },
                {
                  label: "Tinggi Badan",
                  value: `${latestData.tinggiBadan} cm`,
                  diff: tbDiff ? `+${tbDiff} cm` : null,
                  positive: parseFloat(tbDiff ?? "0") > 0,
                  color: "blue",
                },
                {
                  label: "Lingkar Kepala",
                  value: `${latestData.lingkarKepala} cm`,
                  diff: null,
                  positive: true,
                  color: "purple",
                },
                {
                  label: "Status Gizi",
                  value: selectedPasien?.statusGizi ?? "-",
                  diff: null,
                  positive: selectedPasien?.statusGizi === "Baik",
                  color:
                    selectedPasien?.statusGizi === "Baik"
                      ? "emerald"
                      : "orange",
                },
              ].map((s) => {
                const colors: Record<string, string> = {
                  emerald: "text-emerald-700",
                  blue: "text-blue-700",
                  purple: "text-purple-700",
                  orange: "text-orange-700",
                };
                const bgs: Record<string, string> = {
                  emerald: "bg-emerald-50",
                  blue: "bg-blue-50",
                  purple: "bg-purple-50",
                  orange: "bg-orange-50",
                };
                return (
                  <div
                    key={s.label}
                    className="bg-white rounded-xl border border-gray-100 shadow-sm p-4"
                  >
                    <p className="text-xs text-gray-400 mb-1">{s.label}</p>
                    <p className={`text-xl font-bold ${colors[s.color]}`}>
                      {s.value}
                    </p>
                    {s.diff && (
                      <div className="flex items-center gap-1 mt-1">
                        {s.positive ? (
                          <TrendingUp className="w-3 h-3 text-green-500" />
                        ) : (
                          <TrendingDown className="w-3 h-3 text-red-400" />
                        )}
                        <span
                          className={`text-xs ${s.positive ? "text-green-600" : "text-red-500"}`}
                        >
                          {s.diff} dari bulan lalu
                        </span>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Grafik */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h3 className="text-gray-800 font-semibold">
                  Grafik Pertumbuhan — {selectedPasien?.nama}
                </h3>
                <p className="text-xs text-gray-400">
                  Dibandingkan standar WHO
                </p>
              </div>
              <div className="flex gap-2">
                {[
                  { key: "bb", label: "Berat Badan" },
                  { key: "tb", label: "Tinggi Badan" },
                ].map((c) => (
                  <button
                    key={c.key}
                    onClick={() => setChartType(c.key as "bb" | "tb")}
                    className={`px-3 py-1.5 rounded-lg text-xs border transition-all active:scale-95 cursor-pointer ${chartType === c.key ? "bg-green-600 text-white border-green-600" : "text-gray-600 border-gray-200 hover:border-green-300"}`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>
            <ResponsiveContainer width="100%" height={260}>
              <LineChart data={chartData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis
                  dataKey="bulan"
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 10, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #e5e7eb",
                    fontSize: "11px",
                  }}
                  formatter={(value: any, name: any) => [
                    `${value} ${chartType === "bb" ? "kg" : "cm"}`,
                    name === "aktual"
                      ? "Aktual"
                      : name === "min"
                        ? "Min WHO"
                        : "Max WHO",
                  ]}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px" }}
                  formatter={(v) =>
                    v === "aktual"
                      ? "Aktual"
                      : v === "min"
                        ? "Min WHO"
                        : "Max WHO"
                  }
                />
                <Line
                  type="monotone"
                  dataKey="min"
                  stroke="#fbbf24"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="max"
                  stroke="#34d399"
                  strokeDasharray="4 4"
                  strokeWidth={1.5}
                  dot={false}
                />
                <Line
                  type="monotone"
                  dataKey="aktual"
                  stroke="#16a34a"
                  strokeWidth={2.5}
                  dot={{ fill: "#16a34a", r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Imunisasi */}
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="flex items-center gap-2 mb-4">
              <Syringe className="w-4 h-4 text-green-600" />
              <h3 className="text-gray-800 font-semibold">Riwayat Imunisasi</h3>
            </div>
            <div className="space-y-2">
              {imunisasiJadwal.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center justify-between p-3 rounded-lg bg-gray-50"
                >
                  <div className="flex items-center gap-3">
                    {item.status === "Selesai" ? (
                      <CheckCircle2 className="w-4 h-4 text-green-500 flex-shrink-0" />
                    ) : (
                      <Clock className="w-4 h-4 text-gray-300 flex-shrink-0" />
                    )}
                    <div>
                      <p className="text-sm text-gray-700">{item.vaksin}</p>
                      <p className="text-xs text-gray-400">
                        Jadwal: {item.jadwal}
                      </p>
                    </div>
                  </div>
                  <span
                    className={`text-xs px-2 py-0.5 rounded-full ${item.status === "Selesai" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-500"}`}
                  >
                    {item.status}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </>
      )}

      {tab === "lansia" && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <h3 className="text-gray-800 font-semibold mb-3">Daftar Lansia</h3>
            <div className="space-y-2">
              {pasienLansia.map((p) => {
                const isHT = (p.tekananDarahSistolik ?? 0) >= 140;
                return (
                  <div
                    key={p.id}
                    className="flex items-center justify-between p-3 rounded-lg bg-gray-50 border border-gray-100"
                  >
                    <div>
                      <p className="text-sm text-gray-700 font-medium">
                        {p.nama}
                      </p>
                      <p className="text-xs text-gray-400">
                        {p.tekananDarahSistolik}/{p.tekananDarahDiastolik} mmHg
                      </p>
                    </div>
                    <span
                      className={`text-xs px-2 py-0.5 rounded-full ${isHT ? "bg-red-100 text-red-600" : "bg-green-100 text-green-600"}`}
                    >
                      {isHT ? "Hipertensi" : "Normal"}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 shadow-sm p-5">
            <div className="mb-4">
              <h3 className="text-gray-800 font-semibold">
                Grafik Tekanan Darah — Bpk. Slamet Riyadi
              </h3>
              <p className="text-xs text-gray-400">6 bulan terakhir</p>
            </div>
            <ResponsiveContainer width="100%" height={220}>
              <LineChart data={riwayatTDLansia}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f3f4f6" />
                <XAxis
                  dataKey="bulan"
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis
                  tick={{ fontSize: 11, fill: "#9ca3af" }}
                  axisLine={false}
                  tickLine={false}
                  domain={[70, 180]}
                />
                <Tooltip
                  contentStyle={{
                    borderRadius: "8px",
                    border: "1px solid #e5e7eb",
                    fontSize: "11px",
                  }}
                  formatter={(v: any, n: any) => [
                    `${v} mmHg`,
                    n === "sistolik" ? "Sistolik" : "Diastolik",
                  ]}
                />
                <Legend
                  iconType="circle"
                  iconSize={8}
                  wrapperStyle={{ fontSize: "11px" }}
                  formatter={(v) =>
                    v === "sistolik" ? "Sistolik" : "Diastolik"
                  }
                />
                <ReferenceLine
                  y={140}
                  stroke="#ef4444"
                  strokeDasharray="4 4"
                  label={{
                    value: "140 (batas)",
                    fontSize: 10,
                    fill: "#ef4444",
                  }}
                />
                <ReferenceLine
                  y={90}
                  stroke="#f97316"
                  strokeDasharray="4 4"
                  label={{ value: "90 (batas)", fontSize: 10, fill: "#f97316" }}
                />
                <Line
                  type="monotone"
                  dataKey="sistolik"
                  stroke="#ef4444"
                  strokeWidth={2.5}
                  dot={{ fill: "#ef4444", r: 4 }}
                  activeDot={{ r: 6 }}
                />
                <Line
                  type="monotone"
                  dataKey="diastolik"
                  stroke="#f97316"
                  strokeWidth={2}
                  dot={{ fill: "#f97316", r: 3 }}
                />
              </LineChart>
            </ResponsiveContainer>
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="bg-red-50 rounded-lg p-3 text-center">
                <p className="text-xs text-red-400">Sistolik</p>
                <p className="text-lg font-bold text-red-600">160</p>
                <p className="text-xs text-red-400">mmHg</p>
              </div>
              <div className="bg-orange-50 rounded-lg p-3 text-center">
                <p className="text-xs text-orange-400">Diastolik</p>
                <p className="text-lg font-bold text-orange-600">100</p>
                <p className="text-xs text-orange-400">mmHg</p>
              </div>
              <div className="bg-red-50 rounded-lg p-3 text-center">
                <p className="text-xs text-red-400">Status</p>
                <p className="text-sm font-bold text-red-600">HT Grade II</p>
                <p className="text-xs text-red-400">Perlu Rujuk</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
