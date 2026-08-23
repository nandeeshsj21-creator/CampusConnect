// =========================
// LOGIN CHECK
// =========================

let isLoggedIn =
sessionStorage.getItem(
    "isLoggedIn"
);

if (
    (
        window.location.pathname.includes("dashboard.html")
        ||
        window.location.pathname.includes("profile.html")
    )
    &&
    isLoggedIn !== "true"
) {

    window.location.href =
    "login.html";

}



// =========================
// REGISTER
// =========================

let registerForm =
document.getElementById(
    "registerForm"
);

if (registerForm) {

    registerForm.addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            let name =
            document.getElementById(
                "name"
            ).value;

            let srn =
            document.getElementById(
                "srn"
            ).value;

            let email =
            document.getElementById(
                "email"
            ).value;

            let phone =
            document.getElementById(
                "phone"
            ).value;

            let password =
            document.getElementById(
                "password"
            ).value;

            let confirmPassword =
            document.getElementById(
                "confirmPassword"
            ).value;

            let department =
            document.getElementById(
                "department"
            ).value;

            let semester =
            document.getElementById(
                "semester"
            ).value;

            let message =
            document.getElementById(
                "message"
            );



            if (password.length < 8) {

                message.textContent =
                "Password must be at least 8 characters";

                message.style.color =
                "red";

                return;
            }



            if (password !== confirmPassword) {

                message.textContent =
                "Passwords Do Not Match";

                message.style.color =
                "red";

                return;
            }



            let student = {

                name: name,
                srn: srn,
                email: email,
                phone: phone,
                password: password,
                department: department,
                semester: semester

            };



            localStorage.setItem(

                "student",

                JSON.stringify(student)

            );



            message.textContent =
            "Registration Successful";

            message.style.color =
            "green";



            setTimeout(function () {

                window.location.href =
                "login.html";

            }, 2000);

        }

    );

}



// =========================
// LOGIN
// =========================

let loginForm =
document.getElementById(
    "loginForm"
);

if (loginForm) {

    loginForm.addEventListener(

        "submit",

        function (event) {

            event.preventDefault();

            let email =
            document.getElementById(
                "loginEmail"
            ).value;

            let password =
            document.getElementById(
                "loginPassword"
            ).value;



            let student =

            JSON.parse(

                localStorage.getItem(
                    "student"
                )

            );



            let loginMessage =

            document.getElementById(
                "loginMessage"
            );



            if (

                student

                &&

                email === student.email

                &&

                password === student.password

            ) {

                loginMessage.textContent =
                "Login Successful";

                loginMessage.style.color =
                "green";



                sessionStorage.setItem(

                    "isLoggedIn",

                    "true"

                );



                setTimeout(function () {

                    window.location.href =
                    "dashboard.html";

                }, 1000);

            }

            else {

                loginMessage.textContent =
                "Invalid Email or Password";

                loginMessage.style.color =
                "red";

            }

        }

    );

}



// =========================
// GET STUDENT DATA
// =========================

let student =

JSON.parse(

    localStorage.getItem(
        "student"
    )

);



// =========================
// DASHBOARD
// =========================

let welcomeElement =

document.getElementById(
    "welcomeMessage"
);

if (

    welcomeElement

    &&

    student

) {

    welcomeElement.textContent =

    `Welcome ${student.name}`;

}



let departmentInfo =

document.getElementById(
    "departmentInfo"
);

if (

    departmentInfo

    &&

    student

) {

    departmentInfo.textContent =

    student.department;

}



let semesterInfo =

document.getElementById(
    "semesterInfo"
);

if (

    semesterInfo

    &&

    student

) {

    semesterInfo.textContent =

    student.semester;

}



// =========================
// PROFILE PAGE
// =========================

let profileName =

document.getElementById(
    "profileName"
);

let profileSRN =

document.getElementById(
    "profileSRN"
);

let profileEmail =

document.getElementById(
    "profileEmail"
);

let profilePhone =

document.getElementById(
    "profilePhone"
);

let profileDepartment =

document.getElementById(
    "profileDepartment"
);

let profileSemester =

document.getElementById(
    "profileSemester"
);

let profileWelcome =

document.getElementById(
    "profileWelcome"
);



if (

    profileName

    &&

    student

) {

    profileName.textContent =
    student.name;

    profileSRN.textContent =
    student.srn;

    profileEmail.textContent =
    student.email;

    profilePhone.textContent =
    student.phone;

    profileDepartment.textContent =
    student.department;

    profileSemester.textContent =
    student.semester;



    if (profileWelcome) {

        profileWelcome.textContent =

        `Welcome ${student.name}`;

    }

}



// =========================
// LOGOUT
// =========================

let logoutBtn =

document.getElementById(
    "logoutBtn"
);

if (logoutBtn) {

    logoutBtn.addEventListener(

        "click",

        function () {

            sessionStorage.removeItem(
                "isLoggedIn"
            );

            window.location.href =
            "login.html";

        }

    );

}