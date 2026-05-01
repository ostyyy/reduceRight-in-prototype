'use strict';

function MyArray(...args) {
    this.length = 0;

    for (let i = 0; i < args.length; i++) {
        this.push(args[i]);
    }
}

MyArray.isMyArray = function (obj) {
    return obj instanceof MyArray;
};

MyArray.prototype = new MyArrayPrototype();

function MyArrayPrototype() {
    this.push = function () {
        if (arguments) {
            for (let i = 0; i < arguments.length; i++) {
                this[this.length++] = arguments[i];
            }
        }
        return this.length;
    };

    this.pop = function () {
        if (this.length === 0) return;

        const lastItem = this[this.length - 1];
        delete this[--this.length];

        return lastItem;
    };

    this.reduceRight = function (callback, initialValue) {
        if (this.length === 0 && arguments.length < 2) {
            throw new TypeError('Empty array with no initial value');
        }

        let accum;
        let start = this.length - 1;

        if (arguments.length >= 2) {
            accum = initialValue;
            for (let i = this.length - 1; i >= 0; i--) {
                accum = callback(accum, this[i], i, this);
            }
        } else {
            accum = this[this.length - 1];
            for (let i = this.length - 2; i >= 0; i--) {
                accum = callback(accum, this[i], i, this);
            }
        }
        return accum;
    };

    this.forEach = function (callback) {
        for (let i = 0; i < this.length; i++) {
            callback(this[i], i, this);
        }
    };

    this.concat = function (...args) {
        const result = new MyArray();

        this.forEach((item) => result.push(item));

        for (let i = 0; i < args.length; i++) {
            if (MyArray.isMyArray(args[i])) {
                args[i].forEach((subItem) => {
                    result.push(subItem);
                });
            } else {
                result.push(args[i]);
            }
        }
        return result;
    };

    this.flat = function (depth = 1) {
        let result = new MyArray();

        this.forEach((item) => {
            if (MyArray.isMyArray(item) && depth > 0) {
                result = result.concat(item.flat(depth - 1));
            } else {
                result.push(item);
            }
        });

        return result;
    };
}

const arr = new MyArray(2, 4, 6, 12, 15, 22, 44);

console.log(arr);

const result1 = arr.reduceRight((a, b) => a + b);
const result2 = arr.reduceRight((a, b) => a * b, 1000);

console.log(`reduceRight: ${result1}`);
console.log(`reduceRight: ${result2}`);

const myArr = new MyArray(
    'AAA',
    'BBB',
    'CCC',
    new MyArray(66, 44, 27, new MyArray(555, 787, 444)),
);
console.log(myArr.flat(1));
console.log(myArr.flat(2));
