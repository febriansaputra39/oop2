// Superclass: ResepKueDasar
class ResepKueDasar {
  constructor(tepung, gula, telur, mentega) {
    this.tepung = tepung;
    this.gula = gula;
    this.telur = telur;
    this.mentega = mentega;
  }

  adukAdonan() {
    console.log(`Aduk semua bahan: ${this.tepung} tepung, ${this.gula} gula, ${this.telur} telur, dan ${this.mentega} mentega.`);
  }

  panggang() {
    console.log(`Panggang adonan pada suhu 180°C selama 30 menit.`);
  }
}

// Subclass: ResepBoluCokelat
class ResepBoluCokelat extends ResepKueDasar {
  constructor(tepung, gula, telur, mentega, bubukCokelat, chocoChips) {
    super(tepung, gula, telur, mentega);
    this.bubukCokelat = bubukCokelat;
    this.chocoChips = chocoChips;
  }

  lelehkanCokelat() {
    console.log(`Lelehkan ${this.bubukCokelat} bubuk cokelat dan ${this.chocoChips} choco chips.`);
  }
  // Overriding method panggang
  panggang() {
    console.log(`Panggang adonan bolu cokelat pada suhu 180°C selama 35 menit.`);
    this.lelehkanCokelat();
    console.log(`Bolu cokelat siap disajikan!`);
  }
}

let boluCokelat = new ResepBoluCokelat("200g", "150g", "3 butir", "100g", "50g", "50g");
boluCokelat.adukAdonan();
boluCokelat.lelehkanCokelat();
boluCokelat.panggang();
