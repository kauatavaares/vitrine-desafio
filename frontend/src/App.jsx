import { useState, useEffect } from 'react'
import axios from 'axios'
import './App.css'

function App() {
  const [produtos, setProdutos] = useState([])

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/products/')
      .then(response => {
        setProdutos(response.data)
      })
      .catch(error => {
        console.log("Erro ao buscar produtos:", error)
      })
  }, [])

  return (
    <div className="app-container">
      <h1>Minha Vitrine</h1>
      <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
        {produtos.map(produto => (
          <div key={produto.id} style={{ border: '1px solid #ccc', padding: '10px', borderRadius: '8px' }}>
            <img src={produto.imagem} alt={produto.nome} width="200" style={{ borderRadius: '4px' }} />
            <h2>{produto.nome}</h2>
            <p style={{ fontWeight: 'bold', color: 'green' }}>R$ {produto.preco}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

export default App