
// 1. GET HTML ELEMENTS

let userContainer = document.getElementById("userContainer");

let searchInput = document.getElementById("searchInput");
let genderFilter = document.getElementById("genderFilter");
let ageFilter = document.getElementById("ageFilter");
let departmentFilter = document.getElementById("departmentFilter");
let sortFilter = document.getElementById("sortFilter");

let loading = document.getElementById("loading");
let error = document.getElementById("error");
let noUsers = document.getElementById("noUsers");

let prevBtn = document.getElementById("prevBtn");
let nextBtn = document.getElementById("nextBtn");
let pageNumber = document.getElementById("pageNumber");

let userModal = document.getElementById("userModal");
let modalDetails = document.getElementById("modalDetails");


// 2. VARIABLES

let users = [];
let currentPage = 1;
let usersPerPage = 10;


// 3. FETCH API DATA

async function fetchUsers() {

    try {

        loading.textContent = "Loading users...";
        error.textContent = "";
        userContainer.innerHTML = "";

        let response = await fetch("https://dummyjson.com/users?limit=0");

        if (!response.ok) {
            throw new Error("Unable to fetch user data");
        }

        let data = await response.json();

        users = data.users;

        currentPage = 1;

        displayStatistics();
        displayDepartments();
        displayUsers();

        loading.textContent = "";

    }

    catch (err) {

        loading.textContent = "";
        error.textContent = "Something went wrong: " + err.message;

    }

}


// 4. DISPLAY STATISTICS

function displayStatistics() {

    let male = 0;
    let female = 0;

    let departments = [];

    for (let i = 0; i < users.length; i++) {

        if (users[i].gender === "male") {
            male++;
        }

        if (users[i].gender === "female") {
            female++;
        }

        let department = users[i].company.department;

        if (!departments.includes(department)) {
            departments.push(department);
        }

    }

    document.getElementById("totalUsers").textContent = users.length;

    document.getElementById("maleUsers").textContent = male;

    document.getElementById("femaleUsers").textContent = female;

    document.getElementById("totalDepartments").textContent = departments.length;

}


// 5. DISPLAY DEPARTMENTS IN FILTER

function displayDepartments() {

    let departments = [];

    for (let i = 0; i < users.length; i++) {

        let department = users[i].company.department;

        if (!departments.includes(department)) {
            departments.push(department);
        }

    }

    departments.sort();

    departmentFilter.innerHTML = '<option value="">All Departments</option>';

    for (let i = 0; i < departments.length; i++) {

        let option = document.createElement("option");

        option.value = departments[i];
        option.textContent = departments[i];

        departmentFilter.appendChild(option);

    }

}


// 6. SEARCH, FILTER AND SORT USERS

function getFilteredUsers() {

    let search = searchInput.value.toLowerCase();

    let gender = genderFilter.value;
    let age = ageFilter.value;
    let department = departmentFilter.value;
    let sort = sortFilter.value;

    let result = users.filter(function(user) {

        let firstName = user.firstName.toLowerCase();
        let lastName = user.lastName.toLowerCase();

        let searchMatch =
            firstName.includes(search) ||
            lastName.includes(search);

        let genderMatch =
            gender === "" || user.gender === gender;

        let ageMatch = true;

        if (age === "above") {
            ageMatch = user.age > 30;
        }

        if (age === "below") {
            ageMatch = user.age < 30;
        }

        let departmentMatch =
            department === "" ||
            user.company.department === department;

        return searchMatch &&
               genderMatch &&
               ageMatch &&
               departmentMatch;

    });


    // SORTING

    if (sort === "nameAsc") {

        result.sort(function(a, b) {
            return a.firstName.localeCompare(b.firstName);
        });

    }

    else if (sort === "nameDesc") {

        result.sort(function(a, b) {
            return b.firstName.localeCompare(a.firstName);
        });

    }

    else if (sort === "ageAsc") {

        result.sort(function(a, b) {
            return a.age - b.age;
        });

    }

    else if (sort === "ageDesc") {

        result.sort(function(a, b) {
            return b.age - a.age;
        });

    }

    return result;

}


// 7. DISPLAY USER CARDS

function displayUsers() {

    userContainer.innerHTML = "";

    noUsers.textContent = "";

    let filteredUsers = getFilteredUsers();

    let totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    if (currentPage > totalPages) {
        currentPage = Math.max(1, totalPages);
    }

    if (filteredUsers.length === 0) {

        noUsers.textContent = "No users found";

        pageNumber.textContent = "Page 0 of 0";

        prevBtn.disabled = true;
        nextBtn.disabled = true;

        return;

    }


    // PAGINATION

    let start = (currentPage - 1) * usersPerPage;

    let end = start + usersPerPage;

    let pageUsers = filteredUsers.slice(start, end);


    // CREATE USER CARDS

    for (let i = 0; i < pageUsers.length; i++) {

        let user = pageUsers[i];

        let card = document.createElement("div");

        card.className = "user-card";


        let image = document.createElement("img");

        image.src = user.image;
        image.alt = user.firstName;


        let name = document.createElement("h3");

        name.textContent = user.firstName + " " + user.lastName;


        let id = document.createElement("p");

        id.textContent = "User ID: " + user.id;


        let age = document.createElement("p");

        age.textContent = "Age: " + user.age;


        let gender = document.createElement("p");

        gender.textContent = "Gender: " + user.gender;


        let email = document.createElement("p");

        email.textContent = "Email: " + user.email;


        let phone = document.createElement("p");

        phone.textContent = "Phone: " + user.phone;


        let company = document.createElement("p");

        company.textContent = "Company: " + user.company.name;


        let department = document.createElement("p");

        department.textContent =
            "Department: " + user.company.department;


        let button = document.createElement("button");

        button.textContent = "View Details";

        button.addEventListener("click", function() {
            viewDetails(user);
        });


        card.appendChild(image);
        card.appendChild(name);
        card.appendChild(id);
        card.appendChild(age);
        card.appendChild(gender);
        card.appendChild(email);
        card.appendChild(phone);
        card.appendChild(company);
        card.appendChild(department);
        card.appendChild(button);

        userContainer.appendChild(card);

    }


    // UPDATE PAGE NUMBER

    pageNumber.textContent =
        "Page " + currentPage + " of " + totalPages;

    prevBtn.disabled = currentPage === 1;

    nextBtn.disabled = currentPage === totalPages;

}


// 8. VIEW USER DETAILS

function viewDetails(user) {

    modalDetails.innerHTML = "";

    let title = document.createElement("h2");

    title.textContent = user.firstName + " " + user.lastName;

    modalDetails.appendChild(title);


    function addDetail(label, value) {

        let paragraph = document.createElement("p");

        paragraph.textContent = label + ": " + value;

        modalDetails.appendChild(paragraph);

    }


    let image = document.createElement("img");

    image.src = user.image;
    image.alt = user.firstName;
    image.style.width = "100px";
    image.style.borderRadius = "50%";

    modalDetails.appendChild(image);


    addDetail("User ID", user.id);
    addDetail("First Name", user.firstName);
    addDetail("Last Name", user.lastName);
    addDetail("Age", user.age);
    addDetail("Gender", user.gender);
    addDetail("Email", user.email);
    addDetail("Phone", user.phone);

    addDetail("Address", user.address.address);
    addDetail("City", user.address.city);
    addDetail("State", user.address.state);
    addDetail("Postal Code", user.address.postalCode);

    addDetail("Company", user.company.name);
    addDetail("Department", user.company.department);
    addDetail("Job Title", user.company.title);

    userModal.style.display = "flex";

}


// 9. CLOSE MODAL

document.getElementById("closeModal").addEventListener("click", function() {

    userModal.style.display = "none";

});

userModal.addEventListener("click", function(event) {

    if (event.target === userModal) {
        userModal.style.display = "none";
    }

});


// 10. SEARCH EVENT

searchInput.addEventListener("input", function() {

    currentPage = 1;

    displayUsers();

});


// 11. FILTER EVENTS

genderFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});

ageFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});

departmentFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});


// 12. SORT EVENT

sortFilter.addEventListener("change", function() {

    currentPage = 1;

    displayUsers();

});


// 13. PREVIOUS PAGE

prevBtn.addEventListener("click", function() {

    if (currentPage > 1) {

        currentPage--;

        displayUsers();

    }

});


// 14. NEXT PAGE

nextBtn.addEventListener("click", function() {

    let filteredUsers = getFilteredUsers();

    let totalPages = Math.ceil(filteredUsers.length / usersPerPage);

    if (currentPage < totalPages) {

        currentPage++;

        displayUsers();

    }

});


// 15. REFRESH DATA

document.getElementById("refreshBtn").addEventListener("click", function() {

    searchInput.value = "";
    genderFilter.value = "";
    ageFilter.value = "";
    departmentFilter.value = "";
    sortFilter.value = "";

    currentPage = 1;

    fetchUsers();

});


// 16. START APPLICATION

fetchUsers();
