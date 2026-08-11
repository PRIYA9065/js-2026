/**
 * Structure for employee table
employee = {
    name,
    role,
    salary,
    phoneNumber,
    email,
    company
}
 */

let empObj = [
    {
        name : "aravind",
        role : "SDE",
        salary : "200000",
        phoneNumber : "904940309",
        email : "aravind@gmail.com",
        company : "Google",
    },

    {
        name : "Arushi",
        role : "SDE1",
        salary : "100000",
        phoneNumber : "999889309",
        email : "arushi@gmail.com",
        company : "Walmart",
    }
]

/**
 
 */
const tbody = document.getElementById("tbody");
let popup = document.querySelector(".popup");
const form = document.getElementById("form");

let employeeId = 1;

function employeeDetails(empObj){
    //lets add employee details in table
    /**
     <tr>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
        <td></td>
      </tr>

      in this we have to add employee details dynamincally so we are creating 'tr' element
      and one srno 'td' element and then append it to tr then, create a for loop which reders on empObj where we create 'td' element and 
      append that value to tr
     */
    const tr = document.createElement("tr");

    const srno = document.createElement("td");
    srno.innerText = employeeId++;
    tr.appendChild(srno);

    for(let key in empObj){
        const cell = document.createElement("td");
        cell.innerText = empObj[key];
        tr.appendChild(cell);
    }

    /**
     * <td>
     *     <button>delete</button>
     *     <button>Edit</button>
     * </td>
     */

    const actions = document.createElement("td");
    const deleteButton = document.createElement("button");
    const editButton = document.createElement("button");
    deleteButton.innerText = "delete";
    editButton.innerText = "edit"; 
    actions.append(deleteButton, editButton);
    tr.appendChild(actions);
    

    //adding event listeners to both buttons
    deleteButton.addEventListener("click", deleteRecord);
    editButton.addEventListener("click", editRecord);

    tbody.appendChild(tr);
}
//after that here we run a forEach loop to extract all values of employee obj
empObj.forEach((emp) => {
    employeeDetails(emp);
});


//Now we have to all these things dynamically
//Here we are toggling form display which is initally none and after clicking 'add employee' it is flex

function togglePopup(){
    if(popup.style.display === "none"){
        popup.style.display = "flex";
    }
    else{
        popup.style.display = "none";
    }
}

//Handling form submission

form.addEventListener("submit", (e) => {
    e.preventDefault();
    let employee = {
        name : form.ename.value,
        role : form.role.value,
        salary : form.salary.value,
        phone : form.phone.value,
        email : form.email.value,
        company : form.company.value
    }
    
    //Now adding this data of employee fetch from user input form we use 'employeeDetails' by passing 'employee' obj
    employeeDetails(employee);
    //and then close popup
    //As we are not disconnecting form we are just fiding element thats why when we open form again it shows input values in input fields
    //to avoid data after adding data we reset form elements
    togglePopup();
    form.reset();

 })

 //HIDING and DISCONNECTION form is different
 //to disconnect use use remove() method which disconnect element from DOM tree 
 //and for hiding we use style.display = none which hides element

 //Function for delete Record
 function deleteRecord(e) {
    let delete_tr = e.target.parentNode.parentNode;
    delete_tr.remove();
 }

 //Function for edit Record
 function editRecord(e) {

 }
