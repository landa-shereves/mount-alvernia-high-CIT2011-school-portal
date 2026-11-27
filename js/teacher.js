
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
 * File: teacher.js
 * Owner: Member 4 – Instructor Workflow Specialist
 * Purpose: Manage teacher subject/class filters, grade
 *          entry, validation and printable student report cards.
 *
 * Technologies: HTML5, CSS3, JavaScript
 */

// ---------- Settings ----------
const academicYear = "2026/2027";
const maxScore = 100;

// Remember what the teacher has chosen
let currentSubjectId = "";
let currentClassName = "";

// ---------- Small helpers ----------

// Builds an element with safe text (textContent, never innerHTML)
function createElement(tag, text, className) {
  const element = document.createElement(tag);

  if (text !== undefined && text !== null) {
    element.textContent = text;
  }

  if (className) {
    element.className = className;
  }

  return element;
}

// Fills a <select> from an array of { value, label } objects
function fillSelect(select, options, placeholder) {
  select.innerHTML = "";
  select.appendChild(new Option(placeholder, ""));

  options.forEach(function(option) {
    select.appendChild(new Option(option.label, option.value));
  });
}

// Shows a message under the grade table
function showGradeMessage(text, type) {
  const message = document.getElementById("grade-message");
  message.textContent = text;
  message.className = type || "";
}

// Checks that a teacher is currently logged in
function isTeacherLoggedIn() {
  const session = getSession();

  return session !== null &&
    session.role === "teacher" &&
    session.teacherId !== null &&
    session.teacherId !== undefined;
}

// Hides an old report card when selections change
function hideReportCard() {
  const section = document.getElementById("report-card-section");
  section.hidden = true;
  document.getElementById("report-card-output").innerHTML = "";
}

// ---------- Data lookups ----------

// Only the assignments that belong to the logged-in teacher
function getMyAssignments() {
  if (!isTeacherLoggedIn()) {
    return [];
  }

  const teacherId = getTeacherId();

  return getData(ASSIGNMENTS_KEY).filter(function(assignment) {
    return assignment.teacherId === teacherId;
  });
}

// Turns "SUB001" into "Mathematics"
function getSubjectName(subjectId) {
  const subject = getData(SUBJECTS_KEY).find(function(item) {
    return item.subjectId === subjectId;
  });

  return subject ? subject.subjectName : subjectId;
}

// Subjects this teacher teaches (no duplicates)
function getMySubjects() {
  const seen = [];

  getMyAssignments().forEach(function(assignment) {
    if (seen.indexOf(assignment.subjectId) === -1) {
      seen.push(assignment.subjectId);
    }
  });

  return seen;
}

// Classes this teacher teaches for one subject
function getMyClasses(subjectId) {
  const classes = getMyAssignments()
    .filter(function(assignment) {
      return assignment.subjectId === subjectId;
    })
    .map(function(assignment) {
      return assignment.className;
    });

  return [...new Set(classes)].sort();
}

// True only if this teacher really teaches that subject to that class
function isAssigned(subjectId, className) {
  return getMyClasses(subjectId).indexOf(className) !== -1;
}

// Active students in the chosen class, sorted by last name
function getClassStudents(className) {
  return getData(STUDENTS_KEY)
    .filter(function(student) {
      return student.className === className &&
        String(student.status).toLowerCase() === "active";
    })
    .sort(function(a, b) {
      return a.lastName.localeCompare(b.lastName);
    });
}

// Finds the saved grade for one student, subject and term
function findGrade(studentId, subjectId, term) {
  return getData(GRADES_KEY).find(function(grade) {
    return grade.studentId === studentId &&
      grade.subjectId === subjectId &&
      grade.gradingTerm === term &&
      grade.academicYear === academicYear;
  });
}

// ---------- Grade calculations (calculated, never stored) ----------

// Average = (Test 1 + Test 2 + Assignment) / 3
function calculateAverage(test1, test2, assignment) {
  return (test1 + test2 + assignment) / 3;
}

// Grading scale: A 80+, B 70+, C 60+, D 50+, otherwise F
function getLetterGrade(average) {
  if (average >= 80) return "A";
  if (average >= 70) return "B";
  if (average >= 60) return "C";
  if (average >= 50) return "D";

  return "F";
}

// Short remark for the report card
function getRemark(letter) {
  const remarks = {
    A: "Excellent",
    B: "Very good",
    C: "Good",
    D: "Satisfactory",
    F: "Needs improvement"
  };

  return remarks[letter];
}

// ---------- Cascading filters ----------

// Step 1: list only the subjects this teacher teaches
function loadSubjectOptions() {
  const options = getMySubjects().map(function(subjectId) {
    return {
      value: subjectId,
      label: getSubjectName(subjectId)
    };
  });

  fillSelect(
    document.getElementById("subject-select"),
    options,
    "-- Select a subject --"
  );
}

// Step 2: when a subject is chosen, list only the matching classes
function handleSubjectChange() {
  const classSelect = document.getElementById("class-select");

  currentSubjectId = document.getElementById("subject-select").value;
  currentClassName = "";

  if (currentSubjectId === "") {
    fillSelect(classSelect, [], "-- Select a subject first --");
    classSelect.disabled = true;
  } else {
    const options = getMyClasses(currentSubjectId).map(function(name) {
      return {
        value: name,
        label: "Grade " + name
      };
    });

    fillSelect(classSelect, options, "-- Select a class --");
    classSelect.disabled = false;
  }

  renderGradeTable();
}

// Step 3: when a class is chosen, load its students
function handleClassChange() {
  currentClassName = document.getElementById("class-select").value;
  renderGradeTable();
}

// ---------- Grade table ----------

// Builds one number input with an error span beside it
function createScoreCell(fieldName, value) {
  const cell = document.createElement("td");
  const input = document.createElement("input");

  input.type = "number";
  input.min = 0;
  input.max = maxScore;
  input.step = 1;
  input.className = "grade-input";
  input.dataset.field = fieldName;
  input.setAttribute("aria-label", fieldName);

  if (value !== undefined && value !== null) {
    input.value = value;
  }

  cell.appendChild(input);
  cell.appendChild(createElement("span", "", "field-error"));

  return cell;
}

// Draws the grade-entry table for the chosen subject, class and term
function renderGradeTable() {
  const section = document.getElementById("grade-entry");
  const body = document.getElementById("grade-table-body");
  const term = document.getElementById("term-select").value;

  body.innerHTML = "";
  showGradeMessage("", "");
  hideReportCard();

  // Nothing to show until both filters are chosen
  if (
    currentSubjectId === "" ||
    currentClassName === "" ||
    !isAssigned(currentSubjectId, currentClassName)
  ) {
    section.hidden = true;
    return;
  }

  section.hidden = false;

  document.getElementById("grade-entry-title").textContent =
    getSubjectName(currentSubjectId) +
    " – Grade " + currentClassName +
    " – " + term + " (" + academicYear + ")";

  const students = getClassStudents(currentClassName);

  if (students.length === 0) {
    const row = document.createElement("tr");
    const cell = createElement("td", "No students found");

    cell.colSpan = 8;
    row.appendChild(cell);
    body.appendChild(row);

    return;
  }

  students.forEach(function(student) {
    const saved = findGrade(
      student.studentId,
      currentSubjectId,
      term
    );

    const row = document.createElement("tr");
    row.dataset.studentId = student.studentId;

    row.appendChild(createElement("td", student.studentId));
    row.appendChild(
      createElement("td", student.firstName + " " + student.lastName)
    );

    row.appendChild(
      createScoreCell("test1", saved ? saved.test1 : undefined)
    );

    row.appendChild(
      createScoreCell("test2", saved ? saved.test2 : undefined)
    );

    row.appendChild(
      createScoreCell("assignment", saved ? saved.assignment : undefined)
    );

    row.appendChild(createElement("td", "", "average-cell"));
    row.appendChild(createElement("td", "", "letter-cell"));

    const reportCell = document.createElement("td");

    const reportButton = createElement(
      "button",
      "View",
      "btn small-button"
    );

    reportButton.type = "button";
    reportButton.dataset.studentId = student.studentId;

    reportCell.appendChild(reportButton);
    row.appendChild(reportCell);

    body.appendChild(row);
    updateRowResult(row);
  });
}

// Reads one score input. Returns { blank, valid, value }
function readScore(input) {
  const text = input.value.trim();

  if (text === "") {
    return {
      blank: true,
      valid: false,
      value: null
    };
  }

  // Whole numbers only (no decimals, signs or letters)
  if (!/^[0-9]+$/.test(text)) {
    return {
      blank: false,
      valid: false,
      value: null
    };
  }

  const number = parseInt(text, 10);

  return {
    blank: false,
    valid: number >= 0 && number <= maxScore,
    value: number
  };
}

// Updates the average and letter grade for one row while typing
function updateRowResult(row) {
  const scores = ["test1", "test2", "assignment"].map(function(field) {
    return readScore(
      row.querySelector('[data-field="' + field + '"]')
    );
  });

  const averageCell = row.querySelector(".average-cell");
  const letterCell = row.querySelector(".letter-cell");

  const allValid = scores.every(function(score) {
    return score.valid;
  });

  if (allValid) {
    const average = calculateAverage(
      scores[0].value,
      scores[1].value,
      scores[2].value
    );

    averageCell.textContent = average.toFixed(1);
    letterCell.textContent = getLetterGrade(average);
  } else {
    averageCell.textContent = "–";
    letterCell.textContent = "–";
  }
}

// ---------- Saving grades ----------

// Validates every row, then saves. If any score is wrong, NOTHING is saved.
function handleSaveGrades() {
  if (!isTeacherLoggedIn()) {
    showGradeMessage("Teacher login is required.", "error");
    return;
  }

  const term = document.getElementById("term-select").value;
  const rows = document.querySelectorAll(
    "#grade-table-body tr[data-student-id]"
  );

  const fields = ["test1", "test2", "assignment"];
  const toSave = [];
  let hasErrors = false;

  // Safety check: the teacher must teach this subject and class
  if (!isAssigned(currentSubjectId, currentClassName)) {
    showGradeMessage(
      "You are not assigned to this subject and class.",
      "error"
    );
    return;
  }

  // Clear old error messages
  document.querySelectorAll(".field-error").forEach(function(span) {
    span.textContent = "";
  });

  document.querySelectorAll(".grade-input").forEach(function(input) {
    input.classList.remove("input-invalid");
  });

  const allowedStudents = getClassStudents(currentClassName).map(
    function(student) {
      return student.studentId;
    }
  );

  rows.forEach(function(row) {
    const scores = {};
    let blankCount = 0;
    let rowHasErrors = false;

    // Confirm this student belongs to the selected class
    if (allowedStudents.indexOf(row.dataset.studentId) === -1) {
      hasErrors = true;
      return;
    }

    fields.forEach(function(field) {
      const input = row.querySelector(
        '[data-field="' + field + '"]'
      );

      const result = readScore(input);
      scores[field] = result.value;

      if (result.blank) {
        blankCount++;
      } else if (!result.valid) {
        showFieldError(
          input,
          "Enter a whole number from 0 to " + maxScore + "."
        );

        rowHasErrors = true;
      }
    });

    // A completely empty row means "not entered yet", so skip it
    if (blankCount === fields.length) {
      return;
    }

    // Partly filled row: mark each empty field as required
    if (blankCount > 0) {
      fields.forEach(function(field) {
        const input = row.querySelector(
          '[data-field="' + field + '"]'
        );

        if (readScore(input).blank) {
          showFieldError(input, "Required.");
        }
      });

      rowHasErrors = true;
    }

    if (rowHasErrors) {
      hasErrors = true;
    } else {
      toSave.push({
        studentId: row.dataset.studentId,
        scores: scores
      });
    }
  });

  if (hasErrors) {
    showGradeMessage(
      "Please fix the highlighted scores. Nothing was saved.",
      "error"
    );
    return;
  }

  if (toSave.length === 0) {
    showGradeMessage("No scores were entered.", "error");
    return;
  }

  // All valid: update existing grade records or add new ones
  const grades = getData(GRADES_KEY);

  // Keep track of the highest grade ID while adding records
  let nextGradeNumber = 0;

  grades.forEach(function(grade) {
    const match = /^G(\d+)$/.exec(String(grade.gradeId || ""));

    if (match) {
      nextGradeNumber = Math.max(
        nextGradeNumber,
        Number(match[1])
      );
    }
  });

  toSave.forEach(function(item) {
    const existing = grades.find(function(grade) {
      return grade.studentId === item.studentId &&
        grade.subjectId === currentSubjectId &&
        grade.gradingTerm === term &&
        grade.academicYear === academicYear;
    });

    if (existing) {
      existing.test1 = item.scores.test1;
      existing.test2 = item.scores.test2;
      existing.assignment = item.scores.assignment;
    } else {
      nextGradeNumber++;

      grades.push({
        gradeId: "G" + String(nextGradeNumber).padStart(3, "0"),
        studentId: item.studentId,
        subjectId: currentSubjectId,
        gradingTerm: term,
        academicYear: academicYear,
        test1: item.scores.test1,
        test2: item.scores.test2,
        assignment: item.scores.assignment
      });
    }
  });

  // Save once after all records have been updated
  saveData(GRADES_KEY, grades);

  showGradeMessage(
    "Saved grades for " + toSave.length + " student(s).",
    "success"
  );
}

// Shows an error beside a failing score box
function showFieldError(input, text) {
  input.classList.add("input-invalid");
  input.nextElementSibling.textContent = text;
}

// ---------- Report card ----------

// Builds and shows a report card for one student and the chosen term
function showReportCard(studentId) {
  if (!isTeacherLoggedIn()) {
    return;
  }

  const term = document.getElementById("term-select").value;

  const student = getClassStudents(currentClassName).find(function(item) {
    return item.studentId === studentId;
  });

  // Only show records for an assigned class and subject
  if (
    !student ||
    !isAssigned(currentSubjectId, currentClassName)
  ) {
    showGradeMessage(
      "You are not assigned to view this student's report.",
      "error"
    );
    return;
  }

  const output = document.getElementById("report-card-output");
  output.innerHTML = "";
  output.className = "report-card";

  output.appendChild(
    createElement("h2", "Mount Alvernia High School – Report Card")
  );

  output.appendChild(
    createElement(
      "p",
      "Student: " + student.firstName + " " +
      student.lastName + " (" + student.studentId + ")"
    )
  );

  output.appendChild(
    createElement("p", "Class: Grade " + student.className)
  );

  output.appendChild(
    createElement(
      "p",
      term + " – Academic Year " + academicYear
    )
  );

  // Table header
  const wrapper = createElement("div", "", "table-wrapper");
  const table = createElement("table", "", "data-table");
  const headRow = document.createElement("tr");

  [
    "Subject",
    "Test 1",
    "Test 2",
    "Assignment",
    "Average",
    "Grade",
    "Remarks"
  ].forEach(function(title) {
    headRow.appendChild(createElement("th", title));
  });

  const thead = document.createElement("thead");
  thead.appendChild(headRow);
  table.appendChild(thead);

  // One row per subject
  const tbody = document.createElement("tbody");
  let averageTotal = 0;
  let subjectCount = 0;

  const classSubjectIds = getData(ASSIGNMENTS_KEY)
    .filter(function(item) {
      return item.className === student.className;
    })
    .map(function(item) {
      return item.subjectId;
    });

  getData(SUBJECTS_KEY).forEach(function(subject) {
    // Only include subjects assigned to this student's class
    if (classSubjectIds.indexOf(subject.subjectId) === -1) {
      return;
    }

    const grade = findGrade(
      studentId,
      subject.subjectId,
      term
    );

    const row = document.createElement("tr");
    row.appendChild(createElement("td", subject.subjectName));

    if (grade) {
      const average = calculateAverage(
        grade.test1,
        grade.test2,
        grade.assignment
      );

      const letter = getLetterGrade(average);

      [
        grade.test1,
        grade.test2,
        grade.assignment,
        average.toFixed(1),
        letter,
        getRemark(letter)
      ].forEach(function(value) {
        row.appendChild(createElement("td", value));
      });

      averageTotal += average;
      subjectCount++;
    } else {
      for (let i = 0; i < 5; i++) {
        row.appendChild(createElement("td", "–"));
      }

      row.appendChild(createElement("td", "No grade entered"));
    }

    tbody.appendChild(row);
  });

  table.appendChild(tbody);
  wrapper.appendChild(table);
  output.appendChild(wrapper);

  // Overall result
  if (subjectCount > 0) {
    const overall = averageTotal / subjectCount;

    output.appendChild(
      createElement(
        "p",
        "Overall average: " + overall.toFixed(1) +
        " (Grade " + getLetterGrade(overall) + ")",
        "overall-result"
      )
    );
  } else {
    output.appendChild(
      createElement("p", "No grades have been entered for this term.")
    );
  }

  const section = document.getElementById("report-card-section");
  section.hidden = false;
  section.scrollIntoView({ behavior: "smooth" });
}

// ---------- Start-up ----------

document.addEventListener("DOMContentLoaded", function() {
  // Protected page: only teachers allowed
  if (!requireRole(["teacher"])) {
    return;
  }

  if (!isTeacherLoggedIn()) {
    return;
  }

  showUserName("user-name");
  loadSubjectOptions();

  fillSelect(
    document.getElementById("class-select"),
    [],
    "-- Select a subject first --"
  );

  document.getElementById("subject-select").addEventListener(
    "change",
    handleSubjectChange
  );

  document.getElementById("class-select").addEventListener(
    "change",
    handleClassChange
  );

  document.getElementById("term-select").addEventListener(
    "change",
    renderGradeTable
  );

  document.getElementById("save-grades-btn").addEventListener(
    "click",
    handleSaveGrades
  );

  document.getElementById("print-report-btn").addEventListener(
    "click",
    function() {
      window.print();
    }
  );

  // One listener on the table body handles typing and report card buttons
  const body = document.getElementById("grade-table-body");

  body.addEventListener("input", function(event) {
    if (event.target.classList.contains("grade-input")) {
      updateRowResult(event.target.closest("tr"));
    }
  });

  body.addEventListener("click", function(event) {
    const button = event.target.closest("button[data-student-id]");

    if (button) {
      showReportCard(button.dataset.studentId);
    }
  });
});
