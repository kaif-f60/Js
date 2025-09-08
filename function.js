
// Normal Function
// standard way of defining function     
function greet (name){
return "Hello, " + name  + "!";
};
console.log(greet("kai"));

// A function stored inside a variable.
const vri = function (name){
return  "Hi, This is Named Function created By " + name ;
}
console.log(vri("kaif"))

// A function without a name (commonly used as a callback).

setTimeout (function()
{
console.log("This is timoute function");
},2000
)


// A shorter way to write functions

const firstgreeet = (name) => "Welcome " + name + " this is arrow function!" ;
console.log(firstgreeet("kai"));


// Runs immediately after definition.


(function(){
    console.log("IIFE Executio")
})();

(()=>{
    console.log("Arrow IIFE executed")
})();


// Constructor Function
// Used to create objects (older way before class).

function abc (name,age) {
this.name = name;
this.age = age;
}

const user = new abc("kaif", 25);
console.log(user.age)


// Generator Function
// Returns an iterator and can pause execution.

function* countNumbers() {
  yield 1;
  yield 2;
  yield 3;
}

const counter = countNumbers();
console.log(counter.next().value); // 1
console.log(counter.next().value); // 2


// * Async Function 

async function cats (){
return "Data Fetch";
}
cats().then(console.log)


// 9. Callback Function
// A function passed as an argument to another function.


function processUserInput(callback) {
  const name = "Kaif";
  callback(name);
}

processUserInput(function(name) {
  console.log("Hello, " + name);
});



// 10. Higher Order Function
// Takes another function as argument or returns one.
function multiplyBy(factor) {
  return function(number) {
    return number * factor;
  };
}

const double = multiplyBy(2);
console.log(double(5)); // 10

// 11. Recursive Function
// A function that calls itself.
function factorial(n) {
  if (n === 0) return "ok";
  return n * factorial(n - 1);
}

console.log(factorial(0)); // 120


// Method (Function Inside Object)

const userone = {
  name: "Kaif",
  greet: function() {
    return "Hello " + this.name + "this is Function Inside Object";
  }
};

console.log(userone.greet()); // Hello Kaif



// Class Methods

class pone {
  constructor(name) {
    this.name = name;
  }

  sayHi() {
    return "Hi, " + this.name;
  }
}

const p = new pone("Kaif");
console.log(p.sayHi()); // Hi, Kaif
