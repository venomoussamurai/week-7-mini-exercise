const articles = require('../models/articles')

const getArticle = (req, res) => {
    const id = 1;
    res.render('articles.ejs', {foo : articles.getArticle(id)})
}

module.exports =  { getArticle }
