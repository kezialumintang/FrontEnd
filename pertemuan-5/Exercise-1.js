// NAMA : Lumintang, Kezia Kireina Emie
// NIM  : 105012310066

//-----------------------------------------------------------------------------

// Exercise #01
// Buat program untuk menghiung BMI dengan menggunakan
// IIFE & CallBack function

// 1. IIFE (Menghitung BMI)
let output = (function(berat, tinggi) {
    let bmi = berat / (tinggi * tinggi);
    return bmi > 25 
        ? "BMI anda: " + bmi + ", kategori: Kelebihan berat badan"
        : "BMI anda: " + bmi + ", kategori: Normal";
})(69, 1.68); // langsung dieksekusi

console.log(output);

// 2. Callback function
function calculateBMI(berat, tinggi, callback) {
    let bmi = berat / (tinggi * tinggi);
    return callback(bmi); // hasil BMI dikirim ke callback
}

// Callback function untuk menentukan kategori
function kategoriBMI(bmi) {
    if (bmi > 25) {
        return "BMI anda: " + bmi + ", kategori: Kelebihan berat badan";
    } else {
        return "BMI anda: " + bmi + ", kategori: Normal";
    }
}

// Panggil fungsi dengan callback
let output2 = calculateBMI(69, 1.68, kategoriBMI);

console.log(output);