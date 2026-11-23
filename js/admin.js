/*
CIT2011 Web Programming – Group Project
  Mount Alvernia High School, 2 Queen's Drive, Montego Bay, St. James
  Group Members:
    Landa Shereves – 1808195 – Friday 7–9pm
    Talia [Surname] – [ID] – [Lab day/time]
    Tavia Gabbidon – 2502690 – Friday 7-9pm
    Micah [Surname] – [ID] – [Lab day/time]
    Cobran [Surname] – [ID] – [Lab day/time]
 * File: admin.js
 * Project: CIT2011 Web Programming – Group Project
 * School: Mount Alvernia High School, 2 Queen's Drive, Montego Bay, St. James
 * Group members (name, ID#, lab day/time):
 *   Landa Shereves – 1808195 – Friday 7–9pm
 *   Talia [Surname] – [ID] – [Lab day/time]
 *   Tavia Gabbidon – 2502690 – Friday 7-9pm
 *   Micah [Surname] – [ID] – [Lab day/time]
 *   Cobran [Surname] – [ID] – [Lab day/time]
 * Owner: Member 3 - Administration UI & connecting auth.js to admin from to Database Manager
 * Purpose:  Used charged data keys to connect Admin to the db/storage to register and organized student details.
*/


//control access
requireRole(["admin"]);

//display admin nameon webpage
showUserName("admin-name");

//declaring variable in javascript for html elements
const studentForm = document.getElementById("student-form");
const studentTableBody = document.getElementById("student-table-body");
const searchInput = document.getElementById("student-search");

const noStudentMessage = document.getElementById("no-student-message");
const formMessage = document.getElementById("form-message");

const submitBtn = document.getElementById("register-btn");
const cancelBtn = document.getElementById("cancel-btn");

const cohortFilter = document.getElementById("cohort-filter");
const totalStudents = document.getElementById("total-students");
const activeStudents = document.getElementById("active-students");
const inactiveStudents = document.getElementById("inactive-students");

const studentIdDisplay = document.getElementById("student-id-display");
const firstName = document.getElementById("first-name");
const lastName = document.getElementById("last-name");
const className = document.getElementById("class-name");
const enrollmentTerm = document.getElementById("enrollment-term");
const academicYear =document.getElementById("academic-year");
const tuitionAmount =document.getElementById("tuition-amount");
const statusValue =document.getElementById("status");

//error display elements
const firstNameError = document.getElementById("first-name-error");
const lastNameError = document.getElementById("last-name-error");
const classNameError = document.getElementById("class-name-error");
const enrollmentTermError = document.getElementById("enrollment-term-error");
const academicYearError = document.getElementById("academic-year-error");
const tuitionAmountError =document.getElementById("tuition-amount-error");
const statusError =document.getElementById("status-error");

//hold student records from db
let students = [];

//hold student ID for editing
let editStudentId = null;

//load students
function loadStudents()
{
    students = getData(STUDENTS_KEY);
}



//show popups
function showMessage(message, type)
{
    formMessage.textContent = message;

    if(type === "success")
    {
        formMessage.style.color = "green";
    }
    else
    {
        formMessage.style.color ="red";
    }
}


