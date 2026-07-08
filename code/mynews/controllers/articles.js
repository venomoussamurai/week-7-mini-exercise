

const getArticle = (req, res) => {
    res.render('articles.ejs', {'foo': 42})
}

module.exports =  { getArticle }
