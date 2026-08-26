import { useState, useEffect } from 'react'

export default function useLarguraJanela() {
    const [largura, setLargura] = useState(window.innerWidth)

    useEffect(() => {
        function aoRedimensionar() {
            setLargura(window.innerWidth)
        }

        window.addEventListener('resize', aoRedimensionar)
        return () => window.removeEventListener('resize', aoRedimensionar)
    }, [])

    return largura
}
