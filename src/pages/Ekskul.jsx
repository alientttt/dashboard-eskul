import { useState } from "react";
import PanelData from "../components/PanelData.jsx";
import HasilAnalisis from "../components/HasilAnalisis.jsx";
import { jalankanAnalisis } from "../api.js";
import {
  FIELD_SISWA,
  FIELD_ESKUL,
  CONTOH_SISWA,
  CONTOH_ESKUL,
} from "../data.js";
import { RiHourglassLine, RiCloseCircleLine } from "@remixicon/react";

export default function Ekskul() {
  const [apiUrl, setApiUrl] = useState(import.meta.env.VITE_API_URL || "");
  const [siswa, setSiswa] = useState([]);
  const [eskul, setEskul] = useState([]);
  const [hasil, setHasil] = useState(null);
  const [pesan, setPesan] = useState(null);
  const [loading, setLoading] = useState(false);

  const siap = apiUrl.trim() !== "" && siswa.length > 0 && eskul.length > 0;

  async function proses() {
    setLoading(true);
    setPesan({
      type: "loading",
      text: "Model sedang menganalisis data...",
    });

    try {
      const res = await jalankanAnalisis(apiUrl.trim(), siswa, eskul);
      setHasil(res);
      setPesan(null);
    } catch (err) {
      setPesan({
        type: "error",
        text: `Gagal: ${err.message}. Cek URL Colab & pastikan sel API masih berjalan.`,
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <main>
      <div className="grid">
        <section className="card hero">
          <div>
            <span className="chip">Program Pengembangan</span>
            <h1>Ekskul</h1>
            <p>
              Input data minat siswa dan operasional ekskul, lalu biarkan model
              merekomendasikan prioritas pengembangan.
            </p>
          </div>
          <button className="cta" disabled={!siap || loading} onClick={proses}>
            <span>
              {loading ? "Memproses Analisis..." : "Jalankan Analisis"}
            </span>
            <i>{loading ? <RiHourglassLine size={18} /> : "➜"}</i>
          </button>
        </section>

        <section className="card colab-card">
          <div>
            <div className="colab-header">
              <h3>Koneksi ke Colab</h3>
              <span className={`status-dot ${apiUrl.trim() ? "online" : ""}`}>
                {apiUrl.trim() ? "URL Terisi" : "Menunggu URL"}
              </span>
            </div>

            <label className="field-group">
              <span className="field-label">
                URL API Tunnel (dari sel Google Colab)
              </span>
              <input
                type="url"
                placeholder="https://xxxx.trycloudflare.com"
                value={apiUrl}
                onChange={(e) => setApiUrl(e.target.value)}
              />
            </label>
          </div>

          <div className="readiness-box">
            <span className="readiness-title">Syarat Analisis:</span>
            <div className="checklist-pills">
              <span className={`check-pill ${apiUrl.trim() ? "done" : ""}`}>
                {apiUrl.trim() ? "✓" : "1."} URL API
              </span>
              <span className={`check-pill ${siswa.length > 0 ? "done" : ""}`}>
                {siswa.length > 0 ? "✓" : "2."} Siswa ({siswa.length})
              </span>
              <span className={`check-pill ${eskul.length > 0 ? "done" : ""}`}>
                {eskul.length > 0 ? "✓" : "3."} Ekskul ({eskul.length})
              </span>
            </div>

            {pesan && (
              <p
                className={`pesan ${pesan.type === "error" ? "error" : ""}`}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                {pesan.type === "loading" && (
                  <RiHourglassLine size={16} style={{ flexShrink: 0 }} />
                )}
                {pesan.type === "error" && (
                  <RiCloseCircleLine size={16} style={{ flexShrink: 0 }} />
                )}
                <span>{pesan.text}</span>
              </p>
            )}
          </div>
        </section>
      </div>

      <PanelData
        judul="Data minat siswa"
        fields={FIELD_SISWA}
        rows={siswa}
        setRows={setSiswa}
        contoh={CONTOH_SISWA}
      />
      <PanelData
        judul="Data operasional ekskul (periode terbaru)"
        fields={FIELD_ESKUL}
        rows={eskul}
        setRows={setEskul}
        contoh={CONTOH_ESKUL}
      />
      {hasil && <HasilAnalisis hasil={hasil} />}
    </main>
  );
}
