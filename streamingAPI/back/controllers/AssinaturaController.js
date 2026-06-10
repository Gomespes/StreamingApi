import Assinatura from "../models/Assinatura.js";
import Plano from "../models/Plano.js";
import moment from "moment";

async function listar(req, res) {
    const dados = await Assinatura.findAll();
    return res.json(dados);
}

async function selecionar(req, res) {
    const id = req.params.id;
    const dados = await Assinatura.findByPk(id);
    return res.json(dados);
}

async function inserir(req, res) {
    const { nomecliente, idplano } = req.body;

    const plano = await Plano.findByPk(idplano);

    if (!plano) {
        return res.status(404).send("Plano não encontrado");
    }

    const datainicio = moment();
    const datafim = moment().add(plano.duracaomeses, 'months');

    const status = datafim.isAfter(moment()) ? "ATIVA" : "EXPIRADA";

    const dados = await Assinatura.create({
        nomecliente,
        datainicio: datainicio.format("YYYY-MM-DD"),
        datafim: datafim.format("YYYY-MM-DD"),
        status,
        idplano
    });

    return res.json(dados);
}

async function alterar(req, res) {
    const id = req.params.id;
    const { nomecliente, idplano } = req.body;

    const plano = await Plano.findByPk(idplano);

    const datainicio = moment();
    const datafim = moment().add(plano.duracaomeses, 'months');

    const status = datafim.isAfter(moment()) ? "ATIVA" : "EXPIRADA";

    const dados = await Assinatura.update({
        nomecliente,
        datainicio,
        datafim,
        status,
        idplano
    }, {
        where: { idassinatura: id }
    });

    return res.json(dados);
}

async function excluir(req, res) {
    const id = req.params.id;
    const dados = await Assinatura.destroy({
        where: { idassinatura: id }
    });

    return res.json(dados);
}

export default { listar, selecionar, inserir, alterar, excluir };