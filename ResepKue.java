// Superclass
class ResepKueDasar {
    String tepung;
    String gula;
    String telur;
    String mentega;

    // Constructor
    public ResepKueDasar(String tepung, String gula, String telur, String mentega) {
        this.tepung = tepung;
        this.gula = gula;
        this.telur = telur;
        this.mentega = mentega;
    }

    // Method
    public void adukAdonan() {
        System.out.println("Mengaduk adonan: " + tepung + ", " + gula + ", " + telur + ", " + mentega);
    }

    public void panggang() {
        System.out.println("Memanggang adonan di oven...");
    }
}

// Subclass
class ResepBoluCokelat extends ResepKueDasar {
    String bubukCokelat;
    String chocoChips;

    // Constructor Subclass
    public ResepBoluCokelat(String tepung, String gula, String telur, String mentega, String bubukCokelat, String chocoChips) {
        super(tepung, gula, telur, mentega); // panggil constructor superclass
        this.bubukCokelat = bubukCokelat;
        this.chocoChips = chocoChips;
    }

    // Method tambahan
    public void lelehkanCokelat() {
        System.out.println("Melelehkan cokelat...");
    }

    // Overriding method panggang
    @Override
    public void panggang() {
        System.out.println("Memanggang bolu cokelat dengan bubuk cokelat dan choco chips...");
    }
}

// Main Class untuk menjalankan program
public class ResepKue {
    public static void main(String[] args) {
        ResepBoluCokelat bolu = new ResepBoluCokelat("200gr Tepung", "100gr Gula", "3 Butir Telur", "50gr Mentega", "30gr Bubuk Cokelat", "20gr Choco Chips");

        bolu.adukAdonan();
        bolu.lelehkanCokelat();
        bolu.panggang();
    }
}
