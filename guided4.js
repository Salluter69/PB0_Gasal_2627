class KalkulatorA {
    berhitung(operasi, ...args) {
        if (operasi === "+") {
            return this.jumlahOverload(...args);
        } else if (operasi === "-") {
            return this.kurangOverload(...args);
        } else {
            throw new Error("Simbol operasi tidak didukung.");
        }
    }

    jumlahOverload(...args) {
        var jumlah2 = function (a, b) {
            return a + b;
        };

        var jumlah3 = function (a, b, c) {
            return a + b + c;
        };

        var jumlah4 = function (a, b, c, d) {
            return a + b + c + d;
        };

        if (args.length === 2) {
            return jumlah2(args[0], args[1]);
        } else if (args.length === 3) {
            return jumlah3(args[0], args[1], args[2]);
        } else if (args.length === 4) {
            return jumlah4(args[0], args[1], args[2], args[3]);
        }
    }

    kurangOverload(...args) {
        var kurang2 = function (a, b) {
            return a - b;
        };

        var kurang3 = function (a, b, c) {
            return a - b - c;
        };

        var kurang4 = function (a, b, c, d) {
            return a - b - c - d;
        };

        if (args.length === 2) {
            return kurang2(args[0], args[1]);
        } else if (args.length === 3) {
            return kurang3(args[0], args[1], args[2]);
        } else if (args.length === 4) {
            return kurang4(args[0], args[1], args[2], args[3]);
        }
    }
}

const calc = new KalkulatorA();

console.log("PENJUMLAHAN =");
console.log(calc.berhitung("+", 5, 5));
console.log(calc.berhitung("+", 5, 5, 5));
console.log(calc.berhitung("+", 5, 5, 5, 5));

console.log("PENGURANGAN =");
console.log(calc.berhitung("-", 10, 5));
console.log(calc.berhitung("-", 10, 5, 2));
console.log(calc.berhitung("-", 10, 5, 2, 1));