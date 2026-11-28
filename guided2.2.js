class Siswa {
    #password;
    #nilai;

    constructor(nama, password, nilai) {
        this.nama = nama;
        this.#password = password;
        this.#nilai = nilai;
        this.sedangBelajar = false;
    }

    mulaiBelajar3551() {
        this.sedangBelajar = true;
        console.log(`${this.nama} mulai belajar.`);
    }

    getInfo3551() {
        console.log(
            `Nama: ${this.nama}, Sedang Belajar: ${this.sedangBelajar}`
        );
    }
}

const siswa1 = new Siswa("Budi", "rahasia123", 95);

siswa1.mulaiBelajar3551();
console.log(siswa1.getInfo3551());