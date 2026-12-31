import express from "express";

const app = express();
app.use(express.json());

let students = [
  { id: 1, name: "varsh", age: 20, course: "CSE" },
  { id: 2, name: "harsh", age: 21, course: "IT" }
];


// get the all students
app.get("/students", (req, res) => {
  res.json(students);
});

// get only one student
app.get("/students/:id", (req, res) => {
  
    let student;
    for (let i = 0; i < students.length; i++) {
  if (students[i].id == req.params.id) {
    student = students[i];
    break;
  }
}
  if (!student) return res.status(404).json({ message: "Not found" });
  res.json(student);
});

// post(create new user)
app.post("/students", (req, res) => {
    const student=req.body;
  students.push(student);
  res.status(201).json(student);
});

// put(replace the entire user)
app.put("/students/:id", (req, res) => {
  let student;
  for (let i = 0; i < students.length; i++) {
  if (students[i].id == req.params.id) {
    student = students[i];
    break;
  }
}
  if (!student) return res.status(404).json({ message: "Not found" });
  Object.assign(student, req.body);
  res.json(student);
});


app.patch("/students/:id",(req,res)=>{
  let student;
  for (let i = 0; i < students.length; i++) {
  if (students[i].id == req.params.id) {
    student = students[i];
    break;
  }
}
if (!student) {
    return res.status(404).json({
      message: "Student not found"
    });
  }

  Object.assign(student, req.body);

  res.status(200).json({
    message: "Student updated",
    student: student
  });
});
// delete(deleting the user)
app.delete("/students/:id", (req, res) => {
  const index = students.findIndex((s) => s.id == req.params.id);
  if (index === -1) return res.status(404).json({ message: "Not found" });
  students.splice(index, 1);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => 
console.log("Server running on port 3000"));
