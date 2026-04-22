const express = require('express');
const app = express();
const port = 3000;


//db
const books = [
  { id: 1, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald' },
  { id: 2, title: 'To Kill a Mockingbird', author: 'Harper Lee' },
  { id: 3, title: '1984', author: 'George Orwell' }
];

//Middleware to parse JSON bodies
app.use(express.json());


app.get('/books', (req, res) => {
  res.json(books);
})

app.get('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid book id' })
  }

  const book = books.find((e) => e.id === id);

  if (!book) {
    res.status(400).json({ error: `Book not found on ${id}` })
  }

  return res.json(book);
})

app.post('/books', (req, res) => {
  const { title, author } = req.body;

  if (!title || !author) {
    res.status(400).json({ error: 'Title and author are required' })
  }

  const id = books.length + 1;

  const book = { id, title, author };
  books.push(book);
  return res.status(201).json(book);
});

app.delete('/books/:id', (req, res) => {
  const id = parseInt(req.params.id);

  if (isNaN(id)) {
    res.status(400).json({ error: 'Invalid book id' })
  } else {
    const index = books.findIndex((e) => e.id === id);    
    if (index === -1) {
      res.status(400).json({ error: `Book not found on ${id}` })
    } else {
      books.splice(index, 1);
      res.status(204).send("Book deleted successfully");
    }
    }




});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});


// const express = require('express');
// const { parse } = require('node:path');
// const app = express();
// const port = 8000;

// // database create:

// const books = [
//   {id:1, title:'The Great Gatsby', author:'F. Scott Fitzgerald'},
//   {id:2, title:'To Kill a Mockingbird', author:'Harper Lee'},
//   {id:3, title:'1984', author:'George Orwell'}  
// ]

// //middleware to parse json bodies

// app.use(express.json());
// app.use(express.text());

// //route to get all books

// app.get('/books', (req,res)=>{
//   res.json(books);
// })

// //element gets with specific id
// app.get('/books/:id', (req,res)=>{
//   const id = parseInt(req.params.id);

//   if(isNaN(id)){
//     res.status(400).json({message: 'Invalid id format'});
//   }else{
//     const book = books.find((e) => e.id === id);

//     if(!book){
//       res.status(400).json({message: `Book not found on ${id}`})
//     }else{
//       res.json(book); 
//     }
//   }
// })


// //POST method to add new book
// app.post('/books', (req,res)=>{
//   const {title,author} = req.body;

//   if(!title || title === '' || !author || author === ''){
//     res.status(400).json({message: 'Title and author are required'})
//   }

//   else{
//     const id = books.length +1;
//     const book = {id, title, author};
//     books.push(book);
//     res.status(201).json(book);
//   }
// })

// //Delete method to delete book with specific id
// app.delete('/books/:id', (req,res)=>{
//   const id = parseInt(req.params.id);

//   if(isNaN(id)){
//     res.status(400).json({message: 'Invalid id format'});
//   }else{
//     const index = books.findIndex((e) => e.id === id);

//     if(index<0){
//       res.status(400).json({message: `Book not found on ${id}`})
//     }else{
//       books.splice(index, 1);
//       res.status(204).json({message: "Book deleted successfully"});
//     }
//   }
// })



// app.listen(port, () => {
//   console.log(`Server is running on http://localhost:${port}`);
// });