import {Pool} from "pg";

const pool = new Pool(
    {connectionString:"postgresql://postgres:123@localhost/University"}
);

try{

    let res = await pool.query(`
        
        INSERT INTO student (first_name, last_name, email, date_of_birth) VALUES
        ('Alice','Johnson','alice.johnson@example.com','2002-03-15'),
        ('Bob','Smith','bob.smith@example.com','2001-07-22'),
        ('Carla','Mendes','carla.mendes@example.com','2003-01-09'),
        ('David', 'Lee','david.lee@example.com','2000-11-30'),
        ('Elena','Garcia','elena.garcia@example.com','2002-09-05');
    `);

    res = await pool.query(`
        
        INSERT INTO course (course_code, title, credits) VALUES
        ('CS101','Introduction to Programming',3),
        ('CS201','Data Structures',4),
        ('MATH101','Calculus I',3),
        ('ENG105','Academic Writing',2),
        ('PHY110','Physics for engineers',4);
    `);

    res = await pool.query(`
        
        INSERT INTO enrollment(student_id, course_id) VALUES
        (1, 1),    
        (1, 3),
        (2, 1),
        (2, 2),
        (3, 4),
        (4, 2),
        (5, 5);
    `);

    console.log("Data is successfully inserted into the table");
}
catch(error){
    console.log("Error inserting data into tables: "+error);
}
finally{
    await pool.end();
}