import { useState } from "react";
import Navbar from "./components/Navbar.jsx";
import Ekskul from "./pages/Ekskul.jsx";
import { RiHourglassLine } from "@remixicon/react";

export default function App() {
  const [aktif, setAktif] = useState("ekskul");
  return (
    <div className="app">
      <Navbar aktif={aktif} setAktif={setAktif} />
      {aktif === "ekskul" ? (
        <Ekskul />
      ) : (
        <div className="card kosong">
          <RiHourglassLine size={18} /> Halaman "{aktif}" belum dibuat
        </div>
      )}
    </div>
  );
}
