// 1 masala 

// function Word(text) {
//   const words = text.split(" ");
//   return words.filter(word => 
//     words.indexOf(word) === words.lastIndexOf(word)
//   );
// }

// console.log(Word("apple banane apple orangi banane orangi grepe cheriy"));


// 2 masala 


// function Uzun(arr) {
//   return arr.reduce((a, b) => 
//     a.length >= b.length ? a : b
//   );
// }

// console.log(Uzun(["salom", "dunyo", "javascript", "js"]));

//  3 masala 
// function teskari(str) {
//   const digits = str.match(/\d/g)?.reverse() || [];
//   let i = 0;
//   return str.replace(/\d/g, () => digits[i++]);
// }

// console.log(teskari("sa1lo4m9"));

// 4 masala 

// function umumiyElementlar(arr1, arr2) {
//   return arr1.filter(x => arr2.includes(x));
// }

// console.log(umumiyElementlar([1, 2, 3, 4], [3, 4, 5, 6]));


// 5 masala


// function formatPhone(arr) {
//   const num = arr.join("");
//   if (num.length === 10) {
//     return `(${num.slice(0,3)}) ${num.slice(3,6)}-${num.slice(6)}`;
//   } else {
//     return "raqam xato ";
//   }
// }

// console.log(formatPhone([1,2,3,4,5,6,7,8,9,0]));
