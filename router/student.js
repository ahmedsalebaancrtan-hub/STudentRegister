import express from "express";
import { getallStudent, getoneStudent, createStudent } from "../services/StudentService.js";

// initialize router
const router = express.Router();

// GET all students
router.get("/", async (req, res) => {
  try {
    const students = await getallStudent();
    
    // Corrected typos: 'message', 'fetched'
    res.status(200).json({
      message: "Fetched all the students",
      students
    });
  } catch (error) {
    console.error("Error fetching students:", error); // Log the actual error for debugging
    res.status(500).json({
      message: "Internal server error occurred"
    });
  }
});

// GET one Student 
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;

    // ✅ FIX: Remove parseInt(). Your CUID IDs are Strings.
    const student = await getoneStudent(id); 

    if (!student) {
        return res.status(404).json({ message: "Student not found" });
    }

    res.status(200).json({ message: "Fetched one student", student });

  } catch (error) {
    console.error("Error fetching one student:", error);
    res.status(500).json({ message: "Internal server error occurred" });
  }
});
// POST create new student
// POST create new student
router.post("/", async (req, res) => {
  try {
    // req.body contains the JSON data sent from Postman
    const newStudent = await createStudent(req.body); 
    
    res.status(201).json({
      message: "Student created successfully",
      student: newStudent
    });
  } catch (error) {

    res.status(400).json({
      message: error.message // This will show "Name and Email are required" or "Email exists"
    });
  }
});
export default router