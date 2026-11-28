class Pasien {
    static total = 0;
    static tarifPerHari = 150000;

    constructor(nama, hariRawat) {
        this.nama = nama;
        this.hariRawat = hariRawat;
        Pasien.total++;
    }

    static hariValid(hari) {
        return hari >= 1 && hari <= 30;
    }

    static hitungBiaya(p) {
        return p.hariRawat * Pasien.tarifPerHari;
    }

    static ubahTarif(tarifBaru) {
        if (tarifBaru > 0) {
            Pasien.tarifPerHari = tarifBaru;
            return true;
        } else {
            return false;
        }
    }

    static totalBiaya(daftar) {
        let total = 0;

        for (let p of daftar) {
            total += Pasien.hitungBiaya(p);
        }

        return total;
    }

    static tertinggi(daftar) {
        let tertinggi = daftar[0];

        for (let p of daftar) {
            if (Pasien.hitungBiaya(p) > Pasien.hitungBiaya(tertinggi)) {
                tertinggi = p;
            }
        }

        return tertinggi.nama;
    }

    static laporan() {
        return `Total pasien: ${Pasien.total} | Tarif per hari: ${Pasien.tarifPerHari}`;
    }

    info() {
        return `${this.nama} | ${this.hariRawat} hari | ${Pasien.hitungBiaya(this)}`;
    }
}

console.log(Pasien.hariValid(3));
console.log(Pasien.hariValid(45));

const a = new Pasien("Budi", 2);
const b = new Pasien("Sinta", 4);
const c = new Pasien("Agus", 1);

const daftar = [a, b, c];

console.log(a.info());
console.log(b.info());
console.log(c.info());

console.log("Total biaya:", Pasien.totalBiaya(daftar));
console.log("Biaya tertinggi:", Pasien.tertinggi(daftar));

console.log(Pasien.laporan());

console.log("Ubah ke -1000:", Pasien.ubahTarif(-1000));
console.log("Total biaya:", Pasien.totalBiaya(daftar));

console.log("Ubah ke 200000:", Pasien.ubahTarif(200000));
console.log("Total biaya:", Pasien.totalBiaya(daftar));

console.log(Pasien.laporan());
console.log("Lewat objek:", a.total);