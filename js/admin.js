

/*
 * UNIVERSITY OF TECHNOLOGY, JAMAICA
 * School of Computing and IT (SCIT)
 *
 * Module Code: CIT2011
 * Module Name: Web Programming
 * Assignment: Group Assignment – School Portal Web Application
 * Project: Mount Alvernia High School Portal
 * School Address: 2 Queen's Drive, Montego Bay, St. James, Jamaica
 *
 * Tutor: Ms. Sirisha Badhika
 * Submission Date: November 27, 2026
 *
 * GROUP MEMBERS:
 * Member 1: Landa Shereves  | 1808195 | Friday, 7–9 PM
 * Member 2: Neve Griffiths  | 2202933 | Friday, 7–9 PM
 * Member 3: Tavia Gabbidon  | 2502690 | Friday, 7–9 PM
 * Member 4: Micah Hall      | 2101829 | Friday, 7–9 PM
 * Member 5: Khalil Cobran   | 2305017 | Friday, 7–9 PM
 *
 * File: admin.js
 * Owner: Member 3 – Administrative Developer
 * Purpose: Student registration, validation, editing, deletion,
 *          searching, filtering, and Academic Matrix management.
 *
 * Technologies: HTML5, CSS3, JavaScript
 */

// control access
requireRole(["admin"]);

// display admin name on webpage
showUserName("admin-name");

// declaring variable in javascript for html elements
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
const academicYear = document.getElementById("academic-year");
const tuitionAmount = document.getElementById("tuition-amount");
const statusValue = document.getElementById("status");

// error display elements
const firstNameError = document.getElementById("first-name-error");
const lastNameError = document.getElementById("last-name-error");
const classNameError = document.getElementById("class-name-error");
const enrollmentTermError = document.getElementById("enrollment-term-error");
const academicYearError = document.getElementById("academic-year-error");
const tuitionAmountError = document.getElementById("tuition-amount-error");
const statusError = document.getElementById("status-error");

// hold student records from db
let students = [];

// hold student ID for editing
let editStudentId = null;

// load students
function loadStudents() {
  const savedStudents = getData(STUDENTS_KEY);
  students = Array.isArray(savedStudents) ? savedStudents : [];
}

// show popups
function showMessage(message, type) {
  formMessage.textContent = message;

  if (type === "success") {
    formMessage.style.color = "green";
  } else {
    formMessage.style.color = "red";
  }
}

// clear all error messages
function clearErrors() {
  firstNameError.textContent = "";
  lastNameError.textContent = "";
  classNameError.textContent = "";
  enrollmentTermError.textContent = "";
  academicYearError.textContent = "";
  tuitionAmountError.textContent = "";
  statusError.textContent = "";
}

// validation function for inputs
function validateStudent() {
  let isValid = true;

  // clear previous error messages
  clearErrors();

  // get user values entered
  const firstNameValue = firstName.value.trim();
  const lastNameValue = lastName.value.trim();
  const classNameValue = className.value.trim();
  const enrollmentTermValue = enrollmentTerm.value.trim();
  const academicYearValue = academicYear.value.trim();
  const tuitionValue = tuitionAmount.value.trim();
  const status = statusValue.value.trim();

  // firstname val
  if (firstNameValue === "") {
    firstNameError.textContent = "Student first name is required";
    isValid = false;
  } else if (!/^[a-zA-Z\s'-]{2,30}$/.test(firstNameValue)) {
    firstNameError.textContent =
      "First name must be 2–30 characters using letters, spaces, hyphens or apostrophes";
    isValid = false;
  }

  // lastname val
  if (lastNameValue === "") {
    lastNameError.textContent = "Student last name is required";
    isValid = false;
  } else if (!/^[a-zA-Z\s'-]{2,30}$/.test(lastNameValue)) {
    lastNameError.textContent =
      "Last name must be 2–30 characters using letters, spaces, hyphens or apostrophes";
    isValid = false;
  }

  // class val
  if (classNameValue === "") {
    classNameError.textContent = "Student class is required";
    isValid = false;
  }

  // semester val
  if (enrollmentTermValue === "") {
    enrollmentTermError.textContent = "Enrollment term is required";
    isValid = false;
  }

  // academic year val
  const yearMatch = academicYearValue.match(/^(\d{4})\/(\d{4})$/);

  if (
    !yearMatch ||
    Number(yearMatch[2]) !== Number(yearMatch[1]) + 1
  ) {
    academicYearError.textContent =
      "Enter a valid academic year, for example 2026/2027";
    isValid = false;
  }

  // tuition val
  if (
    tuitionValue === "" ||
    !Number.isFinite(Number(tuitionValue)) ||
    Number(tuitionValue) <= 0
  ) {
    tuitionAmountError.textContent = "Enter a tuition amount above 0";
    isValid = false;
  }

  // status val
  if (status === "") {
    statusError.textContent = "Please select a student status";
    isValid = false;
  }

  return isValid;
}

// reset form function
function clearStudentForm() {
  studentForm.reset();
  editStudentId = null;
  submitBtn.textContent = "Register Student";
  cancelBtn.hidden = true;

  studentIdDisplay.value = getNextId(
    STUDENTS_KEY,
    "ST",
    "studentId",
    3
  );

  academicYear.value = "2026/2027";
  tuitionAmount.value = "30000";

  // clear previous error messages
  clearErrors();

  formMessage.textContent = "";
}

// submit function
function registerStudent() {
  if (!validateStudent()) {
    return;
  }

  // generate student id
  const newStudentId = getNextId(
    STUDENTS_KEY,
    "ST",
    "studentId",
    3
  );

  // create student object
  const newStudent = {
    studentId: newStudentId,
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    className: className.value,
    enrollmentTerm: enrollmentTerm.value,
    academicYear: academicYear.value.trim(),
    tuition: Number(tuitionAmount.value),
    status: statusValue.value
  };

  // add student to the array
  students.push(newStudent);

  // save the updated array using mem 2 storage
  saveData(STUDENTS_KEY, students);

  // refresh the dashboard and clear the form
  updateDashboard();
  displayStudents();
  clearStudentForm();

  showMessage("Student registered successfully", "success");
}

// edit function
function editStudent(studentId) {
  // checks if the id matches with anything in the system
  const student = students.find(function(item) {
    return item.studentId === studentId;
  });

  // stop if student isn't found
  if (!student) {
    showMessage("Student record not found", "error");
    return;
  }

  // keep track of id being edited
  editStudentId = student.studentId;

  // pulls id details
  studentIdDisplay.value = student.studentId;
  firstName.value = student.firstName;
  lastName.value = student.lastName;
  className.value = student.className;
  enrollmentTerm.value = student.enrollmentTerm;
  academicYear.value = student.academicYear;
  tuitionAmount.value = student.tuition;
  statusValue.value = student.status;

  // change btn text
  submitBtn.textContent = "Update Student";

  // show cancel btn
  cancelBtn.hidden = false;

  // clear old messages
  clearErrors();
  formMessage.textContent = "";
}

// update function
function updateStudent() {
  // checks if the inputs are not valid
  if (!validateStudent()) {
    return;
  }

  // find the position of the student being edited
  const studentIndex = students.findIndex(function(student) {
    return student.studentId === editStudentId;
  });

  if (studentIndex === -1) {
    showMessage("Student record not found", "error");
    return;
  }

  // create updated student object
  const updatedStudent = {
    studentId: editStudentId,
    firstName: firstName.value.trim(),
    lastName: lastName.value.trim(),
    className: className.value,
    enrollmentTerm: enrollmentTerm.value,
    academicYear: academicYear.value.trim(),
    tuition: Number(tuitionAmount.value),
    status: statusValue.value
  };

  // replace old record
  students[studentIndex] = updatedStudent;

  // save changes to storage
  saveData(STUDENTS_KEY, students);

  // refresh dashboard and table
  updateDashboard();
  displayStudents();
  clearStudentForm();

  showMessage("Student updated successfully!", "success");
}

// delete function
function deleteStudent(studentId) {
  // confirm before deleting
  const confirmed = confirm(
    "Delete student " + studentId +
    "? Their grades and payments will also be removed."
  );

  if (!confirmed) {
    return;
  }

  // use mem 2 delete function
  const deleted = deleteStudentCascade(studentId);

  if (deleted) {
    // reset the form if this student was being edited
    const wasEditing = editStudentId === studentId;

    // load latest student records
    loadStudents();

    // refresh dash
    updateDashboard();

    // refresh table
    displayStudents();

    if (wasEditing) {
      clearStudentForm();
    }

    showMessage("Student deleted successfully!", "success");
  }
}

// display function
function displayStudents() {
  // clear table before displaying students
  studentTableBody.innerHTML = "";

  // get searched and filtered values
  const searchValue = searchInput.value.toLowerCase().trim();
  const selectedCohort = cohortFilter.value;

  const filteredStudents = students.filter(function(student) {
    const fullName = (
      student.firstName + " " + student.lastName
    ).toLowerCase();

    const matchesSearch =
      fullName.includes(searchValue) ||
      student.studentId.toLowerCase().includes(searchValue);

    const matchesCohort =
      selectedCohort === "all" ||
      student.enrollmentTerm === selectedCohort;

    return matchesSearch && matchesCohort;
  });

  // check if any matches are found
  if (filteredStudents.length === 0) {
    noStudentMessage.hidden = false;
  } else {
    noStudentMessage.hidden = true;
  }

  // create table row for each student
  filteredStudents.forEach(function(student) {
    const row = document.createElement("tr");

    const studentDetails = [
      student.studentId,
      student.firstName,
      student.lastName,
      student.className,
      student.enrollmentTerm,
      student.academicYear,
      "JMD " + Number(student.tuition).toLocaleString(),
      student.status
    ];

    // add student info in row
    studentDetails.forEach(function(detail) {
      const cell = document.createElement("td");

      cell.textContent = detail;

      row.appendChild(cell);
    });

    // create action sec
    const actionCell = document.createElement("td");

    // create edit btn
    const editButton = document.createElement("button");
    editButton.textContent = "Edit";
    editButton.dataset.action = "edit";
    editButton.dataset.studentId = student.studentId;

    // create delete btn
    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.dataset.action = "delete";
    deleteButton.dataset.studentId = student.studentId;

    // add btns to the action sec
    actionCell.appendChild(editButton);
    actionCell.appendChild(deleteButton);

    // add sec to the row
    row.appendChild(actionCell);

    // add the completed row to the tbl
    studentTableBody.appendChild(row);
  });
}

// dashboard counts function
function updateDashboard() {
  // counts all students
  totalStudents.textContent = students.length;

  // count actives
  const activeCount = students.filter(function(student) {
    return String(student.status).toLowerCase() === "active";
  }).length;

  activeStudents.textContent = activeCount;

  // count inactives
  const inactiveCount = students.filter(function(student) {
    return String(student.status).toLowerCase() === "inactive";
  }).length;

  inactiveStudents.textContent = inactiveCount;
}

// register or update student
studentForm.addEventListener("submit", function(event) {
  event.preventDefault();

  if (editStudentId === null) {
    registerStudent();
  } else {
    updateStudent();
  }
});

// cancel editing btn
cancelBtn.addEventListener("click", function() {
  clearStudentForm();
});

// search students
searchInput.addEventListener("input", function() {
  displayStudents();
});

// filter students
cohortFilter.addEventListener("change", function() {
  displayStudents();
});

// edit and delete btns in the table
studentTableBody.addEventListener("click", function(event) {
  const button = event.target.closest("button");

  if (!button) {
    return;
  }

  const studentId = button.dataset.studentId;

  if (button.dataset.action === "edit") {
    editStudent(studentId);
  } else if (button.dataset.action === "delete") {
    deleteStudent(studentId);
  }
});

// clear error message when correcting
firstName.addEventListener("input", function() {
  firstNameError.textContent = "";
});

lastName.addEventListener("input", function() {
  lastNameError.textContent = "";
});

className.addEventListener("change", function() {
  classNameError.textContent = "";
});

enrollmentTerm.addEventListener("change", function() {
  enrollmentTermError.textContent = "";
});

academicYear.addEventListener("input", function() {
  academicYearError.textContent = "";
});

tuitionAmount.addEventListener("input", function() {
  tuitionAmountError.textContent = "";
});

statusValue.addEventListener("change", function() {
  statusError.textContent = "";
});

// initialize dashboard
loadStudents();
updateDashboard();
displayStudents();
clearStudentForm();



/* ---------- Academic Matrix ---------- */

// Academic Matrix elements
const matrixYear = document.getElementById("matrix-year");
const matrixTerm = document.getElementById("matrix-term");
const matrixClass = document.getElementById("matrix-class");
const matrixSubject = document.getElementById("matrix-subject");
const matrixTableBody = document.getElementById("matrix-table-body");
const matrixMessage = document.getElementById("matrix-message");

// Retrieve an array safely from storage
function getMatrixRecords(storageKey) {
  const records = getData(storageKey);
  return Array.isArray(records) ? records : [];
}

// Display subject names in the Subject filter
function loadMatrixSubjects() {
  const subjects = getMatrixRecords(SUBJECTS_KEY);

  matrixSubject.innerHTML = '<option value="">All Subjects</option>';

  subjects.forEach(function(subject) {
    const option = document.createElement("option");

    option.value = subject.subjectId;
    option.textContent =
      subject.subjectName ||
      subject.name ||
      subject.subjectId;

    matrixSubject.appendChild(option);
  });
}

// Convert average marks into letter grades
function getMatrixLetterGrade(average) {
  if (average >= 80) return "A";
  if (average >= 70) return "B";
  if (average >= 60) return "C";
  if (average >= 50) return "D";
  return "F";
}

// Populate the Academic Matrix
function displayAcademicMatrix() {
  const matrixStudents = getMatrixRecords(STUDENTS_KEY);
  const grades = getMatrixRecords(GRADES_KEY);
  const subjects = getMatrixRecords(SUBJECTS_KEY);

  const selectedYear = matrixYear.value;
  const selectedTerm = matrixTerm.value;
  const selectedClass = matrixClass.value;
  const selectedSubject = matrixSubject.value;

  // Clear existing rows
  matrixTableBody.innerHTML = "";

  let recordCount = 0;

  grades.forEach(function(grade) {
    const student = matrixStudents.find(function(item) {
      return item.studentId === grade.studentId;
    });

    // Ignore records without a registered student
    if (!student) return;

    // Apply selected filters
    if (selectedYear &&
        grade.academicYear !== selectedYear) return;

    if (selectedTerm &&
        grade.gradingTerm !== selectedTerm) return;

    if (selectedClass &&
        student.className !== selectedClass) return;

    if (selectedSubject &&
        grade.subjectId !== selectedSubject) return;

    // Find subject details
    const subject = subjects.find(function(item) {
      return item.subjectId === grade.subjectId;
    });

    const subjectName = subject
      ? (subject.subjectName || subject.name || subject.subjectId)
      : grade.subjectId;

    // Calculate average
    const test1 = Number(grade.test1);
    const test2 = Number(grade.test2);
    const assignment = Number(grade.assignment);

    const hasAllMarks =
      grade.test1 !== null &&
      grade.test1 !== undefined &&
      grade.test1 !== "" &&
      grade.test2 !== null &&
      grade.test2 !== undefined &&
      grade.test2 !== "" &&
      grade.assignment !== null &&
      grade.assignment !== undefined &&
      grade.assignment !== "" &&
      [test1, test2, assignment].every(Number.isFinite);

    const average = hasAllMarks
      ? (test1 + test2 + assignment) / 3
      : null;

    const letterGrade = average === null
      ? "Pending"
      : getMatrixLetterGrade(average);

    const row = document.createElement("tr");

    const values = [
      student.studentId,
      student.firstName + " " + student.lastName,
      student.className,
      subjectName,
      grade.gradingTerm || "Not Specified",
      grade.test1 ?? "Pending",
      grade.test2 ?? "Pending",
      grade.assignment ?? "Pending",
      average === null ? "Pending" : average.toFixed(1) + "%",
      letterGrade
    ];

    values.forEach(function(value) {
      const cell = document.createElement("td");
      cell.textContent = value;
      row.appendChild(cell);
    });

    matrixTableBody.appendChild(row);
    recordCount++;
  });

  // Show message when no grades match
  if (recordCount === 0) {
    matrixMessage.textContent = "No academic records available.";
    matrixMessage.hidden = false;
  } else {
    matrixMessage.hidden = true;
  }
}

// Refresh table when filters change
matrixYear.addEventListener("change", displayAcademicMatrix);
matrixTerm.addEventListener("change", displayAcademicMatrix);
matrixClass.addEventListener("change", displayAcademicMatrix);
matrixSubject.addEventListener("change", displayAcademicMatrix);

// Initialize Academic Matrix
loadMatrixSubjects();
displayAcademicMatrix();

