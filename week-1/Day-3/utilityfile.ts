//that transforms existing types into new types
type userstatus="pending" | "success" | "failure";
interface mainuser{
    id:number;
    name:string;
    status:userstatus;
};                                      //partial utility
const user1:Partial<mainuser>={
    status:"success"
};
console.log(user1);



//required utility
const user2:Required<mainuser>={
    id:101,
    name:"varsh",
    status:"success"
};
console.log(user2);

//readonly utility
//const user2:Readonly<mainuser>={
  //  user2.name="sravani"
//}
//console.log(user2);


//pick utility
type user3 = Pick<mainuser, "id" | "status">;
const users3: user3 = {
    id: 103,
    status: "pending"
};
console.log(users3);


//omit utility
type user4=Omit<mainuser,"id">;
const users4:user4={
    name:"harsh",
    status:"success"
};
console.log(users4);


//return type utility
function getuser():mainuser{
    return {
        id:105,
        name:"versh",
        status:"failure"
    }
    
}
type getuserreturn=ReturnType<typeof getuser>;


//parameters utility
function adduser(a:number,b:number):number{
    return a+b;
}
type adduserparams=Parameters<typeof adduser>;
console.log(adduser(3,4));


