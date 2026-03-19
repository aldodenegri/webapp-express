const express = require("express");
const notFound = require('./middleware/notFoundMiddleware');
const errorMiddleware = require('./middleware/errorMiddleware.js');
console.log("notFound:", notFound);
console.log("errorMidd:", errorMiddleware);
const app = express();
const port = process.env.PORT;
const movieRouter = require('./routers/movies');
app.use('/movies',movieRouter);
app.use(express.json());
app.use(express.static('public'));

app.get('/', (req, res) => {
    res.send(`
    <h1>Benvenuto nel server</h1>
  `);
});

app.use(notFound);
app.use(errorMiddleware);
app.listen(port, () => {
    console.log(`server attivo su http://localhost:${port}`);
});