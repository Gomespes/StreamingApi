import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { get, post, put } from "../servicos/api";

function PaginaPlanoCadastro() {
    const navegador = useNavigate();
    const { id } = useParams();
    const [nome, setNome] = useState('');
    const [valor, setValor] = useState('');
    const [duracaomeses, setDuracaoMeses] = useState('');

    const voltar = () => {
        navegador('/planos');
    }

    const inserir = async () => {
        const objeto = {
            nome,
            valor,
            duracaomeses
        };

        try {
            await post('plano', objeto);
            alert('Plano cadastrado com sucesso.');
            voltar();

        } catch (error) {
            alert('Erro ao inserir: ' + error);
        }
    }

    const alterar = async () => {
        const objeto = {
            nome,
            valor,
            duracaomeses
        };

        try {
            await put('plano/' + id, objeto);
            alert('Plano alterado com sucesso.');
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
        const carregarPlano = async () => {
            if (!id) {
                return;
            }

            try {
                const resposta = await get('plano/' + id);
                setNome(resposta.nome);
                setValor(resposta.valor);
                setDuracaoMeses(resposta.duracaomeses);

            } catch (error) {
                alert('Erro ao carregar plano.');
            }
        }

        carregarPlano();

    }, [id]);

    return (
        <div className="container my-5">
            <div className="row justify-content-center">
                <div className="col-lg-6">
                    <div className="card shadow border-0">
                        <div className="card-header bg-primary text-white py-3">
                            <h5 className="mb-0">
                                {id
                                    ? 'Editar Plano'
                                    : 'Novo Plano'}

                            </h5>
                        </div>
                        <div className="card-body p-4">
                            <div className="mb-3">
                                <label className="form-label fw-bold">
                                    Nome
                                </label>
                                <input
                                    type="text"
                                    className="form-control"
                                    value={nome}
                                    onChange={(e) => setNome(e.target.value)}/>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">
                                    Valor
                                </label>
                                <input
                                    type="number"
                                    step="0.01"
                                    className="form-control"
                                    value={valor}
                                    onChange={(e) => setValor(e.target.value)}/>
                            </div>
                            <div className="mb-3">
                                <label className="form-label fw-bold">
                                    Duração (Meses)
                                </label>
                                <input
                                    type="number"
                                    className="form-control"
                                    value={duracaomeses}
                                    onChange={(e) => setDuracaoMeses(e.target.value)}/>
                            </div>

                            <hr/>

                            <div className="d-flex justify-content-between">
                                <button
                                    className="btn btn-secondary"
                                    onClick={voltar}>Voltar</button>

                                <button
                                    className="btn btn-primary"
                                    onClick={salvar}>Salvar</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default PaginaPlanoCadastro;