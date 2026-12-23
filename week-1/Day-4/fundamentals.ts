// map function

const numbers:number[]=[11,12,13,14,15];
const result=numbers.map((num)=>{
    return num*3;
});
console.log(result);


const names:string[]=["varsh","harsh","adi"];
const result1=names.map(name=>name.toUpperCase());
console.log(result1);



//filter function
const oddNumbers:number[]=[1,2,3,4,5,6,7,8,9,10,11];
const oddResult=oddNumbers.filter(num=>num%2 !==0);
console.log(oddResult);

const votingAge:number[]=[15,18,13,21,24,33];
const eligibleVoters=votingAge.filter(age=> age>=18);
console.log(eligibleVoters);


//using objects
type Users={
    name:string;
    age:number;
};
const users:Users[]=[
    {
        name:"john",
        age:25
    },
    { 
        name:"doe",
        age:17
    },
    {
        name:"harsh",
        age:45
    }
];
const results=users
            .filter(user=>user.age>20)
            .map(user=>user.name);
console.log(results);




//reduce function
const sumofNumbers:number[]=[111,112,113,114,115];
const result2=sumofNumbers.reduce((sum,num)=>{
    return sum+num;
},0);
console.log(result2);


const maxNumber:number[]=[14,2,5,77,23,18,9];
const result3=maxNumber.reduce((max,num)=>{
    return max>num ? max:num;
},maxNumber[0]);
console.log(result3);



//Map functions
const students=new Map<string,number>();
students.set("john",21);
students.set("ben",17);
students.set("sam",24);
console.log(students);

console.log(students.get("john"));
console.log(students.get("sam"));

console.log(students.has("ben"));
console.log(students.has("john"));

students.delete("ben");

console.log(students);

console.log(students.size);

students.set("john",26);
console.log(students.get("john"));

const finalArray = Array.from(students);
console.log(finalArray);


//Set functions
const numberSet: Set<number> = new Set([1, 2, 2, 3, 4, 4, 5]);

console.log(numberSet);

numberSet.add(6);
numberSet.delete(3);

console.log(numberSet.has(2)); 

console.log(numberSet.size);










