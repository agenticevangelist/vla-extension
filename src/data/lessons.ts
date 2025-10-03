import { Lesson } from '../types/lesson';

export const LESSONS: Lesson[] = [
    {
        id: 'js-basics-1',
        title: 'JavaScript Fundamentals',
        description: 'Learn the basics of JavaScript programming including variables, data types, and operators.',
        category: 'JavaScript',
        difficulty: 'beginner',
        duration: 30,
        totalSteps: 5,
        steps: [
            {
                id: 'step-1',
                title: 'Variables and Data Types',
                content: 'In JavaScript, variables are containers for storing data values. You can declare variables using let, const, or var.',
                codeExample: `// Declare variables
let name = "John";
const age = 25;
var isStudent = true;

console.log(name, age, isStudent);`,
                language: 'javascript',
                task: 'Try creating your own variables with different data types',
                completed: false
            },
            {
                id: 'step-2',
                title: 'Basic Operators',
                content: 'JavaScript has arithmetic, comparison, and logical operators for performing operations on values.',
                codeExample: `// Arithmetic operators
let sum = 10 + 5;
let difference = 10 - 5;
let product = 10 * 5;

// Comparison operators
let isEqual = (10 === 10); // true
let isGreater = (10 > 5);  // true`,
                language: 'javascript',
                task: 'Practice using different operators',
                completed: false
            },
            {
                id: 'step-3',
                title: 'Functions',
                content: 'Functions are reusable blocks of code that perform specific tasks.',
                codeExample: `// Function declaration
function greet(name) {
    return "Hello, " + name + "!";
}

// Arrow function
const add = (a, b) => a + b;

console.log(greet("Alice"));
console.log(add(5, 3));`,
                language: 'javascript',
                task: 'Create your own function',
                completed: false
            },
            {
                id: 'step-4',
                title: 'Arrays',
                content: 'Arrays are used to store multiple values in a single variable.',
                codeExample: `// Creating arrays
let fruits = ["apple", "banana", "orange"];

// Array methods
fruits.push("grape");
console.log(fruits.length);
console.log(fruits[0]);`,
                language: 'javascript',
                task: 'Work with arrays and their methods',
                completed: false
            },
            {
                id: 'step-5',
                title: 'Objects',
                content: 'Objects are collections of key-value pairs that represent real-world entities.',
                codeExample: `// Creating an object
let person = {
    name: "John",
    age: 30,
    greet: function() {
        return "Hi, I'm " + this.name;
    }
};

console.log(person.name);
console.log(person.greet());`,
                language: 'javascript',
                task: 'Create an object representing yourself',
                completed: false
            }
        ]
    },
    {
        id: 'python-basics-1',
        title: 'Python Fundamentals',
        description: 'Master Python basics: variables, data types, functions, and control structures.',
        category: 'Python',
        difficulty: 'beginner',
        duration: 35,
        totalSteps: 5,
        steps: [
            {
                id: 'step-1',
                title: 'Variables and Types',
                content: 'Python is dynamically typed, meaning you don\'t need to declare variable types explicitly.',
                codeExample: `# Variables in Python
name = "Alice"
age = 25
height = 5.6
is_student = True

print(f"Name: {name}, Age: {age}")`,
                language: 'python',
                task: 'Create variables of different types',
                completed: false
            },
            {
                id: 'step-2',
                title: 'Lists and Tuples',
                content: 'Lists are mutable sequences, while tuples are immutable.',
                codeExample: `# Lists
fruits = ["apple", "banana", "orange"]
fruits.append("grape")

# Tuples
coordinates = (10, 20)
print(fruits, coordinates)`,
                language: 'python',
                task: 'Practice with lists and tuples',
                completed: false
            },
            {
                id: 'step-3',
                title: 'Functions',
                content: 'Functions in Python are defined using the def keyword.',
                codeExample: `def greet(name):
    return f"Hello, {name}!"

def add(a, b):
    return a + b

print(greet("Bob"))
print(add(5, 3))`,
                language: 'python',
                task: 'Write your own Python functions',
                completed: false
            },
            {
                id: 'step-4',
                title: 'Conditionals',
                content: 'Control flow with if, elif, and else statements.',
                codeExample: `age = 18

if age >= 18:
    print("Adult")
elif age >= 13:
    print("Teenager")
else:
    print("Child")`,
                language: 'python',
                task: 'Write conditional statements',
                completed: false
            },
            {
                id: 'step-5',
                title: 'Loops',
                content: 'Iterate through sequences using for and while loops.',
                codeExample: `# For loop
for i in range(5):
    print(i)

# While loop
count = 0
while count < 3:
    print(count)
    count += 1`,
                language: 'python',
                task: 'Practice writing loops',
                completed: false
            }
        ]
    },
    {
        id: 'react-intro',
        title: 'React Components',
        description: 'Learn React component basics, props, and state management.',
        category: 'React',
        difficulty: 'intermediate',
        duration: 40,
        totalSteps: 4,
        steps: [
            {
                id: 'step-1',
                title: 'Functional Components',
                content: 'Modern React uses functional components with hooks.',
                codeExample: `import React from 'react';

function Welcome() {
    return <h1>Hello, React!</h1>;
}

export default Welcome;`,
                language: 'javascript',
                task: 'Create a simple functional component',
                completed: false
            },
            {
                id: 'step-2',
                title: 'Props',
                content: 'Props allow you to pass data from parent to child components.',
                codeExample: `function Greeting({ name, age }) {
    return (
        <div>
            <h2>Hello, {name}!</h2>
            <p>Age: {age}</p>
        </div>
    );
}`,
                language: 'javascript',
                task: 'Use props in your component',
                completed: false
            },
            {
                id: 'step-3',
                title: 'useState Hook',
                content: 'useState allows you to add state to functional components.',
                codeExample: `import React, { useState } from 'react';

function Counter() {
    const [count, setCount] = useState(0);
    
    return (
        <div>
            <p>Count: {count}</p>
            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>
        </div>
    );
}`,
                language: 'javascript',
                task: 'Implement a counter with useState',
                completed: false
            },
            {
                id: 'step-4',
                title: 'useEffect Hook',
                content: 'useEffect handles side effects in functional components.',
                codeExample: `import React, { useState, useEffect } from 'react';

function Timer() {
    const [seconds, setSeconds] = useState(0);
    
    useEffect(() => {
        const interval = setInterval(() => {
            setSeconds(s => s + 1);
        }, 1000);
        
        return () => clearInterval(interval);
    }, []);
    
    return <div>Seconds: {seconds}</div>;
}`,
                language: 'javascript',
                task: 'Use useEffect for side effects',
                completed: false
            }
        ]
    }
];

