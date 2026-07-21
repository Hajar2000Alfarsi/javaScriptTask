//Get HTML element 
const list = document.getElementById("data-list");

//JSON Placeholder
const Base_URL = "https://jsonplaceholder.typicode.com";

//GET ALL Resource
async function getAll(resource) {
    try {
        //send Get Request
        const response = await fetch(`${Base_URL}/${resource}`);

        //convert response to JSON
        const data = await response.json();

        console.log(`All ${resource}: `);
        console.log(data);

        return data;
    } catch(error) {
        console.log("Error: " ,error);
        return [];
    }
}

async function render() {
    const users = await getAll("users");

    for(const user of users){
        const li = document.createElement("li");
        li.textContent = `${user.id} - ${user.name}`

        list.append(li);
    }
}
 render();