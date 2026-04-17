const express = require ('express')
const mysql = require ('mysql')
const PORT = process.env.PORT || 3000
// const bodyParser = require ('body-parser')

// app.use(bodyParser.json())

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


app.get('/', (req, res) =>{
    db.query('SELECT * FROM users', (err, results) => {
        if (err) {
          console.error('error users' + err.stack);
          res.status(500).send('error fetching user');
          return;
        }
        res.json(results)
    })
})

app.listen(PORT, () => {
    console.log(`server is running on ${PORT}`)
})

