// IIFE & CallBack Function
// 1. IIFE(Immediately Invoked Function Expression)
(function (){
    console.log("halo smua");
})();

// IIFE with parameter & return value
let output = (function(fullName){
    return "HELLLO" + (fullName)
})

//IIFE & CallBack Function
//2. CallBack
function greetings (callback){
    callback();
} 
// callback function must be an anonimous function
greetings(function () {
    console.log ("Hello CallBack")
})