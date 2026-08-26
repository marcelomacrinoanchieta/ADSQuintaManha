import useLarguraJanela from '../hooks/useLarguraJanela'

export default function InfoJanela() {
    const largura = useLarguraJanela()
    const layout = largura >= 768 ? 'desktop' : 'mobile'

    return (
        <p className="info-janela">
            Largura da janela: <strong>{largura}px</strong> — layout {layout}
        </p>
    )
}
