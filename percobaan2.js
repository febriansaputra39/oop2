class Pegawai {
  constructor(nip, nama, gaji) {
    this.nip = nip;
    this.nama = nama;
    this.gaji = gaji;
  }

  kerja() {
    console.log(`${this.nama} sedang bekerja`);
  }

  gajian() {
    console.log(`Gaji ${this.nama} cair ${this.gaji} cihuy`);
  }
}

class Manajer extends Pegawai {
  constructor(nip, nama, gaji, departemen) {
    super(nip, nama, gaji);
    this.departemen = departemen;
  }

  memerintah(Pegawai) {
    console.log(`Manajer ${this.nama} memerintah ${Pegawai}`);
  }

  kerja() {
    console.log(`${this.nama} suruh-suruh`);
  }
}

let Pegawai1 = new Pegawai("P00321", "el kroco", 1050000);
Pegawai1.kerja();

let Manajer1 = new Manajer("M00322", "el manajer", 1500000, "HR");
Manajer1.memerintah(Pegawai1.nama);
Pegawai1.gajian();
Manajer1.kerja();
