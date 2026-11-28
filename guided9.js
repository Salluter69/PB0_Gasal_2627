class Pasien {
    static total = 0;
    static tarifPerHari = 150000;

    constructor(nama, hariRawat) {
        this.nama = nama;
        this.hariRawat = hariRawat;
        Pasien.total++;
    }

    static hitungBiaya(p) {
        return p.hariRawat * Pasien.tarifPerHari;
    }

    static laporan() {
        return `Total pasien: ${Pasien.total} | Tarif per hari: ${Pasien.tarifPerHari}`;
    }
}

const a = new Pasien("Budi", 2);
const b = new Pasien("Sinta", 4);
const c = new Pasien("Agus", 1);

console.log(Pasien.hitungBiaya(a));
console.log(Pasien.hitungBiaya(b));
console.log(Pasien.hitungBiaya(c));
console.log(Pasien.laporan());