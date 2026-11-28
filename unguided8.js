class Kamar {
    constructor(nomor, kapasitas) {
        this.nomor = nomor;
        this.kapasitas = kapasitas;
    }
}

class Dokter {
    constructor(nama, spesialis) {
        this.nama = nama;
        this.spesialis = spesialis;
    }
}

class Pasien {
    static totalPasien = 0;

    constructor(nama, keluhan) {
        this.nama = nama;
        this.keluhan = keluhan;
        this.dokter = null;
        Pasien.totalPasien++;
    }

    konsultasi(dokter) {
        this.dokter = dokter;
        console.log(`[KONSULTASI] ${this.nama} berkonsultasi dengan dr. ${dokter.nama} (${dokter.spesialis}) tentang ${this.keluhan}.`);
    }
}

class RumahSakit {
    static totalRumahSakit = 0;

    constructor(nama) {
        this.nama = nama;
        this.daftarKamar = [];
        this.daftarDokter = [];
        RumahSakit.totalRumahSakit++;
    }

    bangunKamar(nomor, kapasitas) {
        const kamar = new Kamar(nomor, kapasitas);
        this.daftarKamar.push(kamar);
    }

    rekrutDokter(dokter) {
        this.daftarDokter.push(dokter);
    }

    static hitungTotalKapasitas(rs) {
        return rs.daftarKamar.reduce(
            (total, kamar) => total + kamar.kapasitas, 0
        );
    }

    static cariDokter(rs, spesialis) {
        return rs.daftarDokter.find(
            (dokter) => dokter.spesialis === spesialis
        ) || null;
    }

    static ringkasan(rs) {
        console.log(`[RINGKASAN] ${rs.nama}: ${rs.daftarKamar.length} kamar, kapasitas ${RumahSakit.hitungTotalKapasitas(rs)} tempat tidur, ${rs.daftarDokter.length} dokter.`);
    }
}

console.log("=== HOSPITAL NETWORK MANAGER ===");

const rs1 = new RumahSakit("RS Sehat Sentosa");
const rs2 = new RumahSakit("RS Bunda Kasih");

rs1.bangunKamar(101, 2);
rs1.bangunKamar(102, 4);
rs1.bangunKamar(103, 1);
rs2.bangunKamar(201, 3);

const dokterAndi = new Dokter("Andi", "Jantung");
const dokterSinta = new Dokter("Sinta", "Anak");

rs1.rekrutDokter(dokterAndi);
rs1.rekrutDokter(dokterSinta);
rs2.rekrutDokter(dokterSinta);

const pasienBudi = new Pasien("Budi", "nyeri dada");
const dokterJantung = RumahSakit.cariDokter(rs1, "Jantung");

if (dokterJantung !== null) {
    pasienBudi.konsultasi(dokterJantung);
}

const dokterSaraf = RumahSakit.cariDokter(rs1, "Saraf");

if (dokterSaraf === null) {
    console.log("[INFO] Dokter spesialis Saraf tidak tersedia.");
}

RumahSakit.ringkasan(rs1);
RumahSakit.ringkasan(rs2);

console.log(`Total Rumah Sakit: ${RumahSakit.totalRumahSakit}`);
console.log(`Total Pasien: ${Pasien.totalPasien}`);