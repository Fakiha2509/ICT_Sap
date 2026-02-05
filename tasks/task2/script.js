let students=[]

function addStudent(){
const name=document.getElementById("name").value.trim()
const marks=parseInt(document.getElementById("marks").value)

if(!name||isNaN(marks))return

let grade=""
if(marks>=90)grade="A"
else if(marks>=75)grade="B"
else if(marks>=60)grade="C"
else if(marks>=40)grade="D"
else grade="F"

let status=marks>=40?"Pass":"Fail"

students.push({name,marks,grade,status})
displayStudents()
document.getElementById("name").value=""
document.getElementById("marks").value=""
}

function displayStudents(){
const table=document.getElementById("studentTable")
table.innerHTML=""
for(let i=0;i<students.length;i++){
table.innerHTML+=`
<tr>
<td>${students[i].name}</td>
<td>${students[i].marks}</td>
<td>${students[i].grade}</td>
<td class="${students[i].status==="Pass"?"text-success":"text-danger"}">${students[i].status}</td>
</tr>`
}
}
