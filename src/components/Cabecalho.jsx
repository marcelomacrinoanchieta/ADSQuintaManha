// Um componente é uma função que retorna JSX
// O nome SEMPRE começa com letra maiuscula

export default function Cabecalho({ titulo, subtitulo }) {
    return (
        <header className="app-header"> 
            <h1>{titulo}</h1>
            <h2>{subtitulo}</h2>
        </header>
    )
}