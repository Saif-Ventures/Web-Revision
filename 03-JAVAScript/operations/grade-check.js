const marks = 22;

if (marks < 0 || marks > 100){
    console.log("Error");
}else if (marks >= 80){
    console.log("Grade is A+");
}else if (marks >= 60){
    console.log("Grade is A");
}else if (marks >= 40 ){
    console.log("Grade is B");
} else {
    console.log("Fail");
}