console.log("Construction Website Loaded");
const filterButtons = document.querySelectorAll(".filter-btn");
const projects = document.querySelectorAll(".project-card");

filterButtons.forEach(button => {

button.addEventListener("click", () => {

filterButtons.forEach(btn => btn.classList.remove("active"));
button.classList.add("active");

let filter = button.getAttribute("data-filter");

projects.forEach(project => {

if(filter === "all" || project.classList.contains(filter)){
project.style.display = "block";
}else{
project.style.display = "none";
}

});

});

});
function toggleChat(){

let chat = document.getElementById("chatbotBox");

if(chat.style.display === "block"){
chat.style.display = "none";
}else{
chat.style.display = "block";
}

}