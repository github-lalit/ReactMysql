const express = require('express');
const mysql = require('mysql');
const cors = require('cors');
// const bcrypt = require('bcrypt');
// const { validationResult } = require('express-validator');


const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "",
  database: "crud"
})


app.get('/', (req, res) => {
  const sql = "SELECT * FROM users";

  db.query(sql, (err, data) => {
    if (err) {
      return res.json(err);
    } else {
      res.json(data);
    }
  });
});


app.post('/create', (req, res) => {
    const sql = "INSERT INTO users (`name`, `phone`, `email`) VALUES (?, ?, ?)";
    const values = [req.body.name, req.body.phone, req.body.email];

    db.query(sql, values, (err, data) => {
      if (err) {
        return res.status(500).json({ error: err });
      } else {
        res.status(201).json({ message: "User created successfully" });
      }
    });
  }
);

app.get('/update/:id', (req, res) => {
  const id = req.params.id;
  const sql = `SELECT * FROM users WHERE id = ${id}`;
  db.query(sql, [id], (err, data) => {
    if (err) {
      return res.json(err);
    } else {
      res.json(data);
    }
  });
})

app.put('/update/:id', (req, res) => {
  const sql = "UPDATE users SET `name` = ?, `phone` = ?, `email` = ? WHERE id = ?";
  const id = req.params.id;
  const { name, phone, email } = req.body;

  db.query(sql, [name, phone, email, id], (err, data) => {
    if (err) {
      return res.status(500).json({ error: err });
    } else {
      res.status(201).json({ message: "User Update successfully" });
    }
  });
})

app.delete('/delete/:id', (req, res) => {
  const sql = "DELETE FROM users WHERE id = ?";
  const id = req.params.id;

  db.query(sql, [id], (err, data) => {
    if (err) {
      return res.status(500).json({ error: err });
    } else {
      res.status(201).json({ message: "User Deleted successfully" });
    }
  });
})


app.listen(8081, () => {
  console.log("Server running on port 8081...")
})






// app.post('/login', (req, res) => {

//   const sql = "SELECT * FROM login WHERE email = ? AND password = ?";
//   db.query(sql, [req.body.email, req.body.password], async (err, data) => {
//     if (err) return res.status(500).json({ message: "DB error" });

//     if (data.length === 0) {
//       return res.status(401).json({ message: "Invalid credentials" });
//     }

//     const match = await bcrypt.compare(req.body.password, data[0].password);
//     if (match) {
//       res.json({ message: "Success" });
//     } else {
//       res.status(401).json({ message: "Invalid credentials" });
//     }
//   });
// });

