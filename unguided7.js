let statusGudang = 101;
console.log(`Status: ${statusGudang} | Tipe: ${typeof statusGudang}`);

statusGudang = "AREA_PENYIMPANAN_DINGIN";
console.log(`Status: ${statusGudang} | Tipe: ${typeof statusGudang}`);

statusGudang = {penanggungJawab: "Staff A",suhuKabin: -4};
console.log(`Status: ${JSON.stringify(statusGudang)} | Tipe: ${typeof statusGudang}`);

console.log("\n=== BAGIAN 2 & 3: UNIT EKSEKUTOR & ENGINE SORTIR ===");

class UnitSabukBerjalan {
    prosesMuatan(payload) {
        console.log(`[SABUK] Mengalirkan barang ${payload.nama} dengan berat ${payload.berat} kg ke sortir otomatis.`);
    }
}

class UnitLenganRobot {
    prosesMuatan(payload) {
        console.log(`[ROBOT] Mengangkat kontainer ${payload.nama} (${payload.berat} kg) ke rak penyimpanan tingkat tinggi.`);
    }
}

class UnitRusak {
    laporkanGangguan() {
        console.log("[ALERT] Unit mengalami malafungsi!");
    }
}

function eksekusiSortir(unit, payload) {
    try {
        if (typeof payload !== "object" || payload === null) {
            throw new Error("Payload muatan tidak valid: Data harus berbentuk objek!");
        }

        if (payload.berat <= 0 || typeof payload.berat !== "number") {
            throw new Error("Muatan ditolak: Nilai berat barang harus angka positif!");
        }
        unit.prosesMuatan(payload);

    } catch (error) {
        console.log("[GAGAL SORTIR] Penanganan dihentikan: " + error.message);

    } finally {
        console.log("[CLEANUP GUDANG] Memutus sensor deteksi timbangan, mengunci gerbang mekanik, dan mencatat riwayat audit.\n");
    }
}

const sabuk = new UnitSabukBerjalan();
const robot = new UnitLenganRobot();
const rusak = new UnitRusak();

console.log("--- Uji 1: Sukses Sabuk ---");
eksekusiSortir(sabuk, { nama: "Karton Elektronik", berat: 12 });

console.log("--- Uji 2: Sukses Robot ---");
eksekusiSortir(robot, { nama: "Peti Mesin", berat: 85 });

console.log("--- Uji 3: Error Payload String ---");
eksekusiSortir(sabuk, "Paket Rusak Tanpa Bobot");

console.log("--- Uji 4: Error Duck Typing (UnitRusak) ---");
eksekusiSortir(rusak, { nama: "Bahan Baku", berat: 30 });
