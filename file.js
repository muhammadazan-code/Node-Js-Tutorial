const fs = require("fs");
// Sync
// fs.writeFileSync("Student.txt","Hi Student 1 Sync");// This one will create a file
//
// fs.writeFile("Teacher.txt", "Hello Teacher Async",(err) => {});

// This below line will return a value so we have to store the return value in the variable.
console.log("Using Read File Sync\n");
const result = fs.readFileSync("./contacts.txt","utf-8")
console.log(result);
// This below line willn't return the value.
console.log("\nUsing Read File\n");

fs.readFile("./Contacts.txt", "utf-8", (error, result) => {
    if (error) {
        console.log("Error",error);
    }else{
        console.log("Result\n",result);
        
    }
});

fs.appendFileSync("./student.txt", `${Date.now()} Hello World\n`)

// fs.cpSync("./teacher.txt","./copy.txt");// This will  create a new file copy txt and add the content that is in the teacher.txt file
// fs.unlinkSync("./copy.txt");// This will delete the file
console.log("Stat Sync");

// console.log(fs.statSync("./Student.txt"));
console.log("fs.mkdirSync()");
// fs.mkdirSync("new-direc") This will creata a folder
fs.mkdirSync("new-doc/z/b", {recursive: true}) // This will create a folder inside a folders.
