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

const deleteArticle = (req, res) => {
    const { id } = req.params
    articles.deleteArticle(id)
    res.status(204).end()
}

const updateArticle = (req, res) => {
    const { id } = req.params
    const { title, author, published, content } = req.body
    const updated = articles.updateArticle(id, title, author, published, content)
    if (!updated) return res.status(404).end()
    res.json(updated)
}

module.exports =  { getArticle, getArticles, addArticle, deleteArticle, updateArticle }
