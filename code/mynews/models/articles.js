const articles = [
   {
        id: 1,
        title: 'My cake',
        author: 'John Doe',
        published: 'February 11, 2024',
        content: 'Lorem ipsum'
    },
    {
        id: 2,
        title: 'Not my cake',
        author: 'Not John Doe',
        published: 'Not February 11, 2024',
        content: 'Not Lorem ipsum'
    }
]

const getArticle = (id) => {
    return articles.filter((article) => article.id == id)[0]
}

const getArticles = () => articles

const addArticle = (title, author, published, content) => {
    articles.push({
        id: articles.length + 1,
        title: title,
        author: author,
        published: published,
        content: content
    })
}

const deleteArticle = (id) => {
    const index = articles.findIndex(item => item.id == id)
    articles.splice(index, 1)
}

const updateArticle = (id, title, author, published, content) => {
    const article = articles.find(item => item.id == id)
    if (!article) return null
    article.title = title
    article.author = author
    article.published = published
    article.content = content
    return article
}

module.exports = { getArticle, getArticles, addArticle, deleteArticle, updateArticle }
