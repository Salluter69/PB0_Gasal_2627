class KartuKantin {
    static jumlahKartu = 0;
    static biayaLayanan = 500;
    static jumlahTransaksi = 0;
    static totalLayanan = 0;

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

    static bayar(kartu, harga) {
        if (!KartuKantin.cukup(kartu, harga)) {
            return false;
        }

        kartu.saldo -= KartuKantin.hitungTotal(harga);
        KartuKantin.jumlahTransaksi++;
        KartuKantin.totalLayanan += KartuKantin.biayaLayanan;

        return true;
    }

    ringkas() {
        return `${this.nama}: saldo ${this.saldo} (biaya layanan ${KartuKantin.biayaLayanan})`;
    }

    static laporan() {
        return `Kartu: ${KartuKantin.jumlahKartu} | Transaksi: ${KartuKantin.jumlahTransaksi} | Layanan: ${KartuKantin.totalLayanan}`;
    }
}

const a = new KartuKantin("Raka", 10000);
const b = new KartuKantin("Nisa", 1500);

console.log(KartuKantin.bayar(a, 2000));
console.log(KartuKantin.bayar(b, 2000));
console.log(KartuKantin.bayar(a, 0));

KartuKantin.biayaLayanan = 1000;

console.log(KartuKantin.bayar(a, 3000));

console.log(a.ringkas());
console.log(b.ringkas());
console.log(KartuKantin.laporan());