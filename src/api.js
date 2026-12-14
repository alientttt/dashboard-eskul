export async function jalankanAnalisis(apiUrl, siswa, eskul) {
  const res = await fetch(apiUrl.trim().replace(/\/$/, "") + "/analisis", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ siswa, eskul }),
  });
  if (!res.ok) throw new Error("Server Colab membalas error " + res.status);
  return res.json();
}
