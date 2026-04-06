const Fastify = require('fastify');
const path = require('path');
const fs = require('fs');
const itemRoutes = require('./routes/itemRoutes');

const fastify = Fastify({ logger: true });

fastify.register(require('@fastify/static'), {
  root: path.join(__dirname, '../uploads'),
  prefix: '/',
});

function backupItems() {
  const ITEMS_DIR = path.join(__dirname, '../data/items');
  const BACKUPS_DIR = path.join(__dirname, '../data/backups');

  if (!fs.existsSync(ITEMS_DIR)) fs.mkdirSync(ITEMS_DIR, { recursive: true });
  if (!fs.existsSync(BACKUPS_DIR)) fs.mkdirSync(BACKUPS_DIR, { recursive: true });

  const files = fs.readdirSync(ITEMS_DIR).filter(file =>
    fs.lstatSync(path.join(ITEMS_DIR, file)).isFile() 
  );

  if (files.length === 0) return; 

  const timestamp = Date.now().toString();
  const backupDir = path.join(BACKUPS_DIR, timestamp);
  fs.mkdirSync(backupDir, { recursive: true });

  files.forEach(file =>
    fs.copyFileSync(path.join(ITEMS_DIR, file), path.join(backupDir, file))
  );

  const backups = fs.readdirSync(BACKUPS_DIR)
    .filter(name => fs.lstatSync(path.join(BACKUPS_DIR, name)).isDirectory())
    .sort((a, b) => b - a);

  backups.slice(5).forEach(old => fs.rmSync(path.join(BACKUPS_DIR, old), { recursive: true, force: true }));
}

backupItems();
fastify.register(itemRoutes, { prefix: '/items' });

module.exports = fastify;