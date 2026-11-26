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
 */
function displayStudents() {

    const data = getData();

    const search = document.getElementById("search")
        .value
        .toLowerCase();

    const classFilter =
        document.getElementById("classFilter").value;

    const cohortFilter =
        document.getElementById("cohortFilter").value;

    const statusFilter =
        document.getElementById("statusFilter").value;

    const tbody =
        document.getElementById("students");

    tbody.innerHTML = "";

    data.students.forEach(student => {

        const a = account(student);

        if (
            search &&
            !student.studentName.toLowerCase().includes(search) &&
            !student.studentId.toLowerCase().includes(search)
        ) {
            return;
        }

        if (
            classFilter &&
            student.className !== classFilter
        ) {
            return;
        }

        if (
            cohortFilter &&
            student.cohort !== cohortFilter
        ) {
            return;
        }

        if (
            statusFilter &&
            a.status !== statusFilter
        ) {
            return;
        }

        tbody.innerHTML += `
        <tr>
            <td>${student.studentId}</td>
            <td>${student.studentName}</td>
            <td>${student.className}</td>
            <td>${student.cohort}</td>
            <td>${student.tuition}</td>
            <td>${a.paid}</td>
            <td>${a.balance}</td>
            <td>${a.status}</td>
        </tr>`;
    });

    if (tbody.innerHTML === "") {
        tbody.innerHTML = `
        <tr>
            <td colspan="8">
                No students found
            </td>
        </tr>`;
    }
}

function loadStudents() {

    const select =
        document.getElementById("studentId");

    select.innerHTML = "";

    getData().students.forEach(student => {

        select.innerHTML += `
        <option value="${student.studentId}">
            ${student.studentName}
        </option>`;
    });
}

loadStudents();
displayStudents();