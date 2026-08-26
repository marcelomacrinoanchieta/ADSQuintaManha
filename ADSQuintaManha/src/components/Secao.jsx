export default function Secao( { titulo, descricao, children }) {
    return(
        <section className="secao">
            <h2>{titulo}</h2> 
            {descricao && <p className="descricao">{descricao}</p>}
            {children}
        </section>
    )
}