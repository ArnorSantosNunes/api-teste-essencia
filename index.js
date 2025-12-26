const express = require('express')
const cors = require('cors')

const app = express()

app.use(cors())
app.use(express.json())

// 🔹 Dados (simples e claros)
const produtos = [
  {
    id: 1,
    titulo: 'Hambúrguer Artesanal',
    descricao: 'Hambúrguer artesanal com carne 180g e queijo',
    preco: 29.9,
    img: 'https://images.unsplash.com/photo-1550547660-d9450f859349'
  },
  {
    id: 2,
    titulo: 'Pizza Italiana',
    descricao: 'Pizza feita no forno a lenha, massa artesanal',
    preco: 49.9,
    img: 'https://images.unsplash.com/photo-1601924638867-3ec3c1c6eaa0'
  }
]

// 🔹 Rota principal
app.get('/', (req, res) => {
  res.json({ status: 'API rodando 🚀' })
})

// 🔹 Buscar todos os produtos
app.get('/produtos', (req, res) => {
  res.json(produtos)
})

// 🔹 Buscar produto por ID
app.get('/produtos/:id', (req, res) => {
  const produto = produtos.find((p) => p.id === Number(req.params.id))

  if (!produto) {
    return res.status(404).json({ mensagem: 'Produto não encontrado' })
  }

  res.json(produto)
})

// 🔹 Porta
const PORT = process.env.PORT || 3000
app.listen(PORT, () => {
  console.log(`✅ API rodando na porta ${PORT}`)
})
