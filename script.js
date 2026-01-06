function validateForm() {
  let name = document.getElementById("name").value;
  let email = document.getElementById("email").value;

  if (name === "" || email === "") {
    alert("All fields are required");
    return false;
  }
  alert("Form submitted successfully");
  return true;
}

function addTask() {
  let task = document.getElementById("taskInput").value;
  if (task === "") return;

  let li = document.createElement("li");
  let btn=document.createElement("button");
  let para=document.createElement("p");
  para.textContent = task;
  btn.textContent="delete";
  li.appendChild(para);
  li.appendChild(btn);
  document.getElementById("taskList").appendChild(li);
  li.onclick = () => li.remove();
  document.getElementById("taskInput").value = "";
}
