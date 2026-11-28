class Minuman3551 {
    sajikan3551() {
        console.log("Minuman sedang disajikan.");
    }
}

class Kopi3551 extends Minuman3551 {
    sajikan3551() {
        console.log("Kopi disajikan panas dengan sedikit gula");
    }
}

class Teh3551 extends Minuman3551 {
    sajikan3551() {
        console.log("Teh disajikan hangat dalam teko");
    }
}

class Jus3551 extends Minuman3551 {
    sajikan3551() {
        console.log("Jus disajikan dingin dengan es batu");
    }
}

function tampilkanSajian3551(minuman) {
    minuman.sajikan3551();
}

const kopi3551 = new Kopi3551();
const teh3551 = new Teh3551();
const jus3551 = new Jus3551();


tampilkanSajian3551(kopi3551);
tampilkanSajian3551(teh3551);
tampilkanSajian3551(jus3551);
