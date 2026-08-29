import {Pool} from "pg";

const pool = new Pool({
    connectionString:"postgresql://postgres:123@localhost/University"
});

try{
    let res = await pool.query(`
    
    CREATE TABLE student(
    id SERIAL PRIMARY KEY,
    first_name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    email VARCHAR(100) UNIQUE NOT NULL,
    date_of_birth DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
    );    
`)

res = await pool.query(`
    
  CREATE TABLE course(
  
    id SERIAL PRIMARY KEY,
    course_code VARCHAR(20) UNIQUE NOT NULL,
    title VARCHAR(100) NOT NULL,
    credits INT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  );
    
`)

res = await pool.query(`

    CREATE TABLE enrollment(
        id SERIAL PRIMARY KEY,
        student_id INT NOT NULL REFERENCES student(id),
        course_id INT NOT NULL REFERENCES course(id),
        enrollment_date DATE DEFAULT CURRENT_DATE,
        UNIQUE(student_id, course_id)
    );

`)

console.log("All tables created successfully");

}
catch(error){
    console.log("Error creating tables: "+error);
}
finally{
    await pool.end();
}
