// Task 1.1

const fruits = ["Apple", "Banana", "Mango", "Orange", "Grapes"];

//Print The first
console.log("First item:", fruits[0]);

//print the last
console.log("Last item:", fruits[fruits.length-1]);

//add a new item to end
fruits.push("Watermelon");
console.log("After push:", fruits);

//remove the second fruit
const removed = fruits.splice(1, 1);
console.log("Removed item:", removed[0]);
console.log("After remove:", fruits);

//Length of the array
console.log("Length:",fruits.length);

//Task 1.2
console.log("Using for loop:");
for (let i = 0; i < fruits.length; i++) {
  console.log(i + ":", fruits[i]);
}

console.log("Using forEach:");
fruits.forEach((fruit, i) => {
  console.log(i + ":", fruit);
});


//Task 2.1
const numbers = [2, 5, 8, 10, 12];

// map
const x = numbers.map(n => n * 2);
console.log("doubled:", x);

// filter
const y = numbers.filter(n => n > 6);
console.log("greater than 6:", y);

// reduce
const z = numbers.reduce((acc, n) => acc + n, 0);
console.log("sum:", z);

//Task 2.2
console.log("includes 8?", numbers.includes(8));
console.log("index of 10:", numbers.indexOf(10)); 

//sort ascending
const numbersCopy = [...numbers];
numbersCopy.sort((a, b) => a - b);
console.log("sorted ascending:", numbersCopy);

//task 3.1
const student = {
  name: "Kavindu",
  age: 21,
  faculty: "Computing",
  subjects: ["Web Development", "Database Systems", "Programming"]
};

//print student name and faculty
console.log("Name:", student.name);
console.log("Faculty:", student.faculty);

//add a new property
student.year = 2025;
console.log("Added year:", student.year);

//change age to 22
student.age = 22;
console.log("Updated age:", student.age);

//print all subjects in a loop
console.log("Subjects:");
student.subjects.forEach((sub, i) => console.log(i + 1 + ". " + sub));

//task 4.1
const students = [
  {name: "Kavindu", age: 21, faculty: "Computing"},
  {name: "Nimesha", age: 22, faculty: "Engineering"},
  {name: "Dinuka", age: 23, faculty: "Business"}
];

//print all names
console.log("Student names:");
students.forEach(s => console.log(s.name));

//filter students older than 21
const olderThan21 = students.filter(s => s.age > 21);
console.log("Older than 21:", olderThan21);

//map to array of faculty names
const faculties = students.map(s => s.faculty);
console.log("Faculties:", faculties);

//task 4.2
const classroom = {
  className: "IT2025",
  teacher: "Mr. Perera",
  students: [
    {name: "Kavindu", age: 21},
    {name: "Nimesha", age: 22},
    {name: "Dinuka", age: 23}
  ]
};

console.log("Teacher:", classroom.teacher);

//add a new student
classroom.students.push({name: "Saman", age: 20});
console.log("After adding new student:", classroom.students);

//print all student names in classroom
console.log("Classroom student names:");
classroom.students.forEach(s => console.log(s.name));


//challenge activity
const products = [
  {name: "Keyboard", price: 2500, qty: 2},
  {name: "Mouse", price: 1500, qty: 3},
  {name: "Monitor", price: 22000, qty: 1}
];

const totalValue = products.reduce((acc, p) => acc + p.price * p.qty, 0);
console.log("Total value of all products:", totalValue);