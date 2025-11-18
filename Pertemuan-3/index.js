// JaveScript Variable & Operators

// 1. JavaScript Variable

// guanakan let dan cons perbedaannya ialah let bisa di ubah sedangkan cons tidak

// //istilah penulisan variable
// let FullName = 'Kezzie' // pascal case
// let fullName = "Kezzie" //camel case (ini yang sering digunakan)
// let full_name = "Kezzie" // snake case 

// //Tipe-tipe data
// const gender = "female" //string
// let age = 19 //number integer
// let weight = 67.8 //number float
// let isMarried = false //boolean
// let grade = null //null
// let address // undefined

// console.log(gender, age, weight, isMarried, grade, address)

// 2. JS operator

// // a. Aritmetic Operator
// let bil1 = 20
// let bil2 = 5
// console.log(bil1 + bil2)
// console.log(bil1 - bil2)
// console.log(bil1 * bil2)
// console.log(bil1 / bil2)
// console.log(bil1 % bil2)
// console.log(bil1 ** bil2)

// //Mini Exe
// //Buatlah progam yang menghitung luas lingkaran
// //dimana r/jari2 anda tentukan sendiri
// //kemudian tampilkan hasilnya

// const PHI = 3.14
// let r = 9
// let luas = PHI * (r * r)
// console.log(luas)

// //b. Assigment Operator (=, +=, -=, *=, /=)
// let bilangan = 5
// bilangan = bilangan + 10 //15
// bilangan += 5 //20

// //c. string operator (+) atau concatination penggabungan
// const firstName = "Juliani "
// const lastName = "Kalangie"
// const fullName = firstName + lastName
// console.log(fullName)


// //d. Relational Operator (==, ==, >, <, >=, <=, !=)
// let bil1 = 10
// let bill = 20
// let bil3 = "10"
// console.log(bil1 == bil3)
// console.log(bil1 === bil3)
// console.log(bil1 > bil2)
// console.log(bil1 < bil2)
// console.log(bil2 >= bil3)
// console.log(bil2 <= bil3)
// console.log(bil3 != bil1)


// console.log(bil1 == bil3)

// //e. logical operator (&&, ||, !)
// console.log(true && true) //true
// console.log(true && false) // false
// console.log(false && true) // false
// console.log(false && false) // false
// console.log(true || true) // true
// console.log(true || false) // true
// console.log(false || true) // true
// console.log(false || false) // false
// console.log(!true) //false

// //f. Ternary Operator (? :)
// let age = 17
// let isEliginble = age >= 17 ? "Bisa buat KTP" : "Belum bisa buat KTP"
// console.log(isEliginble)

// Mini Exercise
// Buat program yang dapat menghitung BMI (Body Mass Index)
// Rumus BMI : berat(kg) / (tinggi (m)* tinggi (m))
// tampilkan hasilnya:
// jika BMI > 25 -> "BMI anda adalah ___, Kategori Kelebihan Berat Badan"
// jika BMI < 25 -> "BMI anda adalah ___, Kategori Normal"

// let berat = 68
// let tinggi = 1.67
// let bmi = berat 