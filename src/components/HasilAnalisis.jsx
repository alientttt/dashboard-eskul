const persen = (x) => (x == null ? "-" : Math.round(x * 100) + "%");
const VONIS = {
  GOODFIT: "pas (tidak overfitting)",
  OVERFITTING: "overfitting",
  UNDERFITTING: "underfitting",
};

function Bar({ nilai }) {
  return (
    <div className="bar">
      <i style={{ width: persen(nilai) }} />
    </div>
  );
}

// Penjelasan dalam bahasa awam untuk satu ekskul
function penjelasan(e) {
  const a = `${e.nama}: dipilih ${e.peminat} siswa, perkiraan ${Math.round(e.estimasi)} benar-benar mendaftar (peluang rata-rata ${persen(e.minat)}).`;
  const b =
    e.lanjut == null
      ? " Data operasional belum diisi, jadi keberlangsungan belum bisa dinilai."
      : ` Peluang bertahan periode berikutnya ${persen(e.lanjut)}.`;
  const c = e.catatan.length
    ? ` Perlu dipertimbangkan: ${e.catatan.join("; ")}.`
    : "";
  return a + b + c;
}

export default function HasilAnalisis({ hasil }) {
  const { ringkasan, ekskul, model } = hasil;
  const prioritas = ekskul
    .filter((e) => e.kategori === "Prioritas")
    .map((e) => e.nama);

  return (
    <section className="card">
      <div className="judul-baris">
        <h3>Laporan Analisis</h3>
        <button className="btn ghost no-print" onClick={() => window.print()}>
          🖨 Cetak / PDF
        </button>
      </div>

      <div className="kpi">
        <div>
          <b>{ringkasan.total_siswa}</b>
          <span>siswa dianalisis</span>
        </div>
        <div>
          <b>{ringkasan.perkiraan_mendaftar}</b>
          <span>perkiraan mendaftar</span>
        </div>
        <div>
          <b>{prioritas.length}</b>
          <span>ekskul prioritas</span>
        </div>
      </div>

      <p className="kesimpulan">
        {prioritas.length ? (
          <>
            Ekskul yang layak diprioritaskan: <b>{prioritas.join(", ")}</b>.
            Keputusan akhir tetap mempertimbangkan anggaran, fasilitas, dan
            pelatih.
          </>
        ) : (
          "Belum ada ekskul yang masuk kategori prioritas pada data ini."
        )}
      </p>

      <div className="scroll">
        <table>
          <thead>
            <tr>
              <th>#</th>
              <th>Ekskul</th>
              <th>Peluang daftar</th>
              <th>Peluang bertahan</th>
              <th>Skor</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {ekskul.map((e, i) => (
              <tr key={e.nama}>
                <td>{i + 1}</td>
                <td>
                  <b>{e.nama}</b>
                </td>
                <td>
                  <Bar nilai={e.minat} />
                  {persen(e.minat)}
                </td>
                <td>
                  <Bar nilai={e.lanjut} />
                  {persen(e.lanjut)}
                </td>
                <td>
                  <b>{persen(e.skor)}</b>
                </td>
                <td>
                  <span className={"tag " + e.kategori}>{e.kategori}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h4>Penjelasan per ekskul</h4>
      <ul className="penjelasan">
        {ekskul.map((e) => (
          <li key={e.nama}>{penjelasan(e)}</li>
        ))}
      </ul>

      <h4>Seberapa bisa dipercaya?</h4>
      <p className="kecil">
        Model minat: F1 validasi {persen(model.minat.cv)},{" "}
        {VONIS[model.minat.vonis]}. Model keberlangsungan: F1 validasi{" "}
        {persen(model.lanjut.cv)}, {VONIS[model.lanjut.vonis]}. Data latih masih
        kecil (200 dan 99 baris), jadi anggap hasil ini sebagai indikasi
        pendukung keputusan, bukan kepastian.
      </p>
    </section>
  );
}
