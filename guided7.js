function prosesDataPendaftaran(data) {
    console.log("Tipe data input:", typeof data);

    if (typeof data === "number") {
        console.log("ID Pendaftar terdaftar: " + data);
    } else if (typeof data === "string") {
        console.log("Format data teks diterima: " + data);
    } else if (typeof data === "object" && data !== null) {
        console.log("Mahasiswa " + data.nama +" dari prodi " + data.prodi);
    }
}

let pendaftar = 20241001;
prosesDataPendaftaran(pendaftar);

pendaftar = "Ahmad Dani - Teknik Informatika";
prosesDataPendaftaran(pendaftar);

pendaftar = {nama: "Ahmad Dani",prodi: "Informatika",semester: 3};
prosesDataPendaftaran(pendaftar);
