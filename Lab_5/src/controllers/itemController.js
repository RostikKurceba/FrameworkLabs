const repository = require('../repositories/itemsRepository');
const path = require('path');
const fs = require('fs');
const { stringify } = require('csv-stringify/sync'); 
const { parse } = require('csv-parse/sync');        
const ItemModel = require('../models/item.model');

function getItems(req, reply) {
  const items = repository.findAll();
  const host = req.protocol + '://' + req.hostname;
  const result = items.map(item => ({
    ...item,
    image: item.image ? `${host}/${item.image}` : null
  }));
  reply.send(result);
}

function getItemById(req, reply) {
  const item = repository.findById(req.params.id);
  if (!item) return reply.notFound('Item not found');
  reply.send(item);
}

function createItem(req, reply) {
  const newItem = repository.create(req.body);
  reply.code(201).send(newItem);
}

function updateItem(req, reply) {
  const updated = repository.update(req.params.id, req.body);
  if (!updated) return reply.notFound('Item not found');
  reply.send(updated);
}

function deleteItem(req, reply) {
  repository.remove(req.params.id);
  reply.send({ message: 'Deleted successfully' });
}

function exportItems(req, reply) {
  const items = repository.findAll();
  const csv = stringify(items, { header: true }); 
  reply.header('Content-Disposition', 'attachment; filename="items.csv"')
       .type('text/csv')
       .send(csv);
}

async function importItems(req, reply) {
  const parts = await req.file();
  const buffer = await parts.toBuffer();
  let records;
  if (parts.mimetype === 'application/json') {
    records = JSON.parse(buffer.toString());
  } else if (parts.mimetype === 'text/csv') {
    records = parse(buffer.toString(), { columns: true }); 
  } else return reply.badRequest('Unsupported file format');

  let imported = 0, rejected = [];
  records.forEach((item, idx) => {
    try {
      repository.create(item);
      imported++;
    } catch (err) {
      rejected.push({ row: idx + 1, reason: err.message });
    }
  });

  reply.send({ imported, rejected });
}

module.exports = {
  getItems, getItemById, createItem, updateItem, deleteItem,
  exportItems, importItems
};