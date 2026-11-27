Mount Alvernia High School Portal
CIT2011 - Web Programming | Group Assignment: School Portal Web Application
University of Technology, Jamaica - School of Computing and IT (SCIT)

Tutor: Ms Sirisha Badhika

Submission date: November 27, 2026

School: Mount Alvernia High School, 2 Queen's Drive, Montego Bay, St. James, Jamaica

Project Overview

This group project is a browser-based school portal built with HTML5, CSS3, and vanilla JavaScript. It includes public school information pages and separate role-based views for administrators, teachers, and read-only viewers. The project uses browser localStorage for demonstration records and sessionStorage for the active login session. It does not use a backend server or real database.

Main Features
- Public pages: Home, About Us, Contact Us, and Portal Login.
- Administrator: Student registry, student record management, and an Academic Matrix for viewing grade results by class and term.
- Teacher: Assigned subject/class selection, grade entry, and student report cards.
- Financial Ledger: Tuition amounts, recorded payments, outstanding balances, and payment statuses.
- Viewer: Read-only access to student information and reporting features.
- Responsive layout: Shared stylesheet for navigation, forms, tables, and screen-size adjustments.
Current implementation note: The Academic Matrix displays stored results. Administrator-side entry/editing of grades should be confirmed or completed before presenting it as a finished feature. Other module functionality should also be checked through the final integration test.

Project Structure
CIT2011-school-portal/
├── index.html
├── about.html
├── contact.html
├── login.html
├── README.md
├── css/
│   └── styles.css
├── images/
│   └── school-logo.jpg
├── js/
│   ├── admin.js
│   ├── auth.js
│   ├── contact.js
│   ├── finance.js
│   ├── search.js
│   ├── storage.js
│   └── teacher.js
├── pages/
│   ├── admin-dashboard.html
│   ├── ledger.html
│   ├── teacher-dashboard.html
│   └── viewer.html
└── docs/
    └── [supporting submission PDF, when completed]

How to Run:
1. Download or extract the project folder and open it in Visual Studio Code.
2. If available, use the Live Server extension to open index.html in a browser.
3. Use the navigation links to visit About Us, Contact Us, or Portal Login.
4. Log in with a demonstration account below to test the role-based modules.
5. Use the same browser origin when moving between pages so browser storage and login state are consistent.
There is no build process, package installation, or backend setup.

Demonstration Accounts
Role	Username	Password
Administrator	admin1	Admin@123
Teacher	teacher1	Teacher@123
Teacher	teacher2	Teacher@123
Teacher	teacher3	Teacher@123
Viewer	viewer1	Viewer@123


Note: These are fictional demonstration accounts. Credentials and client-side role checks are not secure for a real school system.

Shared Data and Navigation
- js/storage.js defines shared storage keys, sample students, teachers, subjects, assignments, and storage helpers.
- js/auth.js handles demonstration login, the active session, role checks, and logout.
- Page-specific JavaScript files load after storage.js and auth.js where required.
- An administrator can access the Financial Ledger from the Admin Dashboard navigation; the ledger page is located at pages/ledger.html.
- Data entered in one module is intended to be available to other modules through the same browser's localStorage.

Data persistence: Browser data generally survives refreshes in the same browser/origin, but may be lost if browser storage is cleared. Data does not automatically synchronize across different devices or browsers.

Group Members and Responsibilities

Lab session for all members: Friday, 7:00–9:00 PM
Member	Name	Student ID	Primary Responsibility
1	Landa Shereves	1808195	UI/UX, shared layout and CSS, Home, About Us, Contact Us
2	Neve Griffiths	2202933	Authentication, sessions, and shared browser storage
3	Tavia Gabbidon	2502690	Admin Dashboard, Student Registry, Academic Matrix
4	Micah Hall	2101829	Teacher Dashboard, grade entry, report cards
5	Khalil Cobran	2305017	Financial Ledger, student search, read-only viewer


Suggested Final Checks
- Confirm all public navigation links work.
- Test Administrator, Teacher, and Viewer accounts, logout, and access restrictions.
- Add/edit/delete a student and check whether connected modules reflect the change.
- Test teacher subject/class filtering, grade saving, report-card calculations, and printing.
- Verify the Academic Matrix reflects stored grades and whether admin grade editing is available.
- Test financial payment entries, balances, status filters, and viewer read-only behaviour.
- Check responsive layout and the browser Console for JavaScript errors.
- Confirm the final supporting PDF, repository URL, live-hosting URL, and ZIP contents.
Project Links
- GitHub repository: Add the verified repository URL here.
- Live website: Add the verified free-hosting URL here.

Academic Use
This is a CIT2011 academic demonstration project. It is not an official Mount Alvernia High School website or a production student information system. Sample school-system records and logins are used for demonstration only.