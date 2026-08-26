export default function Botao( { children, aoClicar, variante = 'primario' }) {
    const classe =
        variante === 'amarelo' ? 'btn amarelo'
        : variante === 'contorno' ? 'btn contorno'
        : 'btn'

    return (
        <button className={classe} onClick={aoClicar}>
            {children}
        </button>
    )
}