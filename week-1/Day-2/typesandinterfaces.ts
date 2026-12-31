// type and interfaces are used for defining the structure of objs 
type User = { //type is for defining the structure and what should be type of obj
    name: string;
    age: number;
    email?: string; //optional
};                                                               

const Rahul: User = { // const for assigning
    name: "Rahul",
    age: 25,
    email: "rahul@gmail.com"
};
console.log(Rahul);
console.log(Rahul.name);
console.log(Rahul.age);

//-------------------------------------------------------------------------------------------------------------------------------------------


interface Users { //interface is also for defining the structure of obj but it can merge with other interfaces or can be extended 
    name: string;
    age: number;
    email?: string;
}

const Sid: Users = {
    name: "Sid",
    age: 25,
    email: "sid@gmail.com"
};
console.log(Sid);

//-------------------------------------------------------------------------------------------------------------------------------------------

type guest1={ //combining types using intersection
    name:string;
    
};
type guest2={

    pwd:string;
};
type Admins=guest1 & guest2;
const Mainadmin: Admins = {
    name: "Mainadmin",
    pwd: "admin123"
};
console.log(Mainadmin); //{ name: 'Mainadmin', pwd: 'admin123' }


//-------------------------------------------------------------------------------------------------------------------------------------------

interface Person {
    name: string;
}
interface Employee extends Person {
    salary: number;
}
const employee: Employee = {
    name: "Doe",
    salary: 50000
};
console.log(employee);//{ name: 'Doe', salary: 50000 }