//validation function for inputs
function validateStudent()
{
    let isValid = true;

    //clear previous error messages
    firstNameError.textContent = "";
    lastNameError.textContent ="";
    classNameError.textContent = "";
    enrollmentTermError.textContent = "";
    academicYearError.textContent = "";
    tuitionAmountError.textContent="";
    statusError.textContent ="";

//get user values entered
    const firstNameValue = firstName.value.trim();
    const lastNameValue = lastName.value.trim();
    const classNameValue = className.value.trim();
    const enrollmentTermValue = enrollmentTerm.value.trim();
    const academicYearValue = academicYear.value.trim();
    const tuitionValue = tuitionAmount.value.trim();
    const status = statusValue.value.trim();
  

//firstname val
    if(firstNameValue === "")
    {
        firstNameError.textContent = "Student first name is required";
        isValid = false;
    }
    else if(!/^[a-zA-Z\s'-]+$/.test(student.firstName))
    {
        firstNameError.textContent = "First name contains invalid charcheters"
        isValid = "false";
    }
//lastname val
    if(lastNameValue === "")
    {
        lastNameError.textContent = "Student last name is required";
        isValid = false;
    }
    else if(!/^[a-zA-Z\s'-]+$/.test(student.lastName))
    {
        lastNameError.textContent = "Last name contains invalid charcheters"
        isValid = "false";
    }

    //class val
    if(classNameValue === "")
    {
        classNameError.textContent = "Student class is required";
        isValid = false;
    }

    //semseter val
    if(enrollmentTermValue === "")
    {
        enrollmentTermError.textContent = "Semeter is required";
        isValid = false;
    }

     if(!/^\d{4}\/\d{4}$/.test(academicYear) === "")
    {
        academicYearError.textContent = "Enter the year format is YYYY/YYYY";
        isValid = false;
    }
    

    if(tuitionValue === "" || !Number.isFinite(Number(tuitionAmount)) || Number(tuitionAmount) < 0)
    {
        tuitionAmountError.textContent = "Enter a valid tuition amount";
        isValid = false;
    }

    //status val
    if(status === "")
    {
        statusError.textContent = "Please select a student status";
        isValid = false;
    }

    

return isValid;

}

//reset form function
function clearStudentForm()
{
    studentForm.reset();
    editStudentId = null;
    submitBtn.textContent = "Register Student";
    cancelBtn.hidden = true;

    studentIdDisplay.value = getNextId(STUDENTS_KEY, "ST", "studentId", 3);

    academicYear.value = "2026/2027";
    tuitionAmount.value = "30000";

     //clear previous error messages
    firstNameError.textContent = "";
    lastNameError.textContent ="";
    classNameError.textContent = "";
    enrollmentTermError.textContent = "";
    academicYearError.textContent = "";
    tuitionAmountError.textContent="";
    statusError.textContent ="";

    formMessage.textContent ="";
}

//submit function
function registerStudent()
{
    if(!validateStudent())
    {
        return;
    }

    //generate student id
    const newStudentId = getNextId(STUDENTS_KEY, "ST", "studentId", 3);

    //create student object
    const newStudent = 
    {
        studentId: newStudentId, firstName: firstName.value.trim(), lastName: lastName.value.trim(), className: className.value, enrollmentTerm: enrollmentTerm.value,academicYear: academicYear.value.trim(), tuitionAmount: Number(tuitionAmount.value), statusValue: statusValue.value
    };

    //add student to the array
    students.push(newStudent);

//save the updated array using mem 2 storage
    saveData(STUDENTS_KEY, students);

//refresh the dashboard and clear the form
    updateDashboard();
    displayStudents();
    clearStudentForm();

    showMessage("Student registered successfully", "success");
    
}

//edit function
function editStudent(studentId)
{
    //checks if the id matches with anything in the system
    const student = students.find(function(item)
    {
        return  item.studentId === studentId;
    });

    //stop if id isnt found
    if(!studentId)
    {
        return;
    }

    //keep trace of id being edited
    editingStudentId = student.studentId;

    //pulls id dtails
    studentIdDisplay.value = student.studentId;
    firstName.value = student.firstName;
    lastName.value = student.lastName;
    className.value = student.className;
    enrollmentTerm.value = student.enrollmentTerm;
    academicYear.value = student.academicYear;
    tuitionAmount.value = student.tuitionAmount;
    statusValue.value = student.statusValue;

    //change btn text
    submitBtn.textContent ="Update Student";

    //show cancel btn
    cancelBtn.hidden = false;

    //clear old messages
    formMessage.textContent = "";

}

//update function
function updateStudent(studentId)
{
    //checks if the id is not valid
    if(!validateStudent(studentId))
    {
        return;
    }

    //find the posotion student is being edited from
  const studentIndex = students.findIndex(function(student)
    {
        return student.studentId === editingStudentId;
    });

     if(studentIndex === -1)
    {
        showMessage("Student record not found", "error");
        return;
    }
    //create updated student object
    const updatedStudent = 
    {
        studentId: editStudentId, firstName: firstName.value.trim(), lastName: lastName.value.trim(), className: className.value, enrollmentTerm: enrollmentTerm.value,academicYear: academicYear.value.trim(), tuitionAmount: Number(tuitionAmount.value), statusValue: statusValue.value
    };

    //replace old record
    students[studentIndex] = updatedStudent;

    //save shanges to storage
    saveData(STUDENTS_KEY, students);

    //refresh dashboard and table
    updateDashboard();
    displayStudents();
    clearStudentForm();

    
     showMessage("Student updated successfully!", "success");

}

function deleteStudent(studentId)
{
    //use mem 2 delete function
    const deleted = deleteStudentCascade(studentId);

    if(deleted)
    {
        //load latest student records
        loadStudents();

        //refresh dash
        updateDashboard();

        //refresh table
        displayStudents();

        //reset the form if this student was being edited
        if(editingStudentId == studentId)
        {
            clearStudentForm();
        }

        showMessage("Student deleted successfully!", "success");
    }
}

//display function
function displayStudents()
{
    //counts all students
    totalStudents.textContent = students.length;

    //count actives
    const activeCount = students.filter(function(student)
    {
        return student.status === "active";
    }).length;

    activeStudents.textContent = activeCount;

    //count inactives
    const inactiveCount = students.filter(function(student)
    {
        return student.status === "inactive";
    }).length;

    inactiveStudents.textContent = inactiveCount;



    //clear table before displaying students
    studentTableBody.innerHTML = "";

    //get searched and filtered values
    const searchValue = studentSearch.value.toLowerCase().trim();
    const selectedCohort = cohortFilter.value;

    const filteredStudents = students.filter(function(student)
{
    const fullName = (student.firstName +" " + student.lastName).toLowerCase();

    const matchesSearch = fullName.includes(searchValue) || student.studentId.toLowerCase().includes(searchValue);

    const matchesCohort = selectedCohort === "all" || student.enrollmentTerm === selectedCohort;

    return matchesSearch && matchesCohort;
});


    //check if any matches are found
    if(filteredStudents.length === 0)
    {
        noStudentsMessage.hidden = false;
    }
    else
    {
        noStudentMessage.hidden = true;
    }

    //create table row for each student
    filteredStudents.forEach(function(student)
{
    const row = document.createElement("tr");

    const studentDetails = 
    [
        student.studentId,
        student.firstName,
        student.lastName,
        student.className,
        student.enrollmentTerm,
        student.academicYear,
        "JMD " + Number(student.tuition).toLocaleString(),student.status

    ];
    //add student infor in row
    studentDetails.forEach(function(detail)
{
    const cell = document.createElement("td");
    
    cell.textContent = detail;

    row.appendChild(cell);
});

//create action sec
const actionCell = document.createElement("td");

//create edit btn
const editButton = document.createElement("button");
editButton.textContent = "Edit";
editButton.dataset.action = "edit";
editButton.dataset.studentId = student.studentId;

const deleteButton = document.createElement("button");
deleteButton.textContent = "Delete";
deleteButton.dataset.action = "delete";
deleteButton.dataset.studentId = student.studentId;

//add btns to the action sec
actionCell.appendChild(editButton);
actionCell.appendChild(deleteButton);

//add sec to the row
row.appendChild(actionCell);

//add the completed row to the tbl
studentTableBody.appendChild(row);


});


}

function updateDashboard()
{
     //counts all students
    totalStudents.textContent = students.length;

    //count actives
    const activeCount = students.filter(function(student)
    {
        return student.status === "active";
    }).length;

    activeStudents.textContent = activeCount;

    //count inactives
    const inactiveCount = students.filter(function(student)
    {
        return student.status === "inactive";
    }).length;

    inactiveStudents.textContent = inactiveCount;


}

//register or upddate student
studentForm.addEventListener("submit", function(event)
{
    event.preventDefault();

    if(editStudentId === null)
    {
        registerStudent();
    }
    else
    {
        updateStudent();
    }
});

//cancel editing btn
cancelEditingButton.addEventListener("click", function()
{
    clearStudentForm();
});


//search sudents
studentSearch.addEventListener("input", function()
{
    displayStudents();
});

//filter students
cohortFilter.addEventListener("change", function()
{
    displayStudents();
})

//edit and delet btns in the table
studentTableBody.addEventListener("click", function(event)
{
    const  button = event.target.closest("button");

    if(!button)
    {
        return;
    }

    const studentId = button.dataset.studentId;

    if(button.dataset.action === "edit")
    {
        editStudent(studentId);
    }
    else if(button.dataset.action === "delete")
    {
        deleteStudent(studentId);
    }
});


//clear error message when correcting
document.getElementById("first-name").addEventListener("input", function()
{
    firstNameError.textContent = "";
});

document.getElementById("last-name").addEventListener("input", function()
{
    lastNameError.textContent = "";
});

document.getElementById("class-name").addEventListener("change", function()
{
    classNameError.textContent = "";
});

document.getElementById("enrollment-term").addEventListener("change", function()
{
   enrollmentTermError.textContent = "";
});

document.getElementById("academic-year").addEventListener("input", function()
{
    academicYearError.textContent = "";
});

document.getElementById("tuition-amount").addEventListener("input", function()
{
    tuitionAmountError.textContent = "";
})

document.getElementById("status").addEventListener("change", function()
{
    statusError.textContent = "";
});


//initialize dashboard
loadStudents();
updateDashboard();
displayStudents();
clearStudentForm();
