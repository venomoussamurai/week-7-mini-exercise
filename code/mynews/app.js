const express = require('express')
var app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

const articles = require('./routes/articles');
app.use('/articles', articles);

app.set('view engine', 'ejs')

app.listen(8080)