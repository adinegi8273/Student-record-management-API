import {Pool} from "pg";

export async function getStudentData(){

    const pool = new Pool({

        connectionString:"postgresql://postgres:123@localhost/University"
    });

    try{
        let res = await pool.query(`
        
            SELECT * FROM student;  
        `);

        let studentData = res.rows.map((studentObj)=>{
            let name = studentObj["first_name"] + " " + studentObj["last_name"];
            return name;
        });

        await pool.end();
        return studentData;
    }
    catch(error){
        console.log(error);
    }
}

export async function getCourseData(){

    let pool = new Pool({
        connectionString:"postgresql://postgres:123@localhost/University"
    });

    
    try{
            
        let res = await pool.query(`
            
            SELECT * FROM course;

        `);

        let courseData = res.rows.map((courseObj)=>{

            return courseObj["title"];
        });
        
        await pool.end();
        return courseData;
    }
    catch(error){
        console.log(error);
    }
}