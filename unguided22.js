const unguided21 = require("./unguided21");

const tutor1 = new unguided21(
    "Andi",
    "Pemrograman",
    3000000
);

const tutor2 = new unguided21(
    "Citra",
    "Basis Data",
    3500000
);

const tutor3 = new unguided21(
    "Dimas",
    "Jaringan Komputer",
    4000000
);

tutor1.suspendAkun3551();
tutor2.suspendAkun3551();

tutor1.pulihkanAkun3551();

tutor3.tambahGaji3551(750000);

console.log("\n=== DATA AKHIR AKUN TUTOR ===");

tutor1.infoTutor3551();
tutor2.infoTutor3551();
tutor3.infoTutor3551();