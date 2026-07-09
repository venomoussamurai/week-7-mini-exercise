const articles = require('../models/articles')

const getArticle = (req, res) => {
    const id = req.params.id;
    res.json(articles.getArticle(id))
}

const getArticles = (req, res) => {
    res.json(articles.getArticles())
}

const addArticle = (req, res) => {
    const { title, author, published, content } = req.body
    articles.addArticle(title, author, published, content)
    res.status(201).end()
}

module.exports =  { getArticle, getArticles, addArticle }
