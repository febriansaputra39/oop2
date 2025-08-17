// Kelas Induk (Superclass)
class ResepKueDasar {
  constructor(tepung, gula, telur, mentega) {
    this.tepung = tepung;
    this.gula = gula;
    this.telur = telur;
    this.mentega = mentega;
    this.status = "mentah"; // default
  }

  adukAdonan() {
    if (this.status === "mentah") {
      this.status = "adonan";
      console.log("✅ Adonan berhasil dibuat.");
    } else {
      console.log(`❌ Tidak bisa mengaduk. Status sekarang: ${this.status}`);
    }
  }

  panggang() {
    if (this.status === "adonan") {
      this.status = "matang";
      console.log("🔥 Kue sudah matang.");
    } else {
      console.log(`❌ Tidak bisa memanggang. Status sekarang: ${this.status}`);
    }
  }
}

// Kelas Anak (Subclass) ResepBoluCokelat
class ResepBoluCokelat extends ResepKueDasar {
  constructor(tepung, gula, telur, mentega, bubukCokelat, chocoChips) {
    super(tepung, gula, telur, mentega);
    this.bubukCokelat = bubukCokelat;
    this.chocoChips = chocoChips;
  }

  lelehkanCokelat() {
    if (this.status === "adonan") {
      this.status = "tercampur coklat";
      console.log("🍫 Adonan sudah tercampur coklat.");
    } else {
      console.log(`❌ Tidak bisa mencampur coklat. Status sekarang: ${this.status}`);
    }
  }

  panggang() {
    if (this.status === "tercampur coklat") {
      this.status = "matang";
      console.log("🔥 Bolu coklat sudah matang.");
    } else {
      console.log(`❌ Tidak bisa memanggang bolu coklat. Status sekarang: ${this.status}`);
    }
  }
}

// Kelas Anak (Subclass) ResepBoluPandan
class ResepBoluPandan extends ResepKueDasar {
  constructor(tepung, gula, telur, mentega, perisaPandan) {
    super(tepung, gula, telur, mentega);
    this.perisaPandan = perisaPandan;
  }

  mencampurPerisa() {
    if (this.status === "adonan") {
      this.status = "tercampur perisa";
      console.log("🍃 Adonan sudah tercampur perisa pandan.");
    } else {
      console.log(`❌ Tidak bisa mencampur perisa. Status sekarang: ${this.status}`);
    }
  }

  panggang() {
    if (this.status === "tercampur perisa") {
      this.status = "matang";
      console.log("🔥 Bolu pandan sudah matang.");
    } else {
      console.log(`❌ Tidak bisa memanggang bolu pandan. Status sekarang: ${this.status}`);
    }
  }
}

// Contoh penggunaan
console.log("=== Bolu Cokelat ===");
let boluCokelat = new ResepBoluCokelat("500g", "200g", 4, "100g", "50g", "30g");
boluCokelat.adukAdonan();
boluCokelat.lelehkanCokelat();
boluCokelat.panggang();
console.log("Status akhir:", boluCokelat.status);

console.log("\n=== Bolu Pandan ===");
let boluPandan = new ResepBoluPandan("500g", "200g", 4, "100g", "5ml");
boluPandan.adukAdonan();
boluPandan.mencampurPerisa();
boluPandan.panggang();
console.log("Status akhir:", boluPandan.status);
