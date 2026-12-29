import express from "express";

const app = express();
app.use(express.json());

// middleware
const myMiddleware = (req, res, next) => {

    console.log("Request received");
    console.log("Method:", req.method);
    console.log("URL:", req.url);

    next();
};

app.use(myMiddleware);



let students = [
  { id: 1, name: "varsh", age: 20, course: "CSE" },
  { id: 2, name: "harsh", age: 21, course: "IT" }
];


const validateStudent = (req, res, next) => {

    const { id, name, age, course } = req.body;

    if (!id || !name || !age || !course) {
        return res.status(400).json({
            message: "All student details are required"
        });
    }

    next();
};

// get the all students
app.get("/students", (req, res) => {
  res.json(students);
});

// get only one student
app.get("/students/:id",(req, res) => {
  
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
app.post("/students", validateStudent,(req, res) => {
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
let found = false;
students = students.filter((s) => {
if (s.id == req.params.id) {
      found = true;
      return false;
    }
    return true;
  });
if (!found) {
    return res.status(404).json({ message: "Student not found" });
  }

  res.json({ message: "Student deleted" });

});

app.listen(5000, () => 
console.log("Server running on port 5000"));
