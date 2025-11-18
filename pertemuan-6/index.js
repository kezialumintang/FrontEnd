// NAMA : Lumintang, Kezia Kireina Emie
// NIM  : 105012310066

//-----------------------------------------------------------------------------

console.log("Exercise #01")
console.log("\n 1.) ARRAY ")

let people = ["Greg", "Mary", "Devon", "James"];

// 1. for-loop
console.log("1. For Loop:");
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
}

// 2. forEach()
console.log("\n2. forEach:");
people.forEach(function(person) {
  console.log(person);
});

// 3. Remove "Greg"
people.shift();
console.log("\n3. Remove Greg:", people);

// 4. Remove "James"
people.pop();
console.log("4. Remove James:", people);

// 5. Add "Matt" to front
people.unshift("Matt");
console.log("5. Add Matt:", people);

// 6. Add your name (Kez) to end
people.push("Kez");
console.log("6. Add Kez:", people);

// 7. Loop, stop after "Mary"
console.log("\n7. Stop after Mary:");
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break;
  }
}

// 8. Copy array excluding "Mary" & "Matt"
let peopleCopy = people.slice(2);
console.log("\n8. Copy without Matt & Mary:", peopleCopy);

// 9. Redefine array & splice Devon → Elizabeth + Artie
people = ["Greg", "Mary", "Devon", "James"];
people.shift(); 
people.pop();   
people.unshift("Matt");
people.splice(2, 1, "Elizabeth", "Artie", "Kez");
console.log("\n9. After splice:", people);

// 10. Concat with "Bob"
let withBob = people.concat("Bob");
console.log("10. With Bob:", withBob);

let programming = {
  languages: ["JavaScript", "Python", "Ruby"],
  isChallenging: true,
  isRewarding: true,
  difficulty: 8,
  jokes: "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke"
};

console.log("\n 2.) OBJECT ")
// 1. Add "Go"
programming.languages.push("Go");
console.log("\n1. Add Go:", programming.languages);

// 2. Change difficulty → 7
programming["difficulty"] = 7;
console.log("2. Difficulty:", programming.difficulty);

// 3. Remove jokes
delete programming.jokes;
console.log("3. After delete jokes:", programming);

// 4. Add isFun = true
programming.isFun = true;
console.log("4. Add isFun:", programming);

// 5. map() with index
console.log("\n5. Languages with index:");
programming.languages.map((lang, index) => {
  console.log(`${index} - ${lang}`);
});
