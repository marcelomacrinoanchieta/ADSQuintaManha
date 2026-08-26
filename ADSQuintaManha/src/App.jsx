import Botao from "./components/Botao";
import Cabecalho from "./components/Cabecalho"
import Secao from "./components/Secao";
import Contador from "./components/Contador";
import Relogio from "./components/Relogio";
import FiltroBusca from "./components/FiltroBusca";
import InfoJanela from "./components/InfoJanela";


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
    
        <Botao aoClicar={() => alert('Olá do React!')}>Primário</Botao>
        <Botao variante="amarelo" aoClicar={() => alert('Anchieta')}>Amarelo</Botao>
        <Botao variante="contorno" aoClicar={() => alert('Contorno')}>Contorno</Botao>

      </Secao>

      <Secao titulo = "2. Estado com useState"
        descricao = "Cada clique atualiza o estado e o React redesenha o número">
        <Contador inicial={0}/>
      </Secao>

      <Secao titulo ="3. Efeitos com useEffect"
        descricao = "O relogio usa um setInterval criado dentro de um useEffect com limpeza">
          <Relogio />
      </Secao>

      <Secao titulo="4. Listas e input controlado"
        descricao="Digite para filtrar. A lista é estado derivado, recalculada a cada tecla.">
          <FiltroBusca />
      </Secao>

      <Secao titulo="5. Hook customizado"
        descricao="useLarguraJanela encapsula a lógica de redimensionamento e é reutilizável.">
          <InfoJanela />
      </Secao>
    </div>
  )
}