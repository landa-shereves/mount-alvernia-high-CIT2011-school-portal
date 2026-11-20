/*
 * File: db.js
 * Project: School Portal (CIT2011 Group Assignment)
 * School: <School Name>, <School Address>
 * Group members (name, ID#, lab day/time):
 *   1. <Name> | <ID#> | <Day/Time>
 *   2. <Name> | <ID#> | <Day/Time>
 *   3. <Name> | <ID#> | <Day/Time>
 *   4. <Name> | <ID#> | <Day/Time>
 *   5. <Name> | <ID#> | <Day/Time>
 * Owner: Student 2 - Authentication & State Database Manager
 * Purpose: Shared data keys, sample data (arrays of objects) and helper
 *          functions. Other members use these keys directly and never
 *          keep separate copies of the data.
 * Load order: link this file BEFORE auth.js and any page script.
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
    { username: "admin1",   password: "Admin@123",   role: "admin",   fullName: "School Administrator", teacherId: null },
    { username: "teacher1", password: "Teacher@123", role: "teacher", fullName: "Mrs. Alicia Grant",    teacherId: "T001" },
    { username: "teacher2", password: "Teacher@123", role: "teacher", fullName: "Mr. David Clarke",     teacherId: "T002" },
    { username: "teacher3", password: "Teacher@123", role: "teacher", fullName: "Ms. Nicole Bennett",   teacherId: "T003" },
    { username: "viewer1",  password: "Viewer@123",  role: "viewer",  fullName: "Guest Viewer",         teacherId: null }
];

var starterTeachers = [
    { teacherId: "T001", firstName: "Alicia", lastName: "Grant" },
    { teacherId: "T002", firstName: "David",  lastName: "Clarke" },
    { teacherId: "T003", firstName: "Nicole", lastName: "Bennett" }
];

var starterSubjects = [
    { subjectId: "SUB001", subjectName: "Mathematics" },
    { subjectId: "SUB002", subjectName: "English Language" },
    { subjectId: "SUB003", subjectName: "Information Technology" },
    { subjectId: "SUB004", subjectName: "Integrated Science" }
];

// One object per teacher + subject + class (confirm field names with Members 3 and 4)
var starterAssignments = [
    { assignmentId: "A001", teacherId: "T001", subjectId: "SUB001", className: "9A" },
    { assignmentId: "A002", teacherId: "T001", subjectId: "SUB001", className: "9B" },
    { assignmentId: "A003", teacherId: "T001", subjectId: "SUB004", className: "9A" },
    { assignmentId: "A004", teacherId: "T002", subjectId: "SUB002", className: "9A" },
    { assignmentId: "A005", teacherId: "T002", subjectId: "SUB002", className: "9B" },
    { assignmentId: "A006", teacherId: "T003", subjectId: "SUB003", className: "9A" },
    { assignmentId: "A007", teacherId: "T003", subjectId: "SUB003", className: "9B" },
    { assignmentId: "A008", teacherId: "T003", subjectId: "SUB004", className: "9B" }
];

// academicYear is a guess: confirm the value with Member 3
var starterStudents = [
    { studentId: "ST001", firstName: "Amanda",   lastName: "Brown",    className: "9A", enrollmentTerm: "Term 2", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST002", firstName: "Danielle", lastName: "Williams", className: "9A", enrollmentTerm: "Term 2", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST003", firstName: "Brianna",  lastName: "Campbell", className: "9A", enrollmentTerm: "Term 1", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST004", firstName: "Jada",     lastName: "Smith",    className: "9B", enrollmentTerm: "Term 1", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST005", firstName: "Kayla",    lastName: "Thompson", className: "9B", enrollmentTerm: "Term 2", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST006", firstName: "Mariah",   lastName: "Reid",     className: "9B", enrollmentTerm: "Term 1", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST007", firstName: "Tia",      lastName: "Morgan",   className: "9A", enrollmentTerm: "Term 2", academicYear: "2026/2027", tuition: 30000, status: "Active" },
    { studentId: "ST008", firstName: "Andrea",   lastName: "Lewis",    className: "9B", enrollmentTerm: "Term 2", academicYear: "2026/2027", tuition: 30000, status: "Active" }
];

// Members 4 and 5 decide the fields for these (start empty)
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
        return JSON.parse(storedText);
    } catch (error) {
        // Stored text was damaged, so start with an empty array
        return [];
    }
}

// Saves an array to localStorage (arrays must be converted to text first)
function saveData(key, dataArray) {
    localStorage.setItem(key, JSON.stringify(dataArray));
}

// Returns the next unique id such as "ST009" or "T004"
// key: storage key, prefix: "ST", idField: "studentId", digits: 3
function getNextId(key, prefix, idField, digits) {
    var records = getData(key);
    var highest = 0;

    for (var i = 0; i < records.length; i++) {
        // Remove the prefix (e.g. "ST") and turn the rest into a number
        var numberPart = parseInt(records[i][idField].substring(prefix.length), 10);
        if (numberPart > highest) {
            highest = numberPart;
        }
    }

    // Add 1, then pad with zeros (e.g. 9 becomes "009")
    var nextNumber = String(highest + 1);
    while (nextNumber.length < digits) {
        nextNumber = "0" + nextNumber;
    }
    return prefix + nextNumber;
}

// Stores the starter array ONLY if the key is empty (never overwrites changes)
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
    var okToDelete = confirm("Delete " + studentId + " and all of their grades and transactions?");
    if (!okToDelete) {
        return false;
    }

    var tablesToClean = [STUDENTS_KEY, GRADES_KEY, TRANSACTIONS_KEY];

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
