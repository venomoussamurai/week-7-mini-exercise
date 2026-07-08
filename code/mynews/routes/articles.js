const express = require('express')
var articles = require('../controllers/articles')

var router = express.Router()

router.get('/', articles.getArticle);

module.exports = router