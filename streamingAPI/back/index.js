import Express from "express";
import cors from "cors";
import banco from "./Banco.js";
import plano from "./controllers/PlanoController.js";
import assinatura from "./controllers/AssinaturaController.js";

try {
    await banco.authenticate();
    console.log('Banco conectado com sucesso.');
} catch (error) {
    console.error('Erro ao conectar com o banco de dados:', error);
}

const api = Express();

api.use(Express.json());
api.use(cors());

api.get('/teste', (req, res) => {
    res.send('Api funcionando');
});

// Plano
api.get('/plano', plano.listar);
api.get('/plano/:id', plano.selecionar);
api.post('/plano', plano.inserir);
api.put('/plano/:id', plano.alterar);
api.delete('/plano/:id', plano.excluir);

// Assinatura
api.get('/assinatura', assinatura.listar);
api.get('/assinatura/:id', assinatura.selecionar);
api.post('/assinatura', assinatura.inserir);
api.put('/assinatura/:id', assinatura.alterar);
api.delete('/assinatura/:id', assinatura.excluir);

api.listen(3000, () => {
    console.log('Api rodando na porta 3000...');
});