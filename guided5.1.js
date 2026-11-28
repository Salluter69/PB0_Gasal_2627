class TenagaMedis {
    constructor(nama, spesialis) {
        if (new.target === TenagaMedis) {
            throw new Error("TenagaMedis adalah kelas abstrak!");
        }

        this.nama = nama;
        this.spesialis = spesialis;
    }

    periksaPasien(namaPasien) {
        throw new Error("Metode periksaPasien() harus diimplementasikan!");
    }

    perkenalan() {
        return `Saya ${this.nama}, ${this.spesialis}.`;
    }
}

const IPelaporan = {
    buatLaporan() {
        throw new Error("Metode buatLaporan() harus diimplementasikan!");
    }
};

const IDarurat = {
    tanganiDarurat() {
        throw new Error("Metode tanganiDarurat() harus diimplementasikan!");
    }
};

class Dokter extends TenagaMedis {
    periksaPasien(namaPasien) {
        return `Dr. ${this.nama} memeriksa pasien ${namaPasien}.`;
    }

    buatLaporan() {
        return `Laporan medis dari Dr. ${this.nama}.`;
    }

    tanganiDarurat() {
        return `Dr. ${this.nama} menangani kondisi darurat!`;
    }
}

class Perawat extends TenagaMedis {
    periksaPasien(namaPasien) {
        return `Perawat ${this.nama} mengukur tensi pasien ${namaPasien}.`;
    }

    buatLaporan() {
        return `Catatan keperawatan dari ${this.nama}.`;
    }
}

Object.assign(Perawat.prototype, IDarurat);

try {
    const tm = new TenagaMedis("Andi", "Umum");
} catch (error) {
    console.log("Error: " + error.message);
}

const dokter = new Dokter("Andi", "Spesialis Jantung");

console.log(dokter.perkenalan());
console.log(dokter.periksaPasien("Budi"));
console.log(dokter.buatLaporan());
console.log(dokter.tanganiDarurat());

const perawat = new Perawat("Sari", "Perawat IGD");

console.log(perawat.perkenalan());
console.log(perawat.periksaPasien("Budi"));
console.log(perawat.buatLaporan());

try {
    console.log(perawat.tanganiDarurat());
} catch (error) {
    console.log("Error: " + error.message);
}
