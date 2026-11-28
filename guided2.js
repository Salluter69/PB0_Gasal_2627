class Pasien {
    constructor(nama, usia, diagnosis) {
        this.nama = nama;
        this.usia = usia;
        this.diagnosis = diagnosis;
    }

    tampilkanData() {
        console.log(
            `Pasien atas nama ${this.nama}, usia ${this.usia} tahun, terdiagnosis ${this.diagnosis}.`
        );
    }
}

const pasien1 = new Pasien(
    "Anton",
    34,
    "Gejala Tifus"
);

function buatPasien(nama, usia, diagnosis) {
    return {
        nama: nama,
        usia: usia,
        diagnosis: diagnosis,

        tampilkanData() {
            console.log(
                `Pasien atas nama ${this.nama}, usia ${this.usia} tahun, terdiagnosis ${this.diagnosis}.`
            );
        }
    };
}

const pasien2 = buatPasien(
    "Bunga",
    28,
    "Migrain Akut"
);

const pasienPrototype = {
    tampilkanData() {
        console.log(
            `Pasien atas nama ${this.nama}, usia ${this.usia} tahun, terdiagnosis ${this.diagnosis}.`
        );
    }
};

const pasien3 = Object.create(pasienPrototype);

pasien3.nama = "Candra";
pasien3.usia = 45;
pasien3.diagnosis = "Hipertensi";

pasien1.tampilkanData();
pasien2.tampilkanData();
pasien3.tampilkanData();