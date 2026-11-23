/*
 * File: auth.js
 * Project: School Portal (CIT2011 Group Assignment)
 * School: <School Name>, <School Address>
 * Group members (name, ID#, lab day/time):
 *   1. <Name> | <ID#> | <Day/Time>
 *   2. <Name> | <ID#> | <Day/Time>
 *   3. <Name> | <ID#> | <Day/Time>
 *   4. <Name> | <ID#> | <Day/Time>
 *   5. <Name> | <ID#> | <Day/Time>
 * Owner: Student 2 - Authentication & State Database Manager
 * Purpose: Simulated login using the users array, with the active login
 *          kept in sessionStorage. Client-side only, so NOT truly secure.
 * Requires: db.js must be loaded BEFORE this file.
 */

var LOGIN_PAGE = "login.html";

// Maps each role to its home page (adjust to your folders)
var roleHomePages = {
    admin: "pages/admin-dashboard.html",
    teacher: "teacher/dashboard.html",
    viewer: "viewer/search.html"
};

// Page folders that sit one level below the site root
var subFolders = ["/admin/", "/teacher/", "/viewer/"];

// Returns the correct path to the login page from the current page
function getLoginPath() {
    var path = window.location.pathname;
    for (var i = 0; i < subFolders.length; i++) {
        if (path.indexOf(subFolders[i]) !== -1) {
            return "../" + LOGIN_PAGE;
        }
    }
    return LOGIN_PAGE;
}

// Checks the form input; returns an error message or "" if OK
function checkLoginInput(username, password) {
    if (username === "" || password === "") {
        return "Please enter both a username and a password.";
    }
    return "";
}

// Looks through the users array; returns the user object or null
function findUser(username, password) {
    var users = getData(USERS_KEY);

    for (var i = 0; i < users.length; i++) {
        if (users[i].username === username && users[i].password === password) {
            return users[i];
        }
    }
    return null;
}

// Saves { username, fullName, role, teacherId } to sessionStorage (no password)
function saveSession(user) {
    var session = {
        username: user.username,
        fullName: user.fullName,
        role: user.role,
        teacherId: user.teacherId
    };
    sessionStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

// Returns the session object, or null if nobody is logged in
function getSession() {
    var storedText = sessionStorage.getItem(SESSION_KEY);

    if (storedText === null) {
        return null;
    }

    try {
        return JSON.parse(storedText);
    } catch (error) {
        return null;
    }
}

// Sends the user to the page for their role
function goToRolePage(role) {
    var page = roleHomePages[role];

    if (page === undefined) {
        showError("No page is set up for the role: " + role);
        return;
    }
    window.location.href = page;
}

// Runs when the login form is submitted
function handleLogin(event) {
    // Stop the form from reloading the page
    event.preventDefault();

    var username = document.getElementById("username").value.trim();
    var password = document.getElementById("password").value.trim();

    var message = checkLoginInput(username, password);
    if (message !== "") {
        showError(message);
        return;
    }

    var user = findUser(username, password);
    if (user === null) {
        showError("Incorrect username or password.");
        return;
    }

    saveSession(user);
    goToRolePage(user.role);
}

// Shows an error message on the login page (not alert)
function showError(message) {
    var errorBox = document.getElementById("loginError");

    if (errorBox !== null) {
        errorBox.textContent = message;
    }
}

// Put at the top of every protected page; allowedRoles example: ["admin"]
function requireRole(allowedRoles) {
    var session = getSession();

    // Not logged in, or role is not in the allowed list
    if (session === null || allowedRoles.indexOf(session.role) === -1) {
        window.location.href = getLoginPath();
    }
}

// Returns true if the logged-in user may edit (false for viewer)
function canEdit() {
    var session = getSession();
    return session !== null && (session.role === "admin" || session.role === "teacher");
}

// Returns the teacherId of the logged-in teacher (null for others)
function getTeacherId() {
    var session = getSession();

    if (session === null) {
        return null;
    }
    return session.teacherId;
}

// Shows the logged-in user's name in an element on the page
function showUserName(elementId) {
    var session = getSession();
    var element = document.getElementById(elementId);

    if (session !== null && element !== null) {
        element.textContent = session.fullName;
    }
}

// Removes the session and returns to the login page
function logout() {
    sessionStorage.removeItem(SESSION_KEY);
    window.location.href = getLoginPath();
}

// When the page loads, connect the login form and logout button (if present)
document.addEventListener("DOMContentLoaded", function () {
    var loginForm = document.getElementById("loginForm");
    var logoutButton = document.getElementById("logoutBtn");

    if (loginForm !== null) {
        loginForm.addEventListener("submit", handleLogin);
    }
    if (logoutButton !== null) {
        logoutButton.addEventListener("click", logout);
    }
});