document.getElementById("openlogin").addEventListener("click", function () {


    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let password = document.getElementById("password").value.trim();

 
    if (name === "" || email === "" || password === "") {
        alert("Please fill all fields first!");
        return;
    } else{
        alert("form submit")
    }

   
    window.location.href = "login.html";
});