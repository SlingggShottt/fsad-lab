const express = require('express');
const app = express();

app.use(express.static(__dirname));
app.use(express.urlencoded({ extended: true }));

const show = (method, { name, branch, semester }) => `
  <h2>Student Information (${method})</h2>
  <p>Name: <b>${name}</b></p>
  <p>Branch: <u>${branch}</u></p>
  <p>Semester: ${semester}</p>
  <br><a href="/">Go Back</a>`;

app.get('/submit-get', (req, res) => res.send(show('GET', req.query)));
app.post('/submit-post', (req, res) => res.send(show('POST', req.body)));

app.listen(8080, () => {
  console.log('Server is listening at http://localhost:8080');
  console.log('Open your browser and navigate to http://localhost:8080/index.html');
});