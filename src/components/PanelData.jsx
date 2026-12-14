import { useState } from "react";
import { RiPencilAiLine, RiClipboardLine, RiCheckLine } from "@remixicon/react";

export default function PanelData({ judul, fields, rows, setRows, contoh }) {
  const buatFormKosong = () =>
    Object.fromEntries(fields.map((f) => [f.key, f.opsi ? f.opsi[0] : ""]));

  const [form, setForm] = useState(buatFormKosong);
  const [notifTambah, setNotifTambah] = useState(false);

  const ubah = (key, nilai) => setForm((prev) => ({ ...prev, [key]: nilai }));

  function tambah(e) {
    e.preventDefault();
    const baris = { ...form };
    fields.forEach((f) => {
      if (f.type === "number") baris[f.key] = Number(baris[f.key]);
    });
    setRows([...rows, baris]);
    setForm(buatFormKosong());

    setNotifTambah(true);
    setTimeout(() => setNotifTambah(false), 1600);
  }

  return (
    <section className="card panel-data no-print-form">
      {/* Header Panel */}
      <div className="panel-header">
        <div className="panel-title-group">
          <h3>{judul}</h3>
          <span className={`count-badge ${rows.length > 0 ? "has-data" : ""}`}>
            {rows.length} baris
          </span>
        </div>

        <div className="panel-actions">
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setRows(contoh)}
            title="Isi otomatis dengan data simulasi"
          >
            <RiPencilAiLine size={18} /> Muat contoh
          </button>
          <button
            type="button"
            className="btn ghost danger sm"
            disabled={rows.length === 0}
            onClick={() => setRows([])}
            title="Hapus semua baris data"
          >
            Kosongkan
          </button>
        </div>
      </div>

      {/* Area Form Input (Terpisah secara visual) */}
      <form className="form-box" onSubmit={tambah}>
        <div className="form-box-label">
          <span>Input Baris Baru</span>
          {notifTambah && (
            <span className="toast-mini">
              <RiCheckLine size={18} /> Data ditambahkan
            </span>
          )}
        </div>

        <div className="form-grid">
          {fields.map((f) => (
            <label key={f.key} className="field-group">
              <span className="field-label">
                {f.label}
                {!f.opsi && <i className="req">*</i>}
              </span>

              {f.opsi ? (
                <div className="select-wrap">
                  <select
                    value={form[f.key]}
                    onChange={(e) => ubah(f.key, e.target.value)}
                  >
                    {f.opsi.map((o) => (
                      <option key={o} value={o}>
                        {o}
                      </option>
                    ))}
                  </select>
                </div>
              ) : (
                <input
                  required
                  type={f.type || "text"}
                  step={f.type === "number" ? "any" : undefined}
                  placeholder={
                    f.placeholder || `Isi ${f.label.toLowerCase()}...`
                  }
                  value={form[f.key]}
                  onChange={(e) => ubah(f.key, e.target.value)}
                />
              )}
            </label>
          ))}
        </div>

        <div className="form-footer">
          <button type="submit" className="btn primary">
            <span>+ Tambah ke Tabel</span>
          </button>
        </div>
      </form>

      {/* Area Tabel / Empty State */}
      {rows.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">
            <RiClipboardLine size={24} />
          </div>
          <p className="empty-title">Belum ada {judul.toLowerCase()}</p>
          <p className="empty-desc">
            Lengkapi formulir di atas untuk menambah data secara manual, atau
            gunakan data simulasi.
          </p>
          <button
            type="button"
            className="btn ghost sm"
            onClick={() => setRows(contoh)}
          >
            Muat Data Contoh
          </button>
        </div>
      ) : (
        <div className="table-box">
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th className="col-no">#</th>
                  {fields.map((f) => (
                    <th key={f.key}>{f.label}</th>
                  ))}
                  <th className="col-act">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {rows.map((r, i) => (
                  <tr key={i}>
                    <td className="col-no">{i + 1}</td>
                    {fields.map((f) => (
                      <td key={f.key}>
                        {typeof r[f.key] === "number"
                          ? r[f.key].toLocaleString("id-ID")
                          : r[f.key]}
                      </td>
                    ))}
                    <td className="col-act">
                      <button
                        type="button"
                        className="btn-del"
                        aria-label={`Hapus baris ${i + 1}`}
                        title="Hapus baris ini"
                        onClick={() => setRows(rows.filter((_, j) => j !== i))}
                      >
                        ✕
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}
