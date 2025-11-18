//REST PARAMETER & 
// 1. REST PARAMETER
// a. Rest parameter bertipe data array
// const funct1 = (param1, param2, param3, param4, param5) => {
//     console.log (param1, param2, param3, param4, param5);
// };

// funct1 (1, 2, 3, 4, 5, 6, 7, 8, 9, 10);

// const funct1 = (...rest) => {
//     console.log (rest);
// };

// funct1 (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12);

const funct1 = (param1, param2, ...rest) => {
    console.log (param1, param2);
    console.log (rest);
};

funct1 (1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12);

// Mini Exercise
// Buatlah fungsi yang dapat menjumlahkan semua nilai
// pada argumen fungsi

const penjumlahan = (...rest) => {
    let hasil = 0;
    rest.forEach((item) => (hasil += item));
    console.log(hasil);
}

penjumlahan(1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12);

// 2. Spread Operator
// berkaitan dengan array dan object
const numbers = [1, 2, 3, 4, 5];
console.log(numbers);
console.log(...numbers);

// Keguanaan Sread Operator pada array
// 1. Duplikasi Array
// const numbers2 =[numbers];
// console.log(numbers2);

//untuk mengeluarka array
const numbers2 =[...numbers];
console.log(numbers2);

let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [7, 8, 9];

let combinedArr1 = arr1.concat(arr2, arr3);
console.log(combinedArr1);
let combinedArr2 = [...arr1, ...arr2, ...arr3];
console.log (combinedArr2);

//keguanaan Spread Operator pada Object
// 1. Duplikasi Object
const student1 = {
    fullName: "Jhon",
    status: "active",
}

const student2 = {...student1, address: "Manado"};
console.log(student2);

//2. Menggabungkan Object
let obj1 = { a: 1, b: 2 };
let obj2 = { a: 3, b: 4 };
let combinedObject = [...obj1, ...obj2];
console.log (combinedObject);
