const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());


const url = "mongodb+srv://adhisreeuday_db_user:o5pECp1SDp3seLK9@cluster0.p2ebphh.mongodb.net/"

mongoose.connect(url)
    .then(() => {
        console.log("MongoDB Atlas connected");
    })
    .catch((error) => {
        console.log("MongoDB connection error:", error);
    });

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String,
    city: String
});

// Model
const Student = mongoose.model("Student", studentSchema);
// CREATE
app.post("/students", (req, res) => {

    const student = new Student(req.body);

    student.save()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        });

});


// READ
app.get("/students", (req, res) => {

    Student.find()
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        });

});


// READ ONE
app.get("/students/:id", (req, res) => {

    Student.findById(req.params.id)
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        });

});


// UPDATE
app.put("/students/:id", (req, res) => {

    Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    )
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        });

});


// DELETE
app.delete("/students/:id", (req, res) => {

    Student.findByIdAndDelete(req.params.id)
        .then((data) => {
            res.json(data);
        })
        .catch((error) => {
            res.json(error);
        });

});


app.listen(5000, () => {
    console.log("Server running on port 5000");
});