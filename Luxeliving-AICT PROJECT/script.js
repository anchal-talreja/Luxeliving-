
let subscribePopup = document.getElementById("subscribePopup");
let allowBtn = document.getElementById("allowBtn");
let laterBtn = document.getElementById("laterBtn");

if (subscribePopup && allowBtn && laterBtn) {
    setTimeout(() => {
        subscribePopup.style.display = "block";
    }, 2000);

    allowBtn.addEventListener("click", () => {
        alert("Thank you for subscribing!");
        subscribePopup.style.display = "none";
    });

    laterBtn.addEventListener("click", () => {
        subscribePopup.style.display = "none";
    });
}


document.querySelectorAll(".addCart").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Added to cart!");
    });
});


document.querySelectorAll(".buyNow").forEach(btn => {
    btn.addEventListener("click", () => {
        alert("Proceeding to checkout...");
    });
});




let signupForm = document.getElementById("signupForm");
if(signupForm){
    signupForm.addEventListener("submit", function(e){
        e.preventDefault();

        let name = document.getElementById("signupName").value;
        let email = document.getElementById("signupEmail").value;
        let password = document.getElementById("signupPassword").value;
        let confirm = document.getElementById("signupConfirm").value;

        let emailRegex = /^\S+@\S+\.\S+$/;

        if(name === "" || email === "" || password === "" || confirm === ""){
            alert("All fields are required");
            return;
        }

        if(!emailRegex.test(email)){
            alert("Enter valid email");
            return;
        }

        if(password.length < 6){
            alert("Password must be at least 6 characters");
            return;
        }

        if(password !== confirm){
            alert("Passwords do not match");
            return;
        }

        alert("Signup successful!");
        signupForm.reset();
    });
}

