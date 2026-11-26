// if else if condition

let marks = 85;

if(marks >= 90){
    console.log("Grade A");
}else if(marks >= 75){
    console.log("Grade B");
}else if(marks >= 60){
    console.log("Grade C");
}else if(marks >= 35){
    console.log("Grade D");
}else{
    console.log("Fail!");
}

// Nester if statement
let email = "jd@yopmail.com";
let password = "12345678";

if(email === "jd@yopmail.com"){
    if(password === "12345678"){
        console.log("Login Successfull!");
    }else{
        console.log("Incorrect Password!");
    }
}else{
    console.log("Email not found1");
}