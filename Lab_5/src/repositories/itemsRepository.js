const fs = require('fs');
const path = require('path');
const crypto = require('crypto');
const ItemModel = require('../models/item.model');
const ITEMS_DIR = path.join(__dirname, '../../data/items');
const { atomicWrite } = require('../utils/fileUtils');

function ensureDir() {
  if (!fs.existsSync(ITEMS_DIR)) fs.mkdirSync(ITEMS_DIR, { recursive: true });
}

function findAll() {
  ensureDir();
  return fs.readdirSync(ITEMS_DIR)
    .map(file => JSON.parse(fs.readFileSync(path.join(ITEMS_DIR, file))));
}

function findById(id) {
  const filePath = path.join(ITEMS_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath));
}

function create(item) {
  ensureDir();
  const id = crypto.randomUUID();
  const newItem = { ...ItemModel, id, ...item };
  atomicWrite(path.join(ITEMS_DIR, `${id}.json`), newItem);
  return newItem;
}

function update(id, data) {
  const filePath = path.join(ITEMS_DIR, `${id}.json`);
  if (!fs.existsSync(filePath)) return null;
  const item = JSON.parse(fs.readFileSync(filePath));
  const updated = { ...item, ...data };
  atomicWrite(filePath, updated);
  return updated;
}

function remove(id) {
  const filePath = path.join(ITEMS_DIR, `${id}.json`);
  if (fs.existsSync(filePath)) fs.unlinkSync(filePath);
}

module.exports = { findAll, findById, create, update, remove };