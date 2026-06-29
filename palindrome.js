const fs = require("fs");
function main() {
    let s1=fs.readFileSync(0, "utf8").trim();
    s1=s1.toLowerCase().replace(/\s/g, "");
    let s2="";
    for(let i=s1.length-1; i>=0; i--) {
        s2 += s1.charAt(i);
    }
    console.log(s1 === s2);
}
main();