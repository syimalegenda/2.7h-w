const student = {
    name:"ivan",
    age:21,
    skills:["js","css"]
};

const { name, age } = student;

const [skill1, skill2] = student.skills;


console.log(name)
console.log(age)
console.log(skill1)
console.log(skill2)


function printStudent ({ name, age}) {
    console.log(`Student ${name}, age ${age}`)
}

printStudent(student
)

function sumAndMultiply (first, ...numbers) {
    const sum = numbers.reduce((acc , current) => acc + current, 0);
    return sum * first;

}

console.log(sumAndMultiply(2,23,4,5))
console.log(sumAndMultiply(3,5,3))
console.log(sumAndMultiply(3,3))



const arrayFirst = [4, 5, 6]
const arraySecond = [1, 2]
const arrayThird = [9, 10]
const arrayFourth = [3]
const arrayFiveth = [7, 8]


const poryadokarray = [
    ...arraySecond,
    ...arrayFourth,
    ...arrayFirst,
    ...arrayFiveth,
    ...arrayThird
]

console.log(poryadokarray)