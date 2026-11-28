class Pegawai {
    constructor(nama, gajiPokok) {
        if (new.target === Pegawai) {
            throw new Error("Pegawai adalah kelas abstrak!");
        }

        this.nama = nama;
        this.gajiPokok = gajiPokok;
    }

    hitungGaji() {
        throw new Error("Metode hitungGaji() harus diimplementasikan!");
    }

    getInfo() {
        return `${this.nama} (${this.constructor.name}) - Gaji: Rp${this.hitungGaji().toLocaleString("id-ID")}`;
    }
}

class PegawaiTetap extends Pegawai {
    constructor(nama, gajiPokok, tunjangan) {
        super(nama, gajiPokok);
        this.tunjangan = tunjangan;
    }

    hitungGaji() {
        return this.gajiPokok + this.tunjangan;
    }
}

class PegawaiMagang extends Pegawai {
    hitungGaji() {
        return this.gajiPokok * 0.5;
    }
}

const p1 = new PegawaiTetap("Rina", 5000000, 1500000);
const p2 = new PegawaiMagang("Dimas", 2000000);

console.log(p1.getInfo());
console.log(p2.getInfo());

try {
    const p3 = new Pegawai("Budi", 3000000);
    console.log(p3.getInfo());
} catch (error) {
    console.log("Error: " + error.message);
}
