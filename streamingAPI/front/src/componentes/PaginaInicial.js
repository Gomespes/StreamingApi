function PaginaInicial() {
    return (
        <div className="container mt-5">
            <div className="card shadow">
                <div className="card-body">
                    <h1 className="text-primary">Sistema de Streaming</h1>

                    <hr/>

                    <p>Sistema para gerenciamento de planos e assinaturas.</p>

                    <div className="mt-4">
                        <a
                            href="/planos"
                            className="btn btn-primary me-2">
                            Gerenciar Planos</a>

                        <a
                            href="/assinaturas"
                            className="btn btn-success">
                            Gerenciar Assinaturas</a>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaInicial;