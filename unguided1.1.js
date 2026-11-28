class AkunPengguna {
    constructor(username, platform, idPengguna) {
        this.username = username;
        this.platform = platform;
        this.idPengguna = idPengguna;
        this.statusAkun = "Aktif";
    }

    suspendAkun() {
        this.statusAkun = "Nonaktif";
    }

    pulihkanAkun() {
        this.statusAkun = "Aktif";
    }

    infoAkun() {
        console.log(
            `Username: ${this.username} | Platform: ${this.platform} | ID: ${this.idPengguna}`
        );
    }

    statusKeaktifan() {
        console.log(
            `Status akun ${this.username}: ${this.statusAkun}`
        );
    }
}

const akun1 = new AkunPengguna("TokoJaya", "Tokopedia", "9001");
const akun2 = new AkunPengguna("GamingStore", "Shopee", "9002");
const akun3 = new AkunPengguna("FashionAfta", "Shopee", "9003");

console.log("=== SUSPEND AKUN ===");

akun1.suspendAkun();
console.log('Akun "TokoJaya" dinonaktifkan');

akun2.suspendAkun();
console.log('Akun "GamingStore" dinonaktifkan');

console.log("\n=== PEMULIHAN AKUN ===");

akun1.pulihkanAkun();
console.log('Akun "TokoJaya" diaktifkan');

console.log("\n=== INFORMASI AKUN PENGGUNA ===");

akun1.infoAkun();
akun2.infoAkun();
akun3.infoAkun();

console.log("\n=== STATUS AKUN PENGGUNA ===");

akun1.statusKeaktifan();
akun2.statusKeaktifan();
akun3.statusKeaktifan();