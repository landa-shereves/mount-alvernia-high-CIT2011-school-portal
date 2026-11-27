
/*
  CIT2011 Web Programming – Group Project
  Mount Alvernia High School, 2 Queen's Drive, Montego Bay, St. James
  Group Members:
    Landa Shereves – 1808195 – Friday 7–9pm
    Talia [Surname] – [ID] – [Lab day/time]
    Myia [Surname] – [ID] – [Lab day/time]
    Micah [Surname] – [ID] – [Lab day/time]
    Cobran [Surname] – [ID] – [Lab day/time]
*/

/*
  Owner: Member 5 (Cobran) – Financial Ledger and Viewer
  Purpose: Calculate tuition balances, record student payments,
           determine payment status and print financial reports.
  Requires: storage.js and auth.js must load before finance.js.
*/

// ---------- Sample financial transactions ----------

// These are demonstration payments for the original eight students.
// Student records themselves are managed by the shared storage file.
const starterLedgerTransactions = [
  {
    transactionId: "TR001",
    studentId: "ST001",
    amount: 30000,
    status: "Confirmed"
  },
  {
    transactionId: "TR002",
    studentId: "ST002",
    amount: 15000,
    status: "Confirmed"
  },
  {
    transactionId: "TR003",
    studentId: "ST003",
    amount: 15000,
    status: "Pending"
  },
  {
    transactionId: "TR004",
    studentId: "ST004",
    amount: 30000,
    status: "Confirmed"
  },
  {
    transactionId: "TR005",
    studentId: "ST005",
    amount: 20000,
    status: "Confirmed"
  },
  {
    transactionId: "TR006",
    studentId: "ST005",
    amount: 10000,
    status: "Pending"
  },
  {
    transactionId: "TR007",
    studentId: "ST007",
    amount: 10000,
    status: "Confirmed"
  },
  {
    transactionId: "TR008",
    studentId: "ST008",
    amount: 30000,
    status: "Confirmed"
  }
];

// ---------- Initialize demonstration transactions ----------

function initializeLedgerTransactions() {
  const seedKey = "ledgerTransactionsInitialized";

  // Do not restore starter payments after they have been initialized.
  if (localStorage.getItem(seedKey) === "true") {
    return;
  }

  const existingTransactions = getData(TRANSACTIONS_KEY);

  // Only insert examples if there are no existing transactions.
  if (existingTransactions.length === 0) {
    saveData(TRANSACTIONS_KEY, starterLedgerTransactions);
  }

  localStorage.setItem(seedKey, "true");
}

// ---------- Student financial account ----------

// Calculates confirmed payments, remaining balance and payment status.
function account(student) {
  const transactions = getData(TRANSACTIONS_KEY);

  // Only confirmed payments reduce the student's balance.
  const paid = transactions
    .filter(function(transaction) {
      return transaction.studentId === student.studentId &&
        transaction.status === "Confirmed";
    })
    .reduce(function(sum, transaction) {
      return sum + Number(transaction.amount);
    }, 0);

  // Check whether any payment is awaiting confirmation.
  const hasPending = transactions.some(function(transaction) {
    return transaction.studentId === student.studentId &&
      transaction.status === "Pending";
  });

  const tuition = Number(student.tuition);
  const balance = Math.max(0, tuition - paid);

  let status = "Outstanding";

  if (balance === 0) {
    status = "Paid";
  } else if (hasPending) {
    status = "Pending";
  }

  return {
    paid: paid,
    balance: balance,
    status: status
  };
}

// ---------- Populate student dropdown ----------

// Uses current student records from the shared storage file.
function loadPaymentStudents() {
  const select = document.getElementById("studentId");

  if (!select) {
    return;
  }

  select.innerHTML = "";

  const placeholder = document.createElement("option");
  placeholder.value = "";
  placeholder.textContent = "Select a student";
  select.appendChild(placeholder);

  const students = getData(STUDENTS_KEY);

  students
    .filter(function(student) {
      return String(student.status).toLowerCase() === "active";
    })
    .sort(function(a, b) {
      return a.lastName.localeCompare(b.lastName);
    })
    .forEach(function(student) {
      const option = document.createElement("option");

      option.value = student.studentId;
      option.textContent =
        student.studentId + " - " +
        student.firstName + " " + student.lastName;

      select.appendChild(option);
    });
}

// ---------- Payment feedback ----------

function showPaymentMessage(message, type) {
  const messageElement = document.getElementById("payment-message");

  if (messageElement) {
    messageElement.textContent = message;
    messageElement.className = type || "";
  } else {
    alert(message);
  }
}

// ---------- Record student payment ----------

function addPayment() {
  const session = getSession();

  // Only the administrator may add financial transactions.
  if (!session || session.role !== "admin") {
    showPaymentMessage(
      "Administrator access is required to record payments.",
      "error"
    );
    return;
  }

  const studentId = document.getElementById("studentId").value;

  const amountInput = document.getElementById("amount");
  const amountText = amountInput.value.trim();
  const amount = Number(amountText);

  const status = document.getElementById("paymentStatus").value;

  // Verify that a student has been selected.
  if (studentId === "") {
    showPaymentMessage("Please select a student.", "error");
    return;
  }

  // Find the student using the shared student records.
  const student = getData(STUDENTS_KEY).find(function(item) {
    return item.studentId === studentId;
  });

  if (!student) {
    showPaymentMessage("Student record not found.", "error");
    return;
  }

  if (String(student.status).toLowerCase() !== "active") {
    showPaymentMessage(
      "Payments cannot be entered for an inactive student.",
      "error"
    );
    return;
  }

  // Validate the payment amount.
  if (
    amountText === "" ||
    !Number.isFinite(amount) ||
    amount <= 0 ||
    !/^\d+(\.\d{1,2})?$/.test(amountText)
  ) {
    showPaymentMessage(
      "Enter a valid payment amount greater than zero.",
      "error"
    );
    return;
  }

  // Only supported transaction statuses may be saved.
  if (status !== "Confirmed" && status !== "Pending") {
    showPaymentMessage("Invalid payment status.", "error");
    return;
  }

  // Verify the payment against the remaining tuition balance.
  const financialAccount = account(student);

  if (financialAccount.balance <= 0) {
    showPaymentMessage(
      "This student's tuition has already been paid.",
      "error"
    );
    return;
  }

  if (amount > financialAccount.balance) {
    showPaymentMessage(
      "Payment exceeds the outstanding tuition balance.",
      "error"
    );
    return;
  }

  // Retrieve shared transactions and generate a unique ID.
  const transactions = getData(TRANSACTIONS_KEY);

  const newTransaction = {
    transactionId: getNextId(
      TRANSACTIONS_KEY,
      "TR",
      "transactionId",
      3
    ),
    studentId: studentId,
    amount: amount,
    status: status
  };

  // Save the transaction using Talia's shared storage function.
  transactions.push(newTransaction);
  saveData(TRANSACTIONS_KEY, transactions);

  // Clear the amount field after saving.
  amountInput.value = "";

  showPaymentMessage(
    "Payment recorded successfully.",
    "success"
  );

  // Refresh the ledger table if the search module is available.
  if (typeof displayStudents === "function") {
    displayStudents();
  }
}

// ---------- Print financial report ----------

function printReport() {
  window.print();
}

// ---------- Start-up ----------

document.addEventListener("DOMContentLoaded", function() {
  initializeLedgerTransactions();

  // These controls exist on the ledger page.
  const ledgerTable = document.getElementById("students");
  const paymentSection = document.getElementById("payment-entry");

  if (ledgerTable) {
    // Only administrators can access the editable ledger.
    if (!requireRole(["admin"])) {
      return;
    }

    loadPaymentStudents();
  }

  // Hide payment controls from any non-administrator.
  const session = getSession();

  if (
    paymentSection &&
    (!session || session.role !== "admin")
  ) {
    paymentSection.hidden = true;
  }
});
