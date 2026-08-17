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
            document.getElementById("name").value;

            let srn =
            document.getElementById("srn").value;

            let email =
            document.getElementById("email").value;

            let phone =
            document.getElementById("phone").value;

            let department =
            document.getElementById("department").value;

            let semester =
            document.getElementById("semester").value;

            let password =
            document.getElementById("password").value;

            let confirmPassword =
            document.getElementById("confirmPassword").value;

            let message =
            document.getElementById("message");

            if(password.length < 8){

                message.innerHTML =
                "Password must contain at least 8 characters";

                message.style.color =
                "red";

            }

            else if(
                password !== confirmPassword
            ){

                message.innerHTML =
                "Passwords Do Not Match";

                message.style.color =
                "red";

            }

            else{

                let student = {

                    name:name,
                    srn:srn,
                    email:email,
                    phone:phone,
                    department:department,
                    semester:semester

                };

                localStorage.setItem(
                    "student",
                    JSON.stringify(student)
                );

                message.innerHTML =
                "Registration Successful";

                message.style.color =
                "green";

            }

        }

    );

}