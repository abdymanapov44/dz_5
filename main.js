const student = {  name: "Ivan",  age: 21,  skills: ["js", "css"] };
const {name, age} = student
console.log(name, age);

const {
    skills:[first,second]
} = student
console.log(first,second);

function printStudent({ name, age }) {
    console.log(`Student ${name}, age ${age}`);
}
printStudent(student);

function sumAndMultiply(first, ...rest) {
    const sum = rest.reduce((acc, num) => acc + num, 0);
    return first * sum;
}
console.log(sumAndMultiply(2, 3, 4, 5));

const arrayFirst = [4, 5, 6];
const arraySecond = [1, 2];
const arrayThird = [9, 10];
const arrayFourth = [3];
const arrayFiveth = [7, 8];
const result = [
    ...arrayFirst,
    ...arraySecond,
    ...arrayThird,
    ...arrayFourth,
    ...arrayFiveth
].sort((a, b) => a - b);
console.log(result);