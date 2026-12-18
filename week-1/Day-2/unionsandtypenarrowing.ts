//union 
let a:string|number;
a=10;
a="sravani";
console.log(a); 


//type narrowing
function printid(id:number|string){
    if(typeof id==="string"){
        console.log(id.toUpperCase());
    }
    else{
        console.log(id.toFixed(2));
    }
}
console.log(printid(10));
console.log(printid("sravani"));


