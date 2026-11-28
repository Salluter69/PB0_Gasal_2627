class Ujian {
    #kunciJawaban;

    constructor(namaUjian, tipeSoal, kunciJawaban) {
        this.namaUjian = namaUjian;
        this.tipeSoal = tipeSoal;
        this.#kunciJawaban = kunciJawaban;
        this._statusUjian = "Belum Dimulai";
    }

    mulaiUjian3551() {
        this._statusUjian = "Berlangsung";
        console.log(`${this.namaUjian} telah dimulai.`);
    }

    akhiriUjian3551() {
        this._statusUjian = "Selesai";
        console.log(`${this.namaUjian} telah selesai.`);
    }

    infoUjian3551() {
        console.log(
            `Ujian: ${this.namaUjian} | Tipe: ${this.tipeSoal} | Status: ${this._statusUjian}`
        );
    }

    cekKunciJawaban3551(jawaban) {
        if (jawaban === this.#kunciJawaban) {
            return "Kunci jawaban benar.";
        } else {
            return "Kunci jawaban salah.";
        }
    }
}

const ujian1 = new Ujian(
    "UAS Pemrograman",
    "Pilihan Ganda",
    "B,C,A,D,B"
);

const ujian2 = new Ujian(
    "UTS Basis Data",
    "Pilihan Ganda",
    "A,D,C,B,A"
);

const ujian3 = new Ujian(
    "Quiz Sistem Informasi",
    "Essay",
    "Sistem Informasi"
);

ujian1.mulaiUjian3551();
ujian2.mulaiUjian3551();

ujian1.akhiriUjian3551();

console.log("\n=== INFORMASI SELURUH UJIAN ===");

ujian1.infoUjian3551();
ujian2.infoUjian3551();
ujian3.infoUjian3551();

console.log("\n=== CEK KUNCI JAWABAN ===");
console.log("UAS Pemrograman:", ujian1.cekKunciJawaban3551("B,C,A,D,B"));
console.log("UTS Basis Data:", ujian2.cekKunciJawaban3551("A,B,C,D,A"));