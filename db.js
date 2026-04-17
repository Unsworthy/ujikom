const mysql = require ('mysql2')


const db = mysql.createConnection({
    host:'localhost',
    user: 'root',
    password: '',
    database: 'ujikom'
});

db.connect((err) => {
   if (err){
    console.error('error connection' + err.stack);
    return;
    
   }
    console.log('database connected');
})

