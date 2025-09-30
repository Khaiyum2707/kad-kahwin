const express = require('express');
const mysql = require('mysql2/promise');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(express.json());

// This configuration is used when running on Cloud Run
const dbConfig = {
    user: 'idsb', // or your specific database user
    password: 'Kakayumkris98.', // ⚠️ Add your password
    database: 'kadkahwin',
    // This socketPath is the magic for connecting from Cloud Run
    socketPath: `/cloudsql/composed-circle-473003-b3:asia-southeast1:kadkahwin1` // ⚠️ Change these values
};

// Find YOUR_PROJECT_ID:YOUR_REGION:YOUR_INSTANCE_ID from your Cloud SQL instance's overview page.
// It's called the "Instance connection name".

const pool = mysql.createPool(dbConfig);

// GET endpoint to fetch wishes
app.get('/wishes', async (req, res) => {
    try {
        const [rows] = await pool.query('SELECT * FROM wishes ORDER BY submitted_at DESC');
        res.status(200).json(rows);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error fetching wishes.');
    }
});

// POST endpoint to save a wish
app.post('/wishes', async (req, res) => {
    const { name, message } = req.body;
    if (!name || !message) {
        return res.status(400).send('Name and message are required.');
    }
    try {
        const [result] = await pool.query('INSERT INTO wishes (name, message) VALUES (?, ?)', [name, message]);
        const newWish = { id: result.insertId, name, message };
        res.status(201).json(newWish);
    } catch (err) {
        console.error(err);
        res.status(500).send('Error submitting wish.');
    }
});

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
    console.log(`✅ Server listening on port ${PORT}`);
});