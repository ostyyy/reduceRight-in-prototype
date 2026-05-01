'use strict';

function MyArray(...args) {
    this.length = 0;

    for (let i = 0; i < args.length; i++) {
        this.push(args[i]);
    }
}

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

}

const arr = new MyArray(2, 4, 6, 12, 15, 22, 44);

console.log(arr);


