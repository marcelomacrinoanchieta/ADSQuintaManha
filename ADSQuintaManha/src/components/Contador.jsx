import { useState } from 'react'
import Botao from './Botao'

export default function Contador({ inicial = 0}) {
    const [ contagem, setContagem ] = useState(inicial)
    return (
        <div className='linha'>
            <Botao variante = "contorno" 
            aoClicar={(
            ) => setContagem(contagem - 1)}> - </Botao>
            <span className="contador-valor">{contagem}</span>
            <Botao aoClicar={() => setContagem(contagem + 1)}>
                +
            </Botao>
            <Botao variante="amarelo" 
                aoClicar={()=>setContagem(inicial)}>Zerar
            </Botao>
        </div>
    )
}