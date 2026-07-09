const articles = require('../models/articles')

const getArticle = (req, res) => {
    const id = req.params.id;
    res.json(articles.getArticle(id))
}

const getArticles = (req, res) => {
    res.json(articles.getArticles())
}

module.exports =  { getArticle, getArticles }
