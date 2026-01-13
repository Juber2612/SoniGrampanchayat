const express = require('express');
const cors = require('cors');
const db = require('./db');
const multer = require('multer');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
app.use(cors());
app.use(express.json());
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});

// --- FILE UPLOAD CONFIGURATION ---
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        const uploadDir = 'uploads/';
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir);
        }
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        // Create unique filenames: timestamp-originalname
        cb(null, Date.now() + '-' + file.originalname.replace(/\s+/g, '-'));
    }
});
const upload = multer({ storage: storage });

// Serve Uploads Static Directory
app.use('/uploads', express.static(path.join(__dirname, 'uploads')));


// --- MEMBERS API ---
app.get('/api/members', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM members ORDER BY id DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/members', upload.single('imageFile'), async (req, res) => {
    // req.body contains text fields
    // req.file contains uploaded file (if any)
    const { name, name_mr, role, role_mr, image_url, image_type } = req.body;

    // Determine final image path
    let finalImage = '';
    if (image_type === 'upload' && req.file) {
        // If file uploaded, use the server path
        // Important: Use forward slashes for URLs
        finalImage = 'uploads/' + req.file.filename;
    } else if (image_type === 'url') {
        finalImage = image_url;
    } else {
        // Fallback or legacy handling if direct URL passed
        finalImage = image_url || '';
    }

    try {
        const [result] = await db.query(
            'INSERT INTO members (name, name_mr, role, role_mr, image) VALUES (?, ?, ?, ?, ?)',
            [name, name_mr, role, role_mr, finalImage]
        );
        res.json({ id: result.insertId, ...req.body, image: finalImage });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/members/:id', async (req, res) => {
    try {
        // Optional: Delete associate file if it's a local upload
        // For simplicity, we just delete the record for now
        await db.query('DELETE FROM members WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- SCHEMES API ---
app.get('/api/schemes', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM schemes ORDER BY id DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/schemes', upload.single('imageFile'), async (req, res) => {
    const { title, title_mr, desc, desc_mr, icon, image_url, image_type } = req.body;

    let finalImage = '';
    if (image_type === 'upload' && req.file) {
        finalImage = 'uploads/' + req.file.filename;
    } else {
        finalImage = image_url || '';
    }

    try {
        const [result] = await db.query(
            'INSERT INTO schemes (title, title_mr, description, description_mr, icon, image) VALUES (?, ?, ?, ?, ?, ?)',
            [title, title_mr, desc, desc_mr, icon || 'info', finalImage]
        );
        res.json({ id: result.insertId, ...req.body, image: finalImage });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/schemes/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM schemes WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- GALLERY API ---
app.get('/api/gallery', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM gallery ORDER BY id DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/gallery', upload.single('imageFile'), async (req, res) => {
    const { caption, caption_mr, image_url, image_type } = req.body;

    let finalImage = '';
    if (image_type === 'upload' && req.file) {
        finalImage = 'uploads/' + req.file.filename;
    } else {
        finalImage = image_url || '';
    }

    try {
        const [result] = await db.query(
            'INSERT INTO gallery (image, caption, caption_mr) VALUES (?, ?, ?)',
            [finalImage, caption, caption_mr]
        );
        res.json({ id: result.insertId, ...req.body, image: finalImage });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/gallery/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM gallery WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- NOTICES API ---
app.get('/api/notices', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM notices ORDER BY id DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/notices', async (req, res) => {
    const { text_en, text_mr } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO notices (text_en, text_mr) VALUES (?, ?)',
            [text_en, text_mr]
        );
        res.json({ id: result.insertId, ...req.body });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/notices/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM notices WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- CONTACT API ---
app.post('/api/contact', async (req, res) => {
    const { name, email, message } = req.body;
    try {
        const [result] = await db.query(
            'INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)',
            [name, email, message]
        );
        res.json({ message: 'Message sent successfully' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.get('/api/admin/messages', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM contact_messages ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.put('/api/admin/messages/:id', async (req, res) => {
    const { status } = req.body;
    try {
        await db.query('UPDATE contact_messages SET status = ? WHERE id = ?', [status, req.params.id]);
        res.json({ message: 'Status updated' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/admin/messages/:id', async (req, res) => {
    try {
        await db.query('DELETE FROM contact_messages WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- HERO IMAGES API ---
app.get('/api/hero', async (req, res) => {
    try {
        const [rows] = await db.query('SELECT * FROM hero_images ORDER BY created_at DESC');
        res.json(rows);
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.post('/api/hero', upload.single('image'), async (req, res) => {
    if (!req.file) return res.status(400).json({ error: 'No image uploaded' });
    const imageUrl = `/uploads/${req.file.filename}`;
    try {
        const [result] = await db.query('INSERT INTO hero_images (image_url) VALUES (?)', [imageUrl]);
        res.json({ id: result.insertId, image_url: imageUrl });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

app.delete('/api/hero/:id', async (req, res) => {
    try {
        // Optional: Delete file from disk (omitted for brevity, can add later)
        await db.query('DELETE FROM hero_images WHERE id = ?', [req.params.id]);
        res.json({ message: 'Deleted' });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

// --- AUTH API ---
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const [users] = await db.query('SELECT * FROM admin_users WHERE username = ?', [username]);
        if (users.length === 0) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        const user = users[0];
        // In a real app, use bcrypt.compare here
        if (user.password !== password) {
            return res.status(401).json({ error: 'Invalid credentials' });
        }

        res.json({ message: 'Login successful', username: user.username });
    } catch (err) { res.status(500).json({ error: err.message }); }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on port ${PORT}`);
});
