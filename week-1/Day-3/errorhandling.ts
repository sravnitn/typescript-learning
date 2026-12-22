//basic error handling
try{
    let a=10;
    let b=0;
    if(b===0){
        throw new ArithmeticError("Division by zero is not allowed");
    }
    console.log(a/b);
} catch (error) {
    console.error("There was some error");
}
finally{
    console.log("this finally block will always execute");
}


//throw example
let age=15;
try{
    if(age<18){
    throw new Error("Age should  greater than 18");
}
console.log("age should valid");
}catch(error){
    console.log("error is occured");
}



//real time login problm
function login(username: string) {

    try {
        if (username === "") {
            throw new Error("Username is required");
        }

        console.log("Login successful");

    } catch (error) {
        console.log("Login failed");
    }
}
login("");
login("john doe");
