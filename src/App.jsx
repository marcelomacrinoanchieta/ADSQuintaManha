import Cabecalho from "./components/Cabecalho"
import Secao from "./components/Secao";


export default function App() { 
  return (
    <div className="app"> 
      <Cabecalho 
        titulo="Aula React — Componentes e Hooks" 
        subtitulo="Grupo Anchieta · Arquitetura orientada a componentes" 
      /> 

      <Secao 
      titulo="1. Componente com props"
      descricao="O mesmo Botao reutilizado com estilos diferentes."
      >

      </Secao>
      </div> 
  )
}