// without generics
function add(a:number,b:number):number{
    return a+b;
}
console.log(add(10,20));


//with generics
function getmethod<T>(value:T):T{
    return value;
}
console.log(getmethod<string>("Hello"));
console.log(getmethod<number>(20));
console.log(getmethod<boolean>(true));


function adds<T>(a:T,b:T):T[]{
    return [a,b];
}
console.log(adds<number>(1,2));
console.log(adds<string>("hi","sravani"));
console.log(adds<boolean>(false,true));


// at a time using multiple generics
function combines<T,U>(first:T,second:U){
    return{
        first,second
    };
}
const r=combines<number,string>(101,"Ben");
const r1=combines<string,number>("John",102);
console.log(r);
console.log(r1);


//using interfaces
interface maindata<T>{
    data:T;
    nameofissue:string;
    id:number;
};
const user1data:maindata<string>={
    data:"sravani",
    nameofissue:"issue cleared",
    id:200
};
const user2data:maindata<boolean>={
    data:false,
    nameofissue:"not cleared",
    id:504
};
console.log(user1data);
console.log(user2data);





