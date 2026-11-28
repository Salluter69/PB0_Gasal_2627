class unguided21 {
    #saldoGaji;

    constructor(namaTutor, spesialisasi, saldoGaji) {
        this.namaTutor = namaTutor;
        this.spesialisasi = spesialisasi;
        this.#saldoGaji = saldoGaji;
        this._statusAkun = "Aktif";
    }

    suspendAkun3551() {
        this._statusAkun = "Nonaktif";
        console.log(`Akun ${this.namaTutor} sekarang dinonaktifkan.`);
    }

    pulihkanAkun3551() {
        this._statusAkun = "Aktif";
        console.log(`Akun ${this.namaTutor} berhasil dipulihkan.`);
    }

    infoTutor3551() {
        console.log(
            `Tutor: ${this.namaTutor} | Spesialisasi: ${this.spesialisasi} | Status: ${this._statusAkun}`
        );
    }

    tambahGaji3551(jumlah) {
        this.#saldoGaji += jumlah;
        console.log(`Gaji untuk ${this.namaTutor} berhasil ditambahkan.`);
    }
}

module.exports = unguided21;