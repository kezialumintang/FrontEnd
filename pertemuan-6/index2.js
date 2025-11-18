//Exercise 2 FrontEnd

//1. Array Exercises
//let people = ["Greg", "Mary", "Devon", "James"];

let people = ["Greg", "Mary", "Devon", "James"];

// 3. Hapus "Greg"
people.shift();
  console.log(people);

// 4. Hapus "James"
people.pop();
console.log(people);

// 5. Tambahkan "Matt" di depan
people.unshift("Matt");
console.log(people);

// 6. Tambahkan nama kamu di akhir
people.push("Bibi");
console.log(people);

// 7. Iterasi dengan for-loop, berhenti setelah "Mary"
for (let i = 0; i < people.length; i++) {
  console.log(people[i]);
  if (people[i] === "Mary") {
    break;
  }
}

// 8. Copy array tanpa "Mary" & "Matt"
let copyPeople = people.slice(2);
console.log(copyPeople);

// 9. Reset people lalu splice
people = ["Greg", "Mary", "Devon", "James"];
people.splice(2, 1, "Elizabeth", "Artie");
people[0] = "Matt";
people.push("Bibi");
console.log(people);

// 10. Tambahkan "Bob" pakai concat
let withBob = people.concat("Bob");
console.log(withBob);

//2. Object
let programming = {
  languages: ["JavaScript", "Python", "Ruby"],
  isChallenging: true,
  isRewarding: true,
  difficulty: 8,
  jokes:
    "http://stackoverflow.com/questions/234075/what-is-your-best-programmer-joke",
};

// 1. Tambahkan "Go"
programming.languages.push("Go");
console.log(programming.languages);

// 2. Ganti difficulty jadi 7 (pakai bracket)
programming["difficulty"] = 7;
console.log(programming.difficulty);

// 3. Hapus key "jokes"
delete programming.jokes;
console.log(programming);

// 4. Tambahkan key baru "isFun" = true
programming.isFun = true;
console.log(programming);

// 5. Map bahasa + index
programming.languages.map((lang, index) => {
  console.log(`${index} - ${lang}`);
});
