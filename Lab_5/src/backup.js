const fs = require('fs');
const path = require('path');

const itemsDir = path.join(__dirname, '..', 'data', 'items');
const backupsDir = path.join(__dirname, '..', 'data', 'backups');

if (!fs.existsSync(backupsDir)) {
    fs.mkdirSync(backupsDir, { recursive: true });
}

const timestamp = Date.now();
const backupPath = path.join(backupsDir, timestamp.toString());
fs.mkdirSync(backupPath);

fs.readdir(itemsDir, (err, files) => {
    if (err) {
        console.error('Помилка читання items:', err);
        return;
    }

    files.forEach(file => {
        const srcFile = path.join(itemsDir, file);
        const destFile = path.join(backupPath, file);

        fs.copyFile(srcFile, destFile, (err) => {
            if (err) {
                console.error(`Не вдалося скопіювати файл ${file}:`, err);
            }
        });
    });

    console.log(`Бекап завершено. Файли скопійовані в ${backupPath}`);
});