let row=5;
for(let i=0; i<5; i++){
    let pattern="";
    for(let j=0; j<row-i-1; j++) {
        pattern+=" ";
    }
    for(let k=0; k<2*i+1; k++) {
        pattern+="*";
    }
    console.log(pattern);
}