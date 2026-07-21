//Get HTML element 
const postsList = document.getElementById("posts-list");
const commentsList = document.getElementById("comments-list");
const albumsList = document.getElementById("albums-list");
const photosList = document.getElementById("photos-list");
const todosList = document.getElementById("todos-list");
const usersList = document.getElementById("users-list");

//serch By Id HTML element
const form = document.getElementById("search-form");
const resourceInput = document.getElementById("resource-input");
const idInput = document.getElementById("id-input");
const resultList = document.getElementById("result-list");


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


// Display posts

async function renderPosts() {
    const posts = await getAll("posts");

    for(const post of posts) {

        const li = document.createElement("li");

        li.textContent =`${post.id} - ${post.title}`;

        postsList.appendChild(li);
    }

}

// Display comments

async function renderComments() {
    const comments = await getAll("comments");

    for(const comment of comments) {

        const li = document.createElement("li");

        li.textContent =`${comment.id} - ${comment.name}`;

        commentsList.appendChild(li);
    }
}

// Display albums
async function renderAlbums() {
    const albums = await getAll("albums");

    for(const album of albums) {
        const li = document.createElement("li");

        li.textContent = `${album.id} - ${album.title}`;

        albumsList.appendChild(li);
    }
}

// Display photos

async function renderPhotos() {
    const photos = await getAll("photos");

    for(const photo of photos) {
        const li = document.createElement("li");

        li.textContent =
        `${photo.id} - ${photo.title}`;

        photosList.appendChild(li);
    }
}


// Display todos
async function renderTodos() {
    const todos = await getAll("todos");

    for(const todo of todos) {
        const li = document.createElement("li");

        li.textContent = `${todo.id} - ${todo.title} - Completed: ${todo.completed}`;
        todosList.appendChild(li);
    }
}


// Display users
async function renderUser() {
    const users = await getAll("users");

    for(const user of users){

        const li = document.createElement("li");
        li.textContent = `${user.id} - ${user.name}`

        usersList.appendChild(li);
    }
}
 renderPosts();
 renderComments();
 renderAlbums();
 renderPhotos();
 renderTodos();
 renderUser();


// Get ONE Item by ID
async function getById(resource, id) {
    try{
        //send GET request
        const response = await fetch(`${Base_URL}/${resource}/${id}`);

        //convert reponse to JSON
        const data = await response.json();

        //show result in console
        console.log(`${response} ID ${id}: `);
        console.log(data);

        return data;
    } catch(error) {
        console.log("Error: " + error);
    }
}

/* 
getById("posts", 1);
getById("comments", 5); 
getById("albums", 3); 
getById("photos", 10); 
getById("todos", 7); 
getById("users", 5);
*/

//event listener for form
form.addEventListener("submit", async function(event){
    //prevent page refresh
    event.preventDefault();

    //get user input value
    const resource = resourceInput.value;

    const id = idInput.value;

    //call function
    const data = await getById(resource, id);

    //Display Result
    resultList.innerHTML = "";


    const li = document.createElement("li");


    li.textContent = JSON.stringify(data);


    resultList.appendChild(li);
})