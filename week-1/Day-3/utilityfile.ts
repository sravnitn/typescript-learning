//that transforms existing types into new types
type UserStatus="pending" | "success" | "failure";
interface MainUser{
    id:number;
    name:string;
    status:UserStatus;
};                                      //partial utility
const user1:Partial<MainUser>={
    status:"success"
};
console.log(user1);



//required utility
const user2:Required<MainUser>={
    id:101,
    name:"varsh",
    status:"success"
};
console.log(user2);

//readonly utility
//const user2:Readonly<MainUser>={
  //  user2.name="sravani"
//}
//console.log(user2);


//pick utility
type user3 = Pick<MainUser, "id" | "status">;
const users3: user3 = {
    id: 103,
    status: "pending"
};
console.log(users3);


//omit utility
type user4=Omit<MainUser,"id">;
const users4:user4={
    name:"harsh",
    status:"success"
};
console.log(users4);


//return type utility
function getuser():MainUser{
    return {
        id:105,
        name:"versh",
        status:"failure"
    }
    
}
type getuserreturn=ReturnType<typeof getuser>;


//parameters utility
function addUser(a:number,b:number):number{
    return a+b;
}
type addUserParams=Parameters<typeof addUser>;
console.log(addUser(3,4));


