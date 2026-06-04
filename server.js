const express = require("express");

const app = express();

app.use(express.static("public"));

const questions = [
{
question: "What does HTML stand for?",
options: ["Hyper Text Markup Language","Java","Python","CSS"],
answer: "Hyper Text Markup Language"
},
{
question: "What does CSS do?",
options: ["Styles Web Pages","Stores Data","Creates Database","Runs Server"],
answer: "Styles Web Pages"
},
{
question: "Which language runs in the browser?",
options: ["JavaScript","Python","Java","C++"],
answer: "JavaScript"
},
{
question: "What does URL stand for?",
options: [
"Uniform Resource Locator",
"Universal Resource Link",
"Unique Resource Locator",
"Uniform Record Locator"
],
answer: "Uniform Resource Locator"
},
{
question: "Which company developed Java?",
options: ["Sun Microsystems","Google","Microsoft","Apple"],
answer: "Sun Microsystems"
},
{
question: "Which HTML tag is used for the largest heading?",
options: ["H1","H6","HEAD","TITLE"],
answer: "H1"
},
{
question: "Which symbol is used for comments in JavaScript?",
options: ["//","#","<!--","**"],
answer: "//"
},
{
question: "What does SQL stand for?",
options: [
"Structured Query Language",
"Simple Query Language",
"Server Query Language",
"System Query Language"
],
answer: "Structured Query Language"
},
{
question: "Which HTML tag creates a hyperlink?",
options: ["Anchor Tag","Paragraph Tag","Image Tag","Div Tag"],
answer: "Anchor Tag"
},
{
question: "Which CSS property changes text color?",
options: ["color","font-color","text-color","background"],
answer: "color"
},
{
question: "Which keyword declares a variable in JavaScript?",
options: ["let","html","css","define"],
answer: "let"
},
{
question: "Which HTML tag displays an image?",
options: ["IMG","IMAGE","PIC","SRC"],
answer: "IMG"
},
{
question: "What is React?",
options: [
"JavaScript Library",
"Database",
"Browser",
"Operating System"
],
answer: "JavaScript Library"
},
{
question: "What is Node.js?",
options: [
"Runtime Environment",
"Database",
"Browser",
"IDE"
],
answer: "Runtime Environment"
},
{
question: "Which company created React?",
options: [
"Facebook",
"Google",
"Microsoft",
"Amazon"
],
answer: "Facebook"
},
{
question: "Which method prints output in JavaScript?",
options: [
"console.log()",
"print()",
"echo()",
"show()"
],
answer: "console.log()"
},
{
question: "Which symbol is used for IDs in CSS?",
options: ["#",".","@","$"],
answer: "#"
},
{
question: "Which symbol is used for classes in CSS?",
options: [".","#","@","$"],
answer: "."
},
{
question: "Which database are you using in this project?",
options: [
"MongoDB",
"Oracle",
"Excel",
"Firebase"
],
answer: "MongoDB"
},
{
question: "Which command starts nodemon?",
options: [
"npx nodemon server.js",
"npm start",
"node start",
"run nodemon"
],
answer: "npx nodemon server.js"
}
];

app.get("/questions", (req, res) => {
res.json(questions);
});

app.listen(5000, () => {
console.log("Server running on port 5000");
});