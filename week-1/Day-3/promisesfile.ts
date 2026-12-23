//code to fetch users from api endpoint using promises and without async await

const users=fetch ("https://jsonplaceholder.typicode.com/users");


console.log(users);
users.then(apiResult=>{
    console.log("endpoint promise is fulfilled");
    console.log(apiResult);
    if (!apiResult.ok) {  //the ok check property is used
            throw new Error("Failed to fetch data");
        }
    const originaldata=apiResult.json(); // it returns another prms
    return originaldata;
    }
)
.then(data=>{
    console.log(data);
})
.catch(error=>{
    console.error("Error fetching users:", error);
})
.finally(()=>{
    console.log("fetch users are working");
})
