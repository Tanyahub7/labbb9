import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import fs from 'fs';

const app = express();
const PORT = 3001;
const DB_FILE = './db.json';

app.use(cors());
app.use(bodyParser.json());

// Допоміжна функція для читання БД
const readDB = () => {
    const data = fs.readFileSync(DB_FILE);
    return JSON.parse(data);
};

// Допоміжна функція для запису в БД
const writeDB = (data) => {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
};

// 1. Отримати всі дані (стан всіх світлофорів)
app.get('/api/lights', (req, res) => {
    const db = readDB();
    res.json(db);
});

// 2. Оновити лічильник кліку
// Приймаємо тип (vertical/horizontal) та ID лампочки
app.patch('/api/lights/:type/:id', (req, res) => {
    const { type, id } = req.params;
    const db = readDB();

    if (!db[type]) {
        return res.status(404).json({ error: "Type not found" });
    }

    const lightIndex = db[type].findIndex(l => l.id === id);
    
    if (lightIndex !== -1) {
        db[type][lightIndex].count += 1; // Збільшуємо лічильник
        writeDB(db); // Зберігаємо у файл
        res.json(db[type][lightIndex]);
    } else {
        res.status(404).json({ error: "Light not found" });
    }
});

// 3. Змінити поточний вигляд (стан світлофора)
app.post('/api/view', (req, res) => {
    const { view } = req.body; // очікуємо { view: "horizontal" } або "vertical"
    const db = readDB();
    db.currentView = view;
    writeDB(db);
    res.json({ message: "View updated", currentView: view });
});

app.listen(PORT, () => {
    console.log(`Server is running on http://localhost:${PORT}`);
});