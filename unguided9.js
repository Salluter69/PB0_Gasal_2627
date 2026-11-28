class KartuKantin {
    static jumlahKartu = 0;
    static biayaLayanan = 500;

    constructor(nama, saldo) {
        this.nama = nama;
        this.saldo = saldo;
        KartuKantin.jumlahKartu++;
    }

    static valid(harga) {
        return harga > 0;
    }

    static hitungTotal(harga) {
        return harga + KartuKantin.biayaLayanan;
    }

    static cukup(kartu, harga) {
        return KartuKantin.valid(harga) &&
            kartu.saldo >= KartuKantin.hitungTotal(harga);
    }
}

const a = new KartuKantin("Raka", 10000);
const b = new KartuKantin("Nisa", 1500);

console.log(KartuKantin.hitungTotal(2000));
console.log(KartuKantin.cukup(a, 2000));
console.log(KartuKantin.cukup(b, 2000));
console.log(KartuKantin.valid(0));

console.log("Jumlah kartu: " + KartuKantin.jumlahKartu);
console.log(a.jumlahKartu);