
// GET HTML ELEMENTS

const splash = document.querySelector("#splash");

const app = document.querySelector("#app");

const noticeList = document.querySelector("#noticeList");

const noticeCount = document.querySelector("#noticeCount");


// SAMPLE NOTICES

const starterNotices = [

    {
        title: "Enrollment Schedule Released",
        date: "2026-11-14",
        category: "Academic",
        message: "The enrollment schedule for the next term is now available. Please check your assigned date and time."
    },

    {
        title: "Library Extended Hours",
        date: "2026-11-13",
        category: "Academic",
        message: "The library will stay open until 10 PM during finals week."
    },

    {
        title: "Computer Laboratory Maintenance",
        date: "2026-11-12",
        category: "General",
        message: "The computer laboratories will be closed on Saturday for system updates."
    }

];


// GET SAVED NOTICES

function getNotices() {

    const saved = localStorage.getItem("notices");

    return saved ? JSON.parse(saved) : starterNotices;

}


// SAVE NOTICES

function saveNotices(notices) {

    localStorage.setItem(
        "notices",
        JSON.stringify(notices)
    );

}


// DISPLAY NOTICES

function renderNotices() {

    const notices = getNotices();

    noticeList.innerHTML = "";

    noticeCount.textContent =
        notices.length + " notices";

    notices.forEach(function(notice) {

        const card = document.createElement("div");

        card.className = "notice-card";


        const title = document.createElement("h3");

        title.textContent = notice.title;


        const meta = document.createElement("div");

        meta.className = "notice-meta";

        meta.textContent =
            notice.date + " | " + notice.category;


        const message = document.createElement("p");

        message.textContent = notice.message;


        card.appendChild(title);

        card.appendChild(meta);

        card.appendChild(message);

        noticeList.appendChild(card);

    });

}


// POST NOTICE

const noticeForm =
    document.querySelector("#noticeForm");

noticeForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const newNotice = {

        title: document.querySelector("#noticeTitle").value,

        category: document.querySelector("#noticeCategory").value,

        date: document.querySelector("#noticeDate").value,

        email: document.querySelector("#noticeEmail").value,

        message: document.querySelector("#noticeMessage").value

    };


    const notices = getNotices();

    notices.push(newNotice);

    saveNotices(notices);

    renderNotices();

    noticeForm.reset();


    document.querySelector("#formMessage").textContent =
        "Notice successfully posted!";

});


// SIDEBAR NAVIGATION

const menuToggle =
    document.querySelector("#menuToggle");

const sidebar =
    document.querySelector("#sidebar");


menuToggle.addEventListener("click", function() {

    sidebar.classList.toggle("collapsed");


    const isCollapsed =
        sidebar.classList.contains("collapsed");

    menuToggle.setAttribute(
        "aria-expanded",
        !isCollapsed
    );

});


// SIDEBAR ACTIVE LINK

const sidebarLinks =
    document.querySelectorAll(".sidebar-link[href]");


sidebarLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        sidebarLinks.forEach(function(item) {

            item.classList.remove("active");

        });

        link.classList.add("active");


        // Close sidebar after clicking on mobile

        if (window.innerWidth <= 760) {

            sidebar.classList.add("collapsed");

            menuToggle.setAttribute(
                "aria-expanded",
                "false"
            );

        }

    });

});


// DARK MODE

const themeToggle =
    document.querySelector("#themeToggle");


const savedTheme =
    localStorage.getItem("theme") || "light";


document.documentElement.dataset.theme = savedTheme;


function updateThemeButton() {

    themeToggle.querySelector(".nav-label").textContent =
        savedTheme === "dark" ? "Light Mode" : "Dark Mode";

}


function changeTheme() {

    const currentTheme =
        document.documentElement.dataset.theme;

    const newTheme =
        currentTheme === "dark" ? "light" : "dark";


    document.documentElement.dataset.theme = newTheme;

    localStorage.setItem("theme", newTheme);


    themeToggle.querySelector(".nav-label").textContent =
        newTheme === "dark" ? "Light Mode" : "Dark Mode";

}


updateThemeButton();

themeToggle.addEventListener("click", changeTheme);


// LOGIN MODAL

const authModal =
    document.querySelector("#authModal");


document.querySelector("#loginOpen")
    .addEventListener("click", function() {

        authModal.classList.remove("hidden");

    });


document.querySelector("#modalClose")
    .addEventListener("click", function() {

        authModal.classList.add("hidden");

    });


// LOGIN AND REGISTER

let authMode = "login";

let currentUser = null;


const authForm =
    document.querySelector("#authForm");

const authSwitch =
    document.querySelector("#authSwitch");


function updateAuthView() {

    document.querySelector("#authTitle").textContent =
        authMode === "login" ? "Login" : "Create Account";


    document.querySelector("#authSubmit").textContent =
        authMode === "login" ? "Login" : "Register";


    document.querySelector("#nameField")
        .classList.toggle("hidden", authMode === "login");


    document.querySelector("#confirmField")
        .classList.toggle("hidden", authMode === "login");


    document.querySelector("#accountName").required =
        authMode === "register";


    document.querySelector("#confirmPassword").required =
        authMode === "register";


    authSwitch.textContent =
        authMode === "login"
            ? "Create an account"
            : "I have an account";

}


authSwitch.addEventListener("click", function() {

    authMode =
        authMode === "login" ? "register" : "login";


    document.querySelector("#authMessage").textContent = "";

    updateAuthView();

});


authForm.addEventListener("submit", function(event) {

    event.preventDefault();


    const name =
        document.querySelector("#accountName").value.trim();

    const email =
        document.querySelector("#accountEmail").value.trim();

    const password =
        document.querySelector("#accountPassword").value;

    const confirm =
        document.querySelector("#confirmPassword").value;


    const accounts =
        JSON.parse(localStorage.getItem("accounts") || "[]");


    if (authMode === "register") {

        if (!name) {

            document.querySelector("#authMessage").textContent =
                "Please enter your name.";

            return;

        }


        if (password.length < 8) {

            document.querySelector("#authMessage").textContent =
                "Password must contain at least 8 characters.";

            return;

        }


        if (password !== confirm) {

            document.querySelector("#authMessage").textContent =
                "Passwords do not match.";

            return;

        }


        if (accounts.some(account => account.email === email)) {

            document.querySelector("#authMessage").textContent =
                "Email already registered.";

            return;

        }


        accounts.push({

            name: name,

            email: email,

            password: password

        });


        localStorage.setItem(
            "accounts",
            JSON.stringify(accounts)
        );


        document.querySelector("#authMessage").textContent =
            "Account successfully created!";


        authMode = "login";

        authForm.reset();

        updateAuthView();

        return;

    }


    const account = accounts.find(function(item) {

        return item.email === email &&
               item.password === password;

    });


    if (!account) {

        document.querySelector("#authMessage").textContent =
            "Incorrect email or password.";

        return;

    }


    currentUser = account;


    document.querySelector("#authTitle").textContent =
        "Welcome, " + account.name;


    document.querySelector("#authForm").classList.add("hidden");

    document.querySelector("#authSwitch").classList.add("hidden");

    document.querySelector("#logoutButton").classList.remove("hidden");

});


// LOGOUT

document.querySelector("#logoutButton")
    .addEventListener("click", function() {

        currentUser = null;

        authForm.reset();


        document.querySelector("#authForm")
            .classList.remove("hidden");


        document.querySelector("#authSwitch")
            .classList.remove("hidden");


        document.querySelector("#logoutButton")
            .classList.add("hidden");


        document.querySelector("#authMessage").textContent = "";


        authModal.classList.add("hidden");


        authMode = "login";

        updateAuthView();

    });


// CLOSE MODAL WHEN CLICKING OUTSIDE

authModal.addEventListener("click", function(event) {

    if (event.target === authModal) {

        authModal.classList.add("hidden");

    }

});


// DISPLAY NOTICES

renderNotices();

updateAuthView();


// SPLASH SCREEN

window.addEventListener("load", function() {

    setTimeout(function() {

        splash.classList.add("hidden");

        app.classList.remove("hidden");

    }, 1500);

});