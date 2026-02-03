
const form = document.querySelector("form");
const tableBody = document.getElementById("tableBody");
const errorMsg = document.getElementById("errorMsg");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function (e) {
  e.preventDefault(); 

  
  const fname = document.getElementById("fname").value.trim();
  const lname = document.getElementById("lname").value.trim();
  const age = document.getElementById("age").value;
  const gender = document.getElementById("gender").value;


  errorMsg.classList.add("d-none");
  errorMsg.textContent = "";


  if (fname === "" || lname === "" || age === "" || gender === "") {
    errorMsg.textContent = "All fields are required.";
    errorMsg.classList.remove("d-none");
    return;
  }

  if (age <= 0) {
    errorMsg.textContent = "Age must be greater than 0.";
    errorMsg.classList.remove("d-none");
    return;
  }

  
  const row = `
    <tr>
      <td>${fname}</td>
      <td>${lname}</td>
      <td>${age}</td>
      <td>${gender}</td>
    </tr>
  `;

  tableBody.innerHTML += row;


  successMsg.textContent = "Submitted successfully!";
  successMsg.classList.remove("d-none");

    
  form.reset();
});
