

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
 * Tutor: Miss Sirisha Badhika
 * Submission Date: November 27, 2026
 *
 * GROUP MEMBERS:
 * Member 1: Landa Shereves  | 1808195 | Friday, 7–9 PM
 * Member 2: Neve Griffiths  | 2202933 | Friday, 7–9 PM
 * Member 3: Tavia Gabbidon  | 2502690 | Friday, 7–9 PM
 * Member 4: Micah Hall      | 2101829 | Friday, 7–9 PM
 * Member 5: Khalil Cobran   | 2305017 | Friday, 7–9 PM
 *
 * File: search.js
 * Owner: Member 5 – Financial and Reporting Engineer
 * Purpose: Search and filter student tuition records by
 *          name, ID, class, enrollment term and payment status.
 *
 * Technologies: HTML5, CSS3, JavaScript
 */


// ---------- Display and filter student financial records ----------

function displayStudents() {
  const students = getData(STUDENTS_KEY);

  const searchInput = document.getElementById("search");
  const classSelect = document.getElementById("classFilter");
  const cohortSelect = document.getElementById("cohortFilter");
  const statusSelect = document.getElementById("statusFilter");
  const tbody = document.getElementById("students");

  // This function is only used on the ledger page.
  if (
    !searchInput ||
    !classSelect ||
    !cohortSelect ||
    !statusSelect ||
    !tbody
  ) {
    return;
  }

  const search = searchInput.value.toLowerCase().trim();
  const classFilter = classSelect.value;
  const cohortFilter = cohortSelect.value;
  const statusFilter = statusSelect.value;

  tbody.innerHTML = "";

  let matchingStudents = 0;

  students.forEach(function(student) {
    const studentName =
      student.firstName + " " + student.lastName;

    const financialAccount = account(student);

    // Search by student name or student ID.
    if (
      search &&
      !studentName.toLowerCase().includes(search) &&
      !student.studentId.toLowerCase().includes(search)
    ) {
      return;
    }

    // Filter by class.
    if (
      classFilter &&
      student.className !== classFilter
    ) {
      return;
    }

    // Filter by enrollment term.
    if (
      cohortFilter &&
      student.enrollmentTerm !== cohortFilter
    ) {
      return;
    }

    // Filter by calculated payment status.
    if (
      statusFilter &&
      financialAccount.status !== statusFilter
    ) {
      return;
    }

    matchingStudents++;

    // Create a row using safe text insertion.
    const row = document.createElement("tr");

    const details = [
      student.studentId,
      studentName,
      student.className,
      student.enrollmentTerm,
      "JMD " + Number(student.tuition).toLocaleString(),
      "JMD " + financialAccount.paid.toLocaleString(),
      "JMD " + financialAccount.balance.toLocaleString(),
      financialAccount.status
    ];

    details.forEach(function(detail) {
      const cell = document.createElement("td");
      cell.textContent = detail;
      row.appendChild(cell);
    });

    tbody.appendChild(row);
  });

  // Show a message if no student matches the filters.
  if (matchingStudents === 0) {
    const row = document.createElement("tr");
    const cell = document.createElement("td");

    cell.colSpan = 8;
    cell.textContent = "No students found";

    row.appendChild(cell);
    tbody.appendChild(row);
  }
}

// ---------- Initialize the ledger ----------

document.addEventListener("DOMContentLoaded", function() {
  const ledgerTable = document.getElementById("students");

  if (!ledgerTable) {
    return;
  }

  // Display the current student financial records.
  displayStudents();

  // The finance.js file handles the payment student dropdown.
  if (typeof loadPaymentStudents === "function") {
    loadPaymentStudents();
  }

  // Refresh results when search text changes.
  document.getElementById("search").addEventListener(
    "input",
    displayStudents
  );

  // Refresh results when a filter changes.
  ["classFilter", "cohortFilter", "statusFilter"].forEach(
    function(id) {
      document.getElementById(id).addEventListener(
        "change",
        displayStudents
      );
    }
  );
});
