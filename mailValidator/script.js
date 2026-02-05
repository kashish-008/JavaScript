let email = document.querySelector("#email");
let password = document.querySelector("#password");
let form = document.querySelector("form");

form.addEventListener("submit", function (dets) {
  dets.preventDefault();
  document.querySelector("#emailError").textContent = "";
  document.querySelector("#passwordError").textContent = "";

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const passwordRegex =
    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

  let emailans = emailRegex.test(email.value);
  let passwordans = passwordRegex.test(password.value);
  let isValid = true;

  if (!emailans) {
    document.querySelector("#emailError").textContent = "Email is incorrect";
    document.querySelector("#emailError").style.display = "initial";
    isValid = false;
  }

  if (!passwordans) {
    document.querySelector("#passwordError").textContent =
      "Password is incorrect";
    document.querySelector("#passwordError").style.display = "initial";
    isValid = false;
  }

      if(isValid){
          document.querySelector("#successMsg").textContent =
          "Everything is correct";
          document.querySelector("#successMsg").style.color = "green";
      }
      else{
          document.querySelector("#successMsg").textContent = "Something is incorrect";
          document.querySelector("#successMsg").style.color = "red";
      }
  });










// let email = document.querySelector("#email");
// let password = document.querySelector("#password");
// let form = document.querySelector("form");

// form.addEventListener("submit",function(dets){
//     dets.preventDefault();
//     document.querySelector("#emailError").textContent = "";
//     document.querySelector("#passwordError").textContent = "";

//     const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
//     const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

//     let emailans = emailRegex.test(email.value);
//     let passwordans = passwordRegex.test(password.value);
//     let isValid = true;

//     if(!emailans){
//         document.querySelector("#emailError").textContent = "Email is incorrect";
//         document.querySelector("#emailError").computedStyleMap.display = "initial";
//         isValid = false;
//     }

//     if(!passwordans){
//         document.querySelector("#passwordError").textContent = "Password is incorrect";
//         document.querySelector("#passwordError").computedStyleMap.display = "initial";
//         isValid = false;
//     }

//     if(isValid){
//         document.querySelector("#successMsg").textContent = "Everything is correct";
//         document.querySelector("#successMsg").style.color ="green";
//     }
//     else{
//         document.querySelector("#successMsg").textContent = "Something is incorrect";
//         document.querySelector("#successMsg").style.color ="red";
//     }
// });

//   if (isValid) {
//     document.querySelector("#successMsg").textContent = "Everything is correct";
//     document.querySelector("#successMsg").style.color = "green";
//   } else {
//     document.querySelector("#successMsg").textContent =
//       "Something is incorrect";
//     document.querySelector("#successMsg").style.color = "red";
//   }
// });