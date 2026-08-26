export default function CartaoProduto({ nome, preco, disponivel }) {
    const precoFormatado = preco.toLocaleString('pt-BR', {
        style: 'currency',
        currency: 'BRL',
    })

    return(
        <article className="card">
            <div className="linha" style={({justifyContent: 'space-between'})}>
                <strong>{nome}</strong>
                {!disponivel && <span className="badge">Esgotado</span>}
            </div>
            <p style={{ margin: '8px 0 0', fontSize:20, color: 'var(--azul)'}}>
                {precoFormatado}
            </p>
        </article>
    )
}