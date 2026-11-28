class MataPelajaran {
    constructor(namaMapel, pengajar, hargaAsli) {
        this.namaMapel = namaMapel;
        this.pengajar = pengajar;
        this._hargaAsli = hargaAsli;
    }

    tampilkanData() {
        console.log(
            `Mata Pelajaran ${this.namaMapel} diajar oleh ${this.pengajar}`
        );
    }
}

const mapel1 = new MataPelajaran(
    "Matematika",
    "Pak Budi",
    100000
);

mapel1.tampilkanData();

function createMataPelajaran(namaMapel, pengajar, hargaAsli) {
    return new MataPelajaran(namaMapel, pengajar, hargaAsli);
}

const mapel2 = createMataPelajaran(
    "Fisika",
    "Bu Siti",
    120000
);

mapel2.tampilkanData();

const mapel3 = Object.create(MataPelajaran.prototype);

mapel3.namaMapel = "Biologi";
mapel3.pengajar = "Pak Andi";
mapel3._hargaAsli = 110000;

mapel3.tampilkanData();