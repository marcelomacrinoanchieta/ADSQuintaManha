import { useState } from 'react'
import CartaoProduto from './CartaoProduto'

const produtos = [
    { id: 1, nome: 'Notebook', preco: 3200, disponivel: true },
    { id: 2, nome: 'Mouse', preco: 89.9, disponivel: true },
    { id: 3, nome: 'Teclado Mecânico', preco: 350, disponivel: false },
    { id: 4, nome: 'Monitor 24"', preco: 899, disponivel: true },
    { id: 5, nome: 'Headset', preco: 240, disponivel: false },
]

export default function FiltroBusca() {
    const [busca, setBusca] = useState('')

    const produtosFiltrados = produtos.filter((produto) =>
        produto.nome.toLowerCase().includes(busca.toLowerCase())
    )

    return (
        <div>
            <input
                type="text"
                className="input-busca"
                placeholder="Buscar produto..."
                value={busca}
                onChange={(evento) => setBusca(evento.target.value)}
            />

            <div className="grade-produtos">
                {produtosFiltrados.map((produto) => (
                    <CartaoProduto
                        key={produto.id}
                        nome={produto.nome}
                        preco={produto.preco}
                        disponivel={produto.disponivel}
                    />
                ))}
            </div>
        </div>
    )
}
