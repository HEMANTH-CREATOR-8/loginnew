const username=document.getElementById("user");
const password=document.getElementById("pass");
const submitbtn=document.getElementById("btn");
submitbtn.addEventListener('click' , () =>{
    if(username.value != "s"){
        alert("please enter valid username ");
    }
    else if(password.value != "1234"){
        alert("incorrect password");
    }
    else if(username.value === "s" && password.value==="1234"){
        alert("login successful");
        window.location.replace("today.html");
    }
    else{
        alert("invalid username or password")
    }
});