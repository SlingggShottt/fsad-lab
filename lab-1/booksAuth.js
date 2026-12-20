const express = require('express');
const app = express();
app.use(express.json());

let books = [
  { id: 1, title: 'The Lord of the Rings', author: 'J.R.R. Tolkien', price: 25.00, quantity: 10 },
  { id: 2, title: 'Pride and Prejudice', author: 'Jane Austen', price: 15.50, quantity: 5 },
  { id: 3, title: 'To Kill a Mockingbird', author: 'Harper Lee', price: 10.00, quantity: 7 }
];

app.get('/books', (req, res) => res.json(books));

app.get('/books/:id', (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  console.log(typeof req.params.id, " ", book);
  book ? res.json(book) : res.status(201).send(" book not found");
});

app.post('/books', (req, res) => {
  const { title, author, price, quantity } = req.body;
  const newBook = { id: books.length + 1, title, author, price, quantity };
  books.push(newBook);
  res.status(201).json(newBook);
});

app.patch('/books', (req, res) => res.send("in the patch method"));
app.put('/books', (req, res) => res.send("in the put method"));

app.delete('/books/:id', (req, res) => {
  const len = books.length;
  books = books.filter(b => b.id !== parseInt(req.params.id));
  if (books.length === len) return res.status(404).json({ message: 'Book not found' });
  res.json({ message: 'Book deleted successfully' });
});

app.listen(3000, () => console.log('Server is running on http://localhost:3000'));