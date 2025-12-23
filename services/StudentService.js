import prisma from '../lib/prisma.js';

// Fetch all students
export async function getallStudent() {
    try {
        const students = await prisma.student.findMany({
            orderBy: {
                // FIXED: Must match the schema exactly (createAT, not createdAt)
                createAT: "desc" 
            }
        });
        return students;
    } catch (error) {
        // Log the specific error so you can see if it's a connection issue or syntax
        console.error("Database Error:", error.message);
        throw new Error("Could not fetch students");
    }
}

// Fetch one student 
export async function getoneStudent(id) {
    try {
        // Since your schema uses: id String @id @default(cuid())
        // 'id' must be a string.
        
        const student = await prisma.student.findUnique({
            where: { id: String(id) } 
        });

        return student;
    } catch (error) {
        console.error("Database Error:", error.message);
        throw new Error("Error finding student in database");
    }
}

// Create student 
export async function createStudent(studentData) {
    try {
        // 1. Match the variable names to your schema (Email with capital E)
        const { name, Email, age, major, grade } = studentData;

        // Validation
        if (!name || !Email) {
            throw new Error('Name and Email are required');
        }

        // 2. Use prisma.student (matches model Student)
        // 3. Use Email (capital E) inside the where clause
        const existStudent = await prisma.student.findUnique({
            where: { Email: Email } 
        });

        if (existStudent) {
            throw new Error('This email already exists');
        }

        const newStudent = await prisma.student.create({
            data: {
                name,
                Email, // Capital E
                age: age ? parseInt(age) : null,
                major: major || null,
                grade: grade || null
            }
        });

        return newStudent;
    } catch (error) {
        throw error;
    }
}