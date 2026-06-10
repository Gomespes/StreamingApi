import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get, post, put } from "../servicos/api";

function PaginaAssinaturaCadastro() {
    const navegador = useNavigate();
    const { id } = useParams();
    const [nomecliente, setNomeCliente] = useState('');
    const [idplano, setIdPlano] = useState('');
    const [planos, setPlanos] = useState([]);

    const voltar = () => {
        navegador('/assinaturas');
    }

    const carregarPlanos = async () => {
        try {
            const resposta = await get('plano');
            setPlanos(resposta);

        } catch (error) {
            alert('Erro ao carregar planos: ' + error);
        }
    }

    const inserir = async () => {
        const objeto = {
            nomecliente,
            idplano
        };

        try {
            await post('assinatura', objeto);
            alert('Assinatura cadastrada com sucesso.');
            voltar();

        } catch (error) {
            alert('Erro ao inserir: ' + error);
        }
    }

    const alterar = async () => {
        const objeto = {
            nomecliente,
            idplano
        };

        try {
            await put('assinatura/' + id, objeto);
            alert('Assinatura alterada com sucesso.');
            voltar();

        } catch (error) {
            alert('Erro ao alterar: ' + error);
        }
    }

    const salvar = () => {
        if (id) {
            alterar();
        }
        else {
            inserir();
        }
    }

    useEffect(() => {
        const carregarDados = async () => {
            await carregarPlanos();

            if (id) {
                try {
                    const resposta = await get('assinatura/' + id);

                    setNomeCliente(resposta.nomecliente);
                    setIdPlano(resposta.idplano);

                } catch (error) {
                    alert('Erro ao carregar assinatura.');
                }
            }
        }

        carregarDados();

    }, [id]);

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="card shadow border-0">
                        <div className="card-header bg-success text-white py-3">
                            <h5 className="mb-0">
                                {id
                                    ? 'Editar Assinatura'
                                    : 'Nova Assinatura'}
                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="mb-3">
                                <label className="form-label fw-bold">
                                    Nome do Cliente</label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={nomecliente}
                                    onChange={(e) =>
                                        setNomeCliente(e.target.value)
                                    }/>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">Plano</label>

                                <select
                                    className="form-select"
                                    value={idplano}
                                    onChange={(e) =>
                                        setIdPlano(e.target.value)
                                    }>
                                    <option value="">
                                        Selecione um plano</option>

                                    {planos.map((p) => (
                                        <option
                                            key={p.idplano}
                                            value={p.idplano}>
                                            {p.nome} - R$ {p.valor}
                                        </option>
                                    ))}
                                </select>
                            </div>

                            <hr/>

                            <div className="d-flex justify-content-between">
                                <button
                                    className="btn btn-secondary"
                                    onClick={voltar}>Voltar</button>

                                <button
                                    className="btn btn-success"
                                    onClick={salvar}>Salvar</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaAssinaturaCadastro;