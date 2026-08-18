// REGISTER

let registerForm =
document.getElementById(
    "registerForm"
);

if(registerForm){

    registerForm.addEventListener(

        "submit",

        function(event){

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

            if(password.length < 8){

                message.textContent =
                "Password must be at least 8 characters";

                message.style.color =
                "red";

                return;
            }

            if(password !== confirmPassword){

                message.textContent =
                "Passwords Do Not Match";

                message.style.color =
                "red";

                return;
            }

            let student = {

                name:name,
                srn:srn,
                email:email,
                phone:phone,
                password:password,
                department:department,
                semester:semester

            };

            localStorage.setItem(

                "student",

                JSON.stringify(student)

            );

            message.textContent =
            "Registration Successful";

            message.style.color =
            "green";

            setTimeout(function(){

                window.location.href =
                "login.html";

            },2000);

        }

    );

}



// LOGIN

let loginForm =
document.getElementById(
    "loginForm"
);

if(loginForm){

    loginForm.addEventListener(

        "submit",

        function(event){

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

            if(

                student &&

                email === student.email

                &&

                password === student.password

            ){

                loginMessage.textContent =
                "Login Successful";

                loginMessage.style.color =
                "green";

                window.location.href =
                "dashboard.html";

            }

            else{

                loginMessage.textContent =
                "Invalid Email or Password";

                loginMessage.style.color =
                "red";

            }

        }

    );

}



// PROFILE PAGE

let student =

JSON.parse(

    localStorage.getItem(
        "student"
    )

);

if(student){

    let nameElement =
    document.getElementById(
        "profileName"
    );

    let srnElement =
    document.getElementById(
        "profileSRN"
    );

    let emailElement =
    document.getElementById(
        "profileEmail"
    );

    let departmentElement =
    document.getElementById(
        "profileDepartment"
    );

    let semesterElement =
    document.getElementById(
        "profileSemester"
    );

    if(nameElement){

        nameElement.textContent =
        student.name;

        srnElement.textContent =
        student.srn;

        emailElement.textContent =
        student.email;

        departmentElement.textContent =
        student.department;

        semesterElement.textContent =
        student.semester;

    }

}



// DASHBOARD WELCOME

let welcomeElement =

document.getElementById(
    "welcomeMessage"
);

if(

    welcomeElement

    &&

    student

){

    welcomeElement.textContent =

    "Welcome " +

    student.name;

}