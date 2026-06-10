import { useEffect, useState } from "react";
import { get, del } from "../servicos/api";

function PaginaPlanoLista() {
    const [dados, setDados] = useState([]);
    const listar = async () => {
        try {
            const resposta = await get('plano');
            setDados(resposta);

        } catch (error) {
            alert("Erro ao listar: " + error);
        }
    }

    const excluir = async (id) => {
        if (!window.confirm('Deseja excluir este plano?')) {
            return;
        }
        try {
            const resposta = await del('plano/' + id);
            if (resposta === 1) {

                alert('Plano excluído com sucesso.');
                listar();
            }
            else {
                alert('Plano não excluído.');
            }

        } catch (error) {
            alert('Erro ao excluir: ' + error);
        }
    }

    useEffect(() => {
        listar();
    }, []);

    return (
        <div className="container my-5">
            <div className="card shadow">
                <div className="card-header d-flex justify-content-between">
                    <h4>Planos Cadastrados</h4>
                    <a
                        href="/plano"
                        className="btn btn-success">Novo Plano</a>
                </div>
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Nome</th>
                                <th>Valor</th>
                                <th>Duração (Meses)</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dados.map((d) => (
                                <tr key={d.idplano}>
                                    <td>{d.idplano}</td>
                                    <td>{d.nome}</td>
                                    <td>R$ {d.valor}</td>
                                    <td>{d.duracaomeses}</td>
                                    <td>
                                        <a
                                            href={'/plano/' + d.idplano}
                                            className="btn btn-warning btn-sm me-2">Editar</a>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => excluir(d.idplano)}>Excluir</button>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}

export default PaginaPlanoLista;