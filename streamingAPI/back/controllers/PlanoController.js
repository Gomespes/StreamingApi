import Plano from "../models/Plano.js";

async function listar(req, res) {
    const dados = await Plano.findAll();

    return res.json(dados);
}

async function selecionar(req, res) {
    const id = req.params.id;
    return res.json(await Plano.findByPk(id));
}

async function inserir(req, res) {
    return res.json(await Plano.create(req.body));
}

async function alterar(req, res) {
    const id = req.params.id;
    const { nome, valor, duracaomeses } = req.body;

    await Plano.update(
        {
            nome,
            valor,
            duracaomeses
        },
        {
            where: { idplano: id }
        }
    );

    const dados = await Plano.findByPk(id);

    return res.json(dados);
}

async function excluir(req, res) {
    const id = req.params.id;
    return res.json(await Plano.destroy({
        where: { idplano: id }
    }));
}

export default { listar, selecionar, inserir, alterar, excluir };