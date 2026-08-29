import express from "express";
import cors from "cors";
import {Pool} from "pg";
import {getStudentData, getCourseData} from "../Database/getData.js"

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

app.get("/student",async (req,res)=>{

    console.log("You are asking for student data");
    let studentData = await getStudentData();
    return res.status(200).json(studentData);
});

app.get("/course",async (req,res)=>{
    
    console.log("You are asking for course data");
    let courseData = await getCourseData();
    return res.status(200).json(courseData);
})

app.post("/enrollment",async (req,res)=>{

    console.log("i am in enrollment");
    const {studentName, courseName} = req.body;
    const pool = new Pool({
        connectionString:"postgresql://postgres:123@localhost/University"
    });

    try{

        let studentId, courseId;

        /*find the studentId of student*/
        let ans = await pool.query(`
            SELECT id from student where CONCAT(LOWER(first_name),' ',LOWER(last_name)) = LOWER($1)`,[studentName]
        );

        if(ans.rowCount == 0){
            return res.status(409).json({"message":"student not found"});
        }

        studentId = ans.rows[0]["id"];

        /*find the courseId of course*/
        ans = await pool.query(`
            SELECT id from course where LOWER(title) = LOWER($1)`,[courseName]
        )

        if(ans.rowCount == 0){
            return res.status(409).json({"message":"course not found"});
        }

        courseId = ans.rows[0]["id"];

        /* check if this student is already enrolled in this course */
        ans = await pool.query(`
            SELECT id from enrollment where student_id = $1 AND course_id = $2`,[studentId, courseId]
        );
        
        if(ans.rowCount > 0){
            return res.status(409).json({"message":"Student is already enrolled in the course"});
        }

        ans = await pool.query(`
            INSERT INTO enrollment (student_id, course_id) VALUES ($1, $2)`,[studentId, courseId]
        );
        
        return res.status(200).json({"message":"student is successfully enrolled in the course"});
    }
    catch(error){
        return res.status(409).json({"message":error});
    }
})

app.listen(PORT,(req,res)=>{
    console.log("App is listening on: "+PORT);
});