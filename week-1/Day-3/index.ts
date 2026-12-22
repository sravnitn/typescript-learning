async function fetchUsers() {
    try{

    const users = await fetch("https://jsonplaceholder.typicode.com/users");
    console.log("API result", users);
    if(!users.ok){
        throw new Error("Failed to fetch users");
    }
const data = await users.json();
    console.log("API result",data);
}catch(error){
    console.error("Error fetching users:", error);
}finally{
    console.log("fetch users are working");
}
}
fetchUsers();