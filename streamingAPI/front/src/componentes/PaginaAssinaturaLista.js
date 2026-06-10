import { useEffect, useState } from "react";
import { get, del } from "../servicos/api";

function PaginaAssinaturaLista() {
    const [dados, setDados] = useState([]);
    const listar = async () => {

        try {
            const resposta = await get('assinatura');
            setDados(resposta);

        } catch (error) {
            alert('Erro ao listar: ' + error);
        }
    }

    const excluir = async (id) => {
        if (!window.confirm('Deseja excluir esta assinatura?')) {
            return;
        }

        try {
            const resposta = await del('assinatura/' + id);
            if (resposta === 1) {
                alert('Assinatura excluída.');
                listar();
            }
            else {
                alert('Registro não excluído.');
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
                    <h4>Assinaturas</h4>
                    <a
                        href="/assinatura"
                        className="btn btn-success">
                        Nova Assinatura</a>
                </div>
                <div className="card-body">
                    <table className="table table-hover">
                        <thead>
                            <tr>
                                <th>ID</th>
                                <th>Cliente</th>
                                <th>Início</th>
                                <th>Fim</th>
                                <th>Status</th>
                                <th>Plano</th>
                                <th>Ações</th>
                            </tr>
                        </thead>
                        <tbody>
                            {dados.map((d) => (
                                <tr key={d.idassinatura}>
                                    <td>{d.idassinatura}</td>
                                    <td>{d.nomecliente}</td>
                                    <td>{d.datainicio}</td>
                                    <td>{d.datafim}</td>
                                    <td>{d.status}</td>
                                    <td>{d.idplano}</td>
                                    <td>
                                        <a
                                            href={'/assinatura/' + d.idassinatura}
                                            className="btn btn-warning btn-sm me-2">
                                            Editar</a>

                                        <button
                                            className="btn btn-danger btn-sm"
                                            onClick={() => excluir(d.idassinatura)}>Excluir</button>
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

export default PaginaAssinaturaLista;