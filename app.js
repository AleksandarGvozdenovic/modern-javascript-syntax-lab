

// Exercise 1: Applying map()
// a. Use the `map()` method to iterate over the provided `nums` array.
// b. Use the callback function of the `map()` method to create a new array 
//    where each value is multiplied by 2. Name it `numsTimesTwo`.
// c. Console log the new array.

const nums = [13, 87, 2, 89, 12, 4, 90, 63];


//===========================Solution:==========================
const numsTimesTwo = nums.map(num => num * 2);
console.log('Exercise 1:', numsTimesTwo);



// Exercise 2: Array Destructuring
// a. Given the `pizzaToppings` array, use destructuring to extract the 
//    first and second values and assign them to variables named 
//    `firstIngredient` and `secondIngredient`.
// b. Console log the variables.

const pizzaToppings = ['Pineapple', 'Olives', 'Anchovies'];

//===========================Solution:==========================
const [firstIngredient, secondIngredient] = pizzaToppings;
console.log('Exercise 2:', firstIngredient, secondIngredient);



// Exercise 3: Object Destructuring
// a. Given the `car` object, use destructuring to create variables 
//    `make` and `model` holding the respective values.
// b. Console log both variables.

const car = {
  make: 'Audi',
  model: 'Q5',
};

//===========================Solution:==========================
const { make, model } = car;
console.log('Exercise 3:', make, model);



// Exercise 4: Spread Operator on Arrays
// a. Duplicate the provided `morePizzaToppings` array using the spread operator 
//    and assign it to a variable named `uncontroversialPizzaToppings`.
// b. Console log the new variable.

const morePizzaToppings = ['Cheese', 'Sauce'];

//===========================Solution:==========================
const uncontroversialPizzaToppings = [...morePizzaToppings];
console.log('Exercise 4:', uncontroversialPizzaToppings);



//  Exercise 5: Spread Operator on Objects
// a. Duplicate the provided `anotherCar` object using the spread operator 
//    and assign it to a variable named `myCar`.
// b. Change the `make` and `model` of `myCar`.
// c. Console log both objects to confirm they are separate.

const anotherCar = {
  make: 'Toyota',
  model: 'RAV4',
};

//===========================Solution:==========================
const myCar = { ...anotherCar };
myCar.make = 'BMW';
myCar.model = 'X5';

console.log('Exercise 5 - Original:', anotherCar);
console.log('Exercise 5 - My Car:', myCar);



// Exercise 6: Dynamic Keys in Objects
// a. Define a variable `propertyName` and assign it a string value.
// b. Create an object `userProfile` that uses `propertyName` as a dynamic key.
// c. Console log the object.

const propertyName = 'username';

//===========================Solution:==========================
const userProfile = {
  [propertyName]: 'john_doe',
};
console.log('Exercise 6:', userProfile);



// Exercise 7: Import and Export 

//  Exercise 8: Default Parameters
// a. Create a function with two parameters: `noun` and `adjective`.
// b. Give them default values: noun = "cat", adjective = "orange".
// c. Console log a sentence using those parameters.

function describeAnimal(noun = 'cat', adjective = 'orange') {
  console.log(`The ${noun} is ${adjective}.`);
}
//===========================Solution:==========================
console.log('Exercise 8:');
describeAnimal();
describeAnimal('dog', 'brown');



//  Exercise 9: Ternary Operator
// a. Convert the following if...else statement to a ternary operator.
//
// if (pizza === 'tasty') {
//   console.log('yum');
// } else {
//   console.log('yuck');
// }

const pizza = 'tasty';

//===========================Solution:==========================
pizza === 'tasty' ? console.log('Exercise 9: yum') : console.log('Exercise 9: yuck');



//  Exercise 10: Boolean Gates
// 10.1 Set language using logical OR
// a. Create a variable `lang` that uses `localLangConfig` or defaults to 'en'.
// b. Console log it.

const localLangConfig = null;

//===========================Solution:==========================
const lang = localLangConfig || 'en';
console.log('Exercise 10.1:', lang);


// 10.2 Set theme using logical OR
// a. Create a variable `theme` that uses `savedUserTheme` or defaults to 'light'.
// b. Console log it.

const savedUserTheme = null;

//===========================Solution:==========================
const theme = savedUserTheme || 'light';
console.log('Exercise 10.2:', theme);



//  Exercise 11: Optional Chaining
// a. Use optional chaining to safely access a nested property that might not exist.
// b. Prevent the code from throwing an error if the property doesn’t exist.

const adventurer = {
  name: 'Alice',
};

//===========================Solution:==========================
console.log('Exercise 11:', adventurer.cat?.age); 


