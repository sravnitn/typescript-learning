
interface User {
    id: number;
    name: string;
    username: string;
    email: string;
    phone:string
}
//declaring generic function
async function fetchJson<T>(link: string): Promise<T> {
    const response = await fetch(link);
    console.log("API result:", response);
    if (!response.ok) {
        throw new Error("Failed to fetch data");
    }

    const data = await response.json();

    console.log("API result:", data);

    return data;
}
async function fetchUsers() {
    const data = await fetchJson<User[]>(
        "https://jsonplaceholder.typicode.com/users"
    );

   //mapping the data 
    const users: User[] = data.map(user => ({
        id: user.id,
        name: user.name,
        username: user.username,
        email: user.email,
        phone: user.phone
    }));

    console.log("Filtered Users:", users);
}

fetchUsers();