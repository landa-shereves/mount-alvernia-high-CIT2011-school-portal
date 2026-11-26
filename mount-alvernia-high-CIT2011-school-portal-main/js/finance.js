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
const STORAGE = "ledgerData";

if (!localStorage.getItem(STORAGE)) {
    const data = {
        students: [
            { studentId: "ST001", studentName: "Amanda Brown", className: "9A", cohort: "Term 2", tuition: 30000 },
            { studentId: "ST002", studentName: "Danielle Williams", className: "9A", cohort: "Term 2", tuition: 30000 },
            { studentId: "ST003", studentName: "Brianna Campbell", className: "9A", cohort: "Term 1", tuition: 30000 },
            { studentId: "ST004", studentName: "Jada Smith", className: "9B", cohort: "Term 1", tuition: 30000 },
            { studentId: "ST005", studentName: "Kayla Thompson", className: "9B", cohort: "Term 2", tuition: 30000 },
            { studentId: "ST006", studentName: "Mariah Reid", className: "9B", cohort: "Term 1", tuition: 30000 },
            { studentId: "ST007", studentName: "Tia Morgan", className: "9A", cohort: "Term 2", tuition: 30000 },
            { studentId: "ST008", studentName: "Andrea Lewis", className: "9B", cohort: "Term 2", tuition: 30000 }
        ],

        transactions: [
            { transactionId: "TR001", studentId: "ST001", amount: 30000, status: "Confirmed" },
            { transactionId: "TR002", studentId: "ST002", amount: 15000, status: "Confirmed" },
            { transactionId: "TR003", studentId: "ST003", amount: 15000, status: "Pending" },
            { transactionId: "TR004", studentId: "ST004", amount: 30000, status: "Confirmed" },
            { transactionId: "TR005", studentId: "ST005", amount: 20000, status: "Confirmed" },
            { transactionId: "TR006", studentId: "ST005", amount: 10000, status: "Pending" },
            { transactionId: "TR007", studentId: "ST007", amount: 10000, status: "Confirmed" },
            { transactionId: "TR008", studentId: "ST008", amount: 30000, status: "Confirmed" }
        ]
    };

    localStorage.setItem(STORAGE, JSON.stringify(data));
}

function getData() {
    return JSON.parse(localStorage.getItem(STORAGE));
}

function saveData(data) {
    localStorage.setItem(STORAGE, JSON.stringify(data));
}

function account(student) {
    const data = getData();

    const paid = data.transactions
        .filter(t =>
            t.studentId === student.studentId &&
            t.status === "Confirmed"
        )
        .reduce((sum, t) => sum + t.amount, 0);

    const hasPending = data.transactions.some(
        t =>
            t.studentId === student.studentId &&
            t.status === "Pending"
    );

    const balance = student.tuition - paid;

    let status = "Outstanding";

    if (balance === 0) {
        status = "Paid";
    } else if (hasPending) {
        status = "Pending";
    }

    return { paid, balance, status };
}

function addPayment() {
    const studentId = document.getElementById("studentId").value;

    const amount = Number(
        document.getElementById("amount").value
    );

    const status =
        document.getElementById("paymentStatus").value;

    if (amount <= 0) {
        alert("Enter a valid amount");
        return;
    }

    const data = getData();

    data.transactions.push({
        transactionId: "TR" + Date.now(),
        studentId: studentId,
        amount: amount,
        status: status
    });

    saveData(data);

    document.getElementById("amount").value = "";

    displayStudents();
}
    function printReport() {
      window.print();
}