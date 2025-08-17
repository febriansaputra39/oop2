// Membuat class Kendaraan
class Kendaraan {
  // --- Private Fields ---
  #harga;
  #tahun;

  // --- Constructor ---
  constructor(nama, jenis, warna, kecepatan, harga, tahun) {
    // Properti publik
    this.nama = nama;
    this.jenis = jenis;
    this.warna = warna;
    this.kecepatan = kecepatan;

    // Properti privat
    this.#harga = harga;
    this.#tahun = tahun;
  }

  // --- Getter & Setter Private ---
  getHarga() {
    return this.#harga;
  }

  setHarga(hargaBaru) {
    if (hargaBaru > 0) {
      this.#harga = hargaBaru;
    } else {
      console.log("Harga tidak valid!");
    }
  }

  getTahun() {
    return this.#tahun;
  }

  // --- Method Publik ---
  nyalakan() {
    console.log(`${this.nama} dinyalakan.`);
  }

  matikan() {
    console.log(`${this.nama} dimatikan.`);
  }

  info() {
    // Gabungkan semua properti dalam satu baris dengan tanda #
    console.log(`${this.nama} | Jenis: ${this.jenis} | Warna: ${this.warna} | Kecepatan: ${this.kecepatan} km/jam | Harga: Rp ${this.#harga} | Tahun: ${this.#tahun}`);
  }
}

// Membuat 2 objek dari class Kendaraan
const motor = new Kendaraan("Yamaha NMAX", "Motor", "Hitam", 120, 32000000, 2022);
const mobil = new Kendaraan("Toyota Avanza", "Mobil", "Putih", 180, 250000000, 2023);

// Menggunakan method dari masing-masing objek
motor.nyalakan();
motor.info();
motor.matikan();

console.log("\n------------------\n");

mobil.nyalakan();
mobil.info();
mobil.matikan();

// Contoh akses getter & setter properti privat
console.log("\n--- Cek akses private ---");
console.log("Harga motor:", motor.getHarga());
motor.setHarga(35000000);
console.log("Harga motor baru:", motor.getHarga());
