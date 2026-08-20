import { useState, useEffect } from "react";

export default function Relogio() {
    const [ agora, setAgora ] = useState(new Date())

    useEffect(() => {
        const id = setInterval(
            () => setAgora (new Date()), 1000
        )
        return () => clearInterval(id)
    },[])
return <div className="relogio">
    {agora.toLocaleDateString('pt-BR')} - {agora.toLocaleTimeString('pt-BR')}</div>
}