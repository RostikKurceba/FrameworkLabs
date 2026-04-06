const repository = require('../repositories/itemsRepository');
const initialData = [
  { name: 'Item 1', price: 100, category: 'Category A' },
  { name: 'Item 2', price: 200, category: 'Category B' }
];

initialData.forEach(item => {
  repository.create(item);
});

console.log('Seed completed.');