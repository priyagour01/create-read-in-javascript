// Create Data
let users = JSON.parse(localStorage.getItem("users")) || [];

document.getElementById("userForm").addEventListener("submit",(e) => {
    e.preventDefault();
    let name=document.getElementById("name").value ;
    let email=document.getElementById("email").value ;
    let contact=document.getElementById("contact").value ;
    let age=document.getElementById("age").value ;
    let course=document.getElementById("course").value ;
    let image=document.getElementById("image").value ;

    let newUser = { name, email, contact, age, course, image };
    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));
    displayUsers();
    alert("User data successfully!");

    document.getElementById("userForm").reset();
});

// Read Data
function displayUsers() {
let tbody = document.getElementById("userList");
users.forEach((user, index)=> {
    tbody.innerHTML +=`
      <tr>
      <td>${ index + 1 }</td>
      <td>${ user.name }</td>
      <td>${ user.email }</td>
      <td>${ user.contact }</td>
      <td>${ user.age }</td>
      <td>${ user.course }</td>
      <td>${ user.image }</td>
      </tr>
    `;
});
}
displayUsers();

