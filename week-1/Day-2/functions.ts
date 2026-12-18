//Diff parameter types
function greet(s:string):string{
    return "Hello "+s;
}
console.log(greet("sravani"));

function age(a:number):number{
    return a+10;
}
console.log(age(5));




//optional parameter types
function student(name:string,age?:number):string | number{
    
    if (age!=undefined){
        return "Hello " + name + " age is "+age;
    }
     return "Hello "+name;
}
console.log(student("john",23)); //output is Hello john age is 23
console.log(student("ben")); //output is Hello ben





//default parameter types
function greeting(name:string="guest"):string{
    return "hi "+name;
}
console.log(greeting()); //hi guest
console.log(greeting("varsh"));// hi varsh





//rest parameter types
function total(...numbers:number[]):number {
    let sum = 0;
    for (const num of numbers) {
        sum += num;
    }
return sum;
}
console.log(total(10, 20, 30)); // 60