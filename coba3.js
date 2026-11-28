
const pubsub = (function () {
    const topics = {};
    let uid = 0;

    return {
        subscribe(topic, func) {
            // Membuat token unik
            const token = ++uid;

            // Membuat array jika topik belum ada
            if (!topics[topic]) {
                topics[topic] = [];
            }

            // Menyimpan token dan fungsi subscriber
            topics[topic].push({ token, func });

            // Mengembalikan token
            return token;
        },

        unsubscribe(token) {
            // Penanda apakah ada subscriber yang dihapus
            let ditemukan = false;

            // Menghapus subscriber bertoken tersebut dari semua topik
            for (const topic in topics) {
                const index = topics[topic].findIndex(
                    subscriber => subscriber.token === token
                );

                if (index !== -1) {
                    topics[topic].splice(index, 1);
                    ditemukan = true;
                }
            }

            // Mengembalikan true jika ditemukan, false jika tidak
            return ditemukan;
        },

        publish(topic, data) {
            // Mengambil semua subscriber pada topik tersebut
            const subscribers = topics[topic] || [];

            // Memanggil fungsi setiap subscriber
            subscribers.forEach(subscriber => {
                subscriber.func(topic, data);
            });

            // Mengembalikan jumlah subscriber yang diberi tahu
            return subscribers.length;
        },
    };
})();

// ===== Kode pengujian (jangan diubah) =====
const tAni = pubsub.subscribe("olahraga", (t, d) => console.log(`Ani menerima [${t}]: ${d}`));
const tBudi = pubsub.subscribe("olahraga", (t, d) => console.log(`Budi menerima [${t}]: ${d}`));
const tCitra = pubsub.subscribe("teknologi", (t, d) => console.log(`Citra menerima [${t}]: ${d}`));

console.log("Terkirim ke:", pubsub.publish("olahraga", "Indonesia menang 2-0"));
console.log("Terkirim ke:", pubsub.publish("teknologi", "Rilis Node.js terbaru"));
console.log("Unsubscribe Budi:", pubsub.unsubscribe(tBudi));
console.log("Terkirim ke:", pubsub.publish("olahraga", "Final digelar besok"));
console.log("Terkirim ke:", pubsub.publish("kuliner", "Resep baru"));
console.log("Unsubscribe Budi lagi:", pubsub.unsubscribe(tBudi));
