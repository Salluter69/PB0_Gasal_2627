class Complex {
    constructor(real, imaginary) {
        this.real = real;
        this.imaginary = imaginary;
    }

    add(x) {
        return new Complex(
            this.real + x.real,
            this.imaginary + x.imaginary
        );
    }

    toString() {
        return `${this.real} + ${this.imaginary}i`;
    }
}

const a = new Complex(4, 6);
const b = new Complex(6, 8);
const sum = a.add(b);
console.log(a.add(b).toString());