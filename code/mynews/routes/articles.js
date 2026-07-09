const express = require('express')
var articles = require('../controllers/articles')

var router = express.Router()

router.get('/:id', articles.getArticle)
router.get('/', articles.getArticles)

module.exports = router