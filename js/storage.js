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
 * Tutor: Ms Sirisha Badhika
 * Submission Date: November 27, 2026
 *
 * GROUP MEMBERS:
 * Member 1: Landa Shereves  | 1808195 | Friday, 7–9 PM
 * Member 2: Neve Griffiths  | 2202933 | Friday, 7–9 PM
 * Member 3: Tavia Gabbidon  | 2502690 | Friday, 7–9 PM
 * Member 4: Micah Hall      | 2101829 | Friday, 7–9 PM
 * Member 5: Khalil Cobran   | 2305017 | Friday, 7–9 PM
 *
 * File: storage.js
 * Owner: Member 2 – Authentication & State Database Manager
 * Purpose: Define shared storage keys, initialize sample
 *          records and provide reusable localStorage functions.
 *
 * Technologies: HTML5, CSS3, JavaScript
 */


// ---------- localStorage keys (records) ----------
var USERS_KEY = "users";
var STUDENTS_KEY = "students";
var TEACHERS_KEY = "teachers";
var SUBJECTS_KEY = "subjects";
var ASSIGNMENTS_KEY = "assignments";
var GRADES_KEY = "grades";
var TRANSACTIONS_KEY = "transactions";

// ---------- sessionStorage key (active login) ----------
var SESSION_KEY = "session";

// ---------- Sample data (arrays of objects) ----------
var starterUsers = [
  {
    username: "admin1",
    password: "Admin@123",
    role: "admin",
    fullName: "School Administrator",
    teacherId: null
  },
  {
    username: "teacher1",
    password: "Teacher@123",
    role: "teacher",
    fullName: "Mrs. Alicia Grant",
    teacherId: "T001"
  },
  {
    username: "teacher2",
    password: "Teacher@123",
    role: "teacher",
    fullName: "Mr. David Clarke",
    teacherId: "T002"
  },
  {
    username: "teacher3",
    password: "Teacher@123",
    role: "teacher",
    fullName: "Ms. Nicole Bennett",
    teacherId: "T003"
  },
  {
    username: "viewer1",
    password: "Viewer@123",
    role: "viewer",
    fullName: "Guest Viewer",
    teacherId: null
  }
];

var starterTeachers = [
  { teacherId: "T001", firstName: "Alicia", lastName: "Grant" },
  { teacherId: "T002", firstName: "David", lastName: "Clarke" },
  { teacherId: "T003", firstName: "Nicole", lastName: "Bennett" }
];

var starterSubjects = [
  { subjectId: "SUB001", subjectName: "Mathematics" },
  { subjectId: "SUB002", subjectName: "English Language" },
  { subjectId: "SUB003", subjectName: "Information Technology" },
  { subjectId: "SUB004", subjectName: "Integrated Science" }
];

// One object per teacher + subject + class
var starterAssignments = [
  {
    assignmentId: "A001",
    teacherId: "T001",
    subjectId: "SUB001",
    className: "9A"
  },
  {
    assignmentId: "A002",
    teacherId: "T001",
    subjectId: "SUB001",
    className: "9B"
  },
  {
    assignmentId: "A003",
    teacherId: "T001",
    subjectId: "SUB004",
    className: "9A"
  },
  {
    assignmentId: "A004",
    teacherId: "T002",
    subjectId: "SUB002",
    className: "9A"
  },
  {
    assignmentId: "A005",
    teacherId: "T002",
    subjectId: "SUB002",
    className: "9B"
  },
  {
    assignmentId: "A006",
    teacherId: "T003",
    subjectId: "SUB003",
    className: "9A"
  },
  {
    assignmentId: "A007",
    teacherId: "T003",
    subjectId: "SUB003",
    className: "9B"
  },
  {
    assignmentId: "A008",
    teacherId: "T003",
    subjectId: "SUB004",
    className: "9B"
  }
];

// Sample students for the 2026/2027 academic year
var starterStudents = [
  {
    studentId: "ST001",
    firstName: "Amanda",
    lastName: "Brown",
    className: "9A",
    enrollmentTerm: "Term 2",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST002",
    firstName: "Danielle",
    lastName: "Williams",
    className: "9A",
    enrollmentTerm: "Term 2",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST003",
    firstName: "Brianna",
    lastName: "Campbell",
    className: "9A",
    enrollmentTerm: "Term 1",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST004",
    firstName: "Jada",
    lastName: "Smith",
    className: "9B",
    enrollmentTerm: "Term 1",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST005",
    firstName: "Kayla",
    lastName: "Thompson",
    className: "9B",
    enrollmentTerm: "Term 2",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST006",
    firstName: "Mariah",
    lastName: "Reid",
    className: "9B",
    enrollmentTerm: "Term 1",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST007",
    firstName: "Tia",
    lastName: "Morgan",
    className: "9A",
    enrollmentTerm: "Term 2",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  },
  {
    studentId: "ST008",
    firstName: "Andrea",
    lastName: "Lewis",
    className: "9B",
    enrollmentTerm: "Term 2",
    academicYear: "2026/2027",
    tuition: 30000,
    status: "Active"
  }
];

// Members 4 and 5 use these shared structures
var starterGrades = [];
var starterTransactions = [];

// ---------- Helper functions ----------

// Reads an array from localStorage (empty array if nothing stored)
function getData(key) {
  var storedText = localStorage.getItem(key);

  // Nothing stored yet under this key
  if (storedText === null) {
    return [];
  }

  // localStorage holds text, so convert it back to an array
  try {
    var records = JSON.parse(storedText);

    // Ensure the stored data is an array
    if (Array.isArray(records)) {
      return records;
    }

    return [];
  } catch (error) {
    // Stored text was damaged, so return an empty array
    return [];
  }
}

// Saves an array to localStorage (arrays must be converted to text first)
function saveData(key, dataArray) {
  if (!Array.isArray(dataArray)) {
    return false;
  }

  localStorage.setItem(key, JSON.stringify(dataArray));
  return true;
}

// Returns the next unique ID such as "ST009" or "T004"
// key: storage key, prefix: "ST", idField: "studentId", digits: 3
function getNextId(key, prefix, idField, digits) {
  var records = getData(key);
  var highest = 0;

  for (var i = 0; i < records.length; i++) {
    var recordId = records[i][idField];

    // Ignore records without a valid ID
    if (typeof recordId !== "string") {
      continue;
    }

    // Only check IDs with the expected prefix
    if (recordId.indexOf(prefix) !== 0) {
      continue;
    }

    // Remove the prefix and convert the remaining digits
    var numberText = recordId.substring(prefix.length);

    if (!/^\d+$/.test(numberText)) {
      continue;
    }

    var numberPart = parseInt(numberText, 10);

    if (numberPart > highest) {
      highest = numberPart;
    }
  }

  // Add 1 and pad with zeros
  var nextNumber = String(highest + 1);

  while (nextNumber.length < digits) {
    nextNumber = "0" + nextNumber;
  }

  return prefix + nextNumber;
}

// Stores the starter array ONLY if the key is missing
// Never overwrites existing student, grade or payment changes
function setupData(key, starterArray) {
  if (localStorage.getItem(key) === null) {
    saveData(key, starterArray);
  }
}

// Sets up every key once when the page loads
function initializeData() {
  setupData(USERS_KEY, starterUsers);
  setupData(STUDENTS_KEY, starterStudents);
  setupData(TEACHERS_KEY, starterTeachers);
  setupData(SUBJECTS_KEY, starterSubjects);
  setupData(ASSIGNMENTS_KEY, starterAssignments);
  setupData(GRADES_KEY, starterGrades);
  setupData(TRANSACTIONS_KEY, starterTransactions);
}

// Deletes a student plus their grades and transactions
// Returns true if deleted, false if the admin cancelled
function deleteStudentCascade(studentId) {
  var okToDelete = confirm(
    "Delete " + studentId +
    " and all of their grades and transactions?"
  );

  if (!okToDelete) {
    return false;
  }

  var tablesToClean = [
    STUDENTS_KEY,
    GRADES_KEY,
    TRANSACTIONS_KEY
  ];

  for (var t = 0; t < tablesToClean.length; t++) {
    var records = getData(tablesToClean[t]);
    var keptRecords = [];

    // Keep every record that does NOT belong to this student
    for (var i = 0; i < records.length; i++) {
      if (records[i].studentId !== studentId) {
        keptRecords.push(records[i]);
      }
    }

    saveData(tablesToClean[t], keptRecords);
  }

  return true;
}

// Run when the script loads
initializeData();
