import {
  RiHomeLine,
  RiLineChartLine,
  RiGroupLine,
  RiSwordLine,
  RiFileTextLine,
} from "@remixicon/react";

const MENU = [
  { id: "beranda", icon: <RiHomeLine size={18} />, label: "Beranda" },
  { id: "statistik", icon: <RiLineChartLine size={18} />, label: "Statistik" },
  { id: "siswa", icon: <RiGroupLine size={18} />, label: "Siswa" },
  { id: "ekskul", icon: <RiSwordLine size={18} />, label: "Ekstrakurikuler" },
  { id: "laporan", icon: <RiFileTextLine size={18} />, label: "Laporan" },
];

export default function Navbar({ aktif, setAktif }) {
  return (
    <header className="navbar no-print">
      <div className="logo">SD</div>
      <nav className="pill-nav">
        {MENU.map(({ id, icon, label }) => (
          <button
            key={id}
            title={label}
            onClick={() => setAktif(id)}
            className={"pill" + (aktif === id ? " aktif" : "")}
          >
            <span>{icon}</span>
            {aktif === id && <b>{label}</b>}
          </button>
        ))}
      </nav>
      <div className="profil">
        <span className="avatar">A</span>
        <div>
          <b>Admin Sekolah</b>
          <small>Kepala Sekolah</small>
        </div>
      </div>
    </header>
  );
}
