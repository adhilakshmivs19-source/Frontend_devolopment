const students = [
    {id:101,name:"Rahul",course:"Full Stack",marks:85,result:"Pass"},
    {id:102,name:"Priya",course:"UI/UX",marks:45,result:"Fail"},
    {id:103,name:"Kavin",course:"Graphic Design",marks:72,result:"Pass"},
    {id:104,name:"Divya",course:"Python",marks:39,result:"Fail"},
    {id:105,name:"Arun",course:"Java",marks:95,result:"Pass"}
];

function display(data){

    let html = `
    <table>
    <tr>
        <th>ID</th>
        <th>Name</th>
        <th>Course</th>
        <th>Marks</th>
        <th>Result</th>
    </tr>`;

    data.forEach(student=>{
        html += `
        <tr>
        <td>${student.id}</td>
        <td>${student.name}</td>
        <td>${student.course}</td>
        <td>${student.marks}</td>
        <td class="${student.result=="Pass"?"pass":"fail"}">${student.result}</td>
        </tr>`;
    });

    html += "</table>";

    document.getElementById("output").innerHTML = html;
}

function showAll(){
    display(students);
}

function showPassed(){
    let passed = students.filter(student=>student.result=="Pass");
    display(passed);
}

function showNames(){

    let html="<h2>Student Names</h2><ul>";

    students.forEach(student=>{
        html += `<li>${student.name}</li>`;
    });

    html+="</ul>";

    document.getElementById("output").innerHTML=html;
}

showAll();