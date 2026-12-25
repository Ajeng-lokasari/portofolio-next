"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const kelasInput =
  "mt-1 w-full rounded-lg border border-input bg-card p-2 text-foreground";

const kelasError = "mt-1 text-sm text-aksen";

export default function FormKontak() {
  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [hp, setHp] = useState("");
  const [keperluan, setKeperluan] = useState("");
  const [pesan, setPesan] = useState("");
  const [error, setError] = useState({});
  const [berhasil, setBerhasil] = useState(false);

  function kirim(e) {
    e.preventDefault();
    const errorBaru = {};
    const namaBersih = nama.trim();
    const emailBersih = email.trim();
    const hpAngka = hp.replace(/\D/g, "");
    const pesanBersih = pesan.trim();

    if (!namaBersih) {
      errorBaru.nama = "Nama wajib diisi.";
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailBersih)) {
      errorBaru.email = "Masukkan alamat email yang valid, contoh nama@gmail.com.";
    }

    if (hpAngka.length < 10 || hpAngka.length > 15) {
      errorBaru.hp = "Nomor HP harus terdiri dari 10 sampai 15 angka.";
    }

    if (!keperluan) {
      errorBaru.keperluan = "Pilih salah satu keperluan.";
    }

    if (pesanBersih.length < 10) {
      errorBaru.pesan = "Pesan minimal 10 karakter.";
    }

    setError(errorBaru);

    if (Object.keys(errorBaru).length === 0) {
      setBerhasil(true);
    } else {
      setBerhasil(false);
    }
  }

  return (
    <form onSubmit={kirim} noValidate className="space-y-4">
      <div>
        <label htmlFor="nama" className="block font-semibold text-foreground">
          Nama lengkap
        </label>
        <input
          type="text"
          id="nama"
          name="nama"
          value={nama}
          onChange={(e) => setNama(e.target.value)}
          placeholder="Contoh: Budi Santoso"
          className={kelasInput}
        />
        {error.nama && <p className={kelasError}>{error.nama}</p>}
      </div>

      <div>
        <label htmlFor="email" className="block font-semibold text-foreground">
          Email
        </label>
        <input
          type="email"
          id="email"
          name="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="nama@gmail.com"
          className={kelasInput}
        />
        {error.email && <p className={kelasError}>{error.email}</p>}
      </div>

      <div>
        <label htmlFor="hp" className="block font-semibold text-foreground">
          Nomor HP
        </label>
        <input
          type="tel"
          id="hp"
          name="hp"
          value={hp}
          onChange={(e) => setHp(e.target.value)}
          placeholder="081234567890"
          className={kelasInput}
        />
        {error.hp && <p className={kelasError}>{error.hp}</p>}
      </div>

      <div>
        <label htmlFor="keperluan" className="block font-semibold text-foreground">
          Keperluan
        </label>
        <select
          id="keperluan"
          name="keperluan"
          value={keperluan}
          onChange={(e) => setKeperluan(e.target.value)}
          className={kelasInput}
        >
          <option value="">-- Pilih keperluan --</option>
          <option value="bertanya">Bertanya</option>
          <option value="kerja-sama">Kerja sama proyek</option>
          <option value="lainnya">Lainnya</option>
        </select>
        {error.keperluan && <p className={kelasError}>{error.keperluan}</p>}
      </div>

      <div>
        <label htmlFor="pesan" className="block font-semibold text-foreground">
          Pesan
        </label>
        <textarea
          id="pesan"
          name="pesan"
          rows="4"
          value={pesan}
          onChange={(e) => setPesan(e.target.value)}
          placeholder="Tulis pesanmu di sini"
          className={kelasInput}
        />
        {error.pesan && <p className={kelasError}>{error.pesan}</p>}
      </div>

      <Button type="submit" size="lg">
        Kirim Pesan
      </Button>

      {berhasil && (
        <p className="rounded-lg bg-green-100 p-3 text-green-800 dark:bg-green-900 dark:text-green-100">
          Terima kasih, {nama.trim()}! Pesanmu sudah lolos pemeriksaan.
        </p>
      )}
    </form>
  );
}