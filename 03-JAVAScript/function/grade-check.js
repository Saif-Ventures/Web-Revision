const marks = (n) => {
    if( n < 0 || n > 100){
    return "error";
    
}else if (n >= 80){
    return "A+";
}else if (n >= 60){
    return "A";
}else if (n >= 40 ){
    return "B";
} else {
    return "Fail";
}
}

console.log(marks(43))