// without generics
function add(a:number,b:number):number{
    return a+b;
}
console.log(add(10,20));


//with generics
function getMethod<T>(value:T):T{
    return value;
}
console.log(getMethod<string>("Hello"));
console.log(getMethod<number>(20));
console.log(getMethod<boolean>(true));

function display<T>(a:T,b:T):T[]{
    return [a,b];
}
console.log(display<number>(1,2));
console.log(display<string>("hi","sravani"));
console.log(display<boolean>(false,true));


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
interface MainData<T>{
    data:T;
    nameofissue:string;
    id:number;
}
const user1data:MainData<string>={
    data:"sravani",
    nameofissue:"issue cleared",
    id:200
};
const user2data:MainData<boolean>={
    data:false,
    nameofissue:"not cleared",
    id:504
};
console.log(user1data);
console.log(user2data);





