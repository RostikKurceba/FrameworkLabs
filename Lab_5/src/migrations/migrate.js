const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const repository = require('../repositories/itemsRepository');
const ItemModel = require('../models/item.model');

const versionFile = path.join(__dirname, '../../data/version.json');

function hashModel() {
  return crypto.createHash('md5').update(JSON.stringify(ItemModel)).digest('hex');
}

const currentHash = hashModel();
let savedHash = null;

if (fs.existsSync(versionFile)) {
  savedHash = JSON.parse(fs.readFileSync(versionFile)).hash;
}

if (savedHash !== currentHash) {
  repository.findAll().forEach(item => {
    const updated = { ...ItemModel, ...item };
    repository.update(updated.id, updated);
  });
  fs.writeFileSync(versionFile, JSON.stringify({ hash: currentHash }, null, 2));
  console.log('Migration completed.');
} else {
  console.log('Migration not needed.');
}