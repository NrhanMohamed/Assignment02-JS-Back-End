// // Assignment 02
// // 1-
// // function CurrentPath() {
// //     console.log({ 
// //         File: __filename, 
// //         Dir: __dirname 
// //     });
// // }
// // console.log(CurrentPath());
// // _________________________________

// // 2-
// // const path = require("path");

// // function getFileName(filePath) {
// //     return path.basename(filePath);
// // }
// // console.log(getFileName("/user/files/report.pdf"));
// // _________________________________
// // 3-
// // Write a function that builds a path from an object (0.5 Grade) 
// // • Input Example: { dir: "/folder", name: "app", ext: ".js"} 
// // • Output Example: “/folder/app.js”
// // function buildPath(obj) {

// //     return `${obj.dir}/${obj.name}/${obj.ext} `
// // }
// // const input = {dir:"/folder",name:"app",ext:".js"}
// // console.log(buildPath(input));
// // __________________________________
// // 4.
// function fileExt(path) {
//     const dotIndex = path.lastIndexOf(".");
//     return path.slice(dotIndex);
// } 
// console.log(fileExt("/docsreadme.md"));

// __________________________________
// 5.
// function parsePath(path){
//     const slash = path.lastIndexOf("/");
//         const dot= path.lastIndexOf(".");
//         const name=path.slice(slash + 1, dot)
//         const ext = path.slice(dot);
//     return {Name : name, EXT: ext};
// }
// console.log(parsePath("/home/app/main.js"));

// __________________________________
// 6.
// function isAbsolte(path){
//     return path.startsWith("/")
// }
// console.log(isAbsolte("/home/user/file.txt"));
// console.log(isAbsolte("home/user/file.txt"));

// __________________________________
// 7. Write a function that joins multiple segments (0.5 Grade) 
// • Input: "src", "components", "App.js" 
// • Output Example: src/components/App.js
// function joinPath(...segments) {
//     return segments.join("/")
    
// }
// console.log(joinPath("src", "components", "App.js"));

// __________________________________ 
// 8. Write a function that resolves a relative path to an absolute one. (0.5 Grade) 
// • Input Example: ./index.js 
// • Output Example: /home/user/project/src/index.js 
// const path = require('path');

// function resolve(relativePath){
//     return path.resolve(relativePath);
// }

// console.log(resolve('./main.js'));

// __________________________________
// 9. Write a function that joins two paths. (0.5 Grade) 
// • Input Example: /folder1, folder2/file.txt 
// • Output Example: /folder1/folder2/file.txt 
// const path = require('path');
// function joiin(path1,path2) {
//     return path.join(path1,path2);
// }
// console.log(joiin('/folder1', 'folder2/file.txt'));

// __________________________________
// 10. Write a function that deletes a file asynchronously. (0.5 Grade) 
// • Input Example: /path/to/file.txt 
// • Output Example: The file.txt is deleted.
// const fs = require('fs');
// const path = require('path');
// function delet(filePath) {
//     fs.unlink(filePath,err =>
//     {
//         if (err) {
//             console.log("Error");
            
//         }else{
//             console.log(`The ${path.basename(filePath)} is deleted.`);
            
//         }
//     }
//     )

// }
// delet('/path/to/file.txt');
// __________________________________ 
// 11. Write a function that creates a folder synchronously. (1 Grade) 
// • Output Example: “Success” 
// const fs = require('fs');
// function create(floderName) {
//     try{
//         fs.mkdirSync(floderName);
//      console.log("Success");
// }
// catch (err){
//      console.log("Error");
     
// }
//     }
     
// create('newFolder');
// هنا حصل ايرور لما جربتها مرتين ، يعني عشان الفولدر بقي موجود اصلا ، اعرف منين مكانه وازاي امسحه؟

// __________________________________
// 12. Create an event emitter that listens for a "start" event and logs a welcome message. (0.5 Grade) 
// • Output Example: Welcome event triggered! 
// const EventEmitter = require('events');
// const emitter = new EventEmitter();
// emitter.on('start',()=> 
// {
//     console.log("Welcome event triggered!");
    
// }
// );
// emitter.emit('start')
// __________________________________
// 13. Emit a custom "login" event with a username parameter. (0.5 Grade) 
// • Input Example: "Ahmed" 
// • Output Example: “User logged in: Ahmed” 
// const EventEmitter = require('events');
// const emitter = new EventEmitter();
// emitter.on('login',(userName) =>
// {
//     console.log(`User logged in : ${userName}`);
// }
// );
// emitter.emit('login',"Ahmed");
// __________________________________
// 14. Read a file synchronously and log its contents. (1 Grade) 
// • Input Example: "./notes.txt" 
// • Output Example: the file content => “This is a note.” 
// const fs = require('fs');
// function readFile(filePath) {
//     try{
//         const data = fs.readFileSync(filePath, 'utf-8');
//         console.log(`The file content => ${data}`);
        
//     }
//     catch(err){
//         console.log("Error");
        
//     }
// }
// readFile('./notes.txt');
// ليه بيطبع error
// __________________________________
// 15. Write asynchronously to a file. (1 Grade) 
// • Input: path: "./async.txt", content: "Async save"
// const fs = require('fs');

// function writeFileAsync(filePath, content){
//     fs.writeFile(filePath, content , 'utf-8',(err)=>
//     {
//         if(err){
//             console.log(("Error"));
            
//         }else{
//             console.log("Async save");
            
//         }
//     });
// }
// writeFileAsync("./async.txt","Async save")
// __________________________________ 
// 16. Check if a directory exists. (0.5 Grade) 
// • Input Example: "./notes.txt" 
// • Output Example: true 
// const fs= require ('fs');

// function chackDirectory(path) {
//     return fs.existsSync(path);
// }
// console.log(chackDirectory("./notestxt"));


// __________________________________
// 17. Write a function that returns the OS platform and CPU architecture. (0.5 Grade) 
// • Output Example: {Platform: “win32”, Arch: “x64”}

// const os = require('os');
// const { platform } = require('process');

// function getOs() {
//     return{
//         platform: os.platform(),
//         arch: os.arch()
//     };
// }
// console.log(getOs());

// __________________________________

//Bonus from Assignment 01
// var createCounter = function(init) {
//     let current = init;
//     return{
//         increment: function(){
//             current +=1;
//             return current;
//         },
//        decrement: function (){
//             current -=1;
//             return current;
//         },
//         reset:function (){
//             current = init;
//             return current;
//         }
//     };
// };

// const counter = createCounter(5)
// console.log(counter.reset());
// console.log(counter.increment());
// console.log(counter.reset());
// console.log(counter.decrement());
// console.log(counter.reset());

//_____________________________________

