// api/routes/tarefasRoutes.js
const express = require('express');
const router = express.Router();
const {
  criarTarefa,
  listarTarefas,
  obterTarefa,
  atualizarTarefa,
  deletarTarefa
} = require('../controllers/tarefasController');

router.post('/', criarTarefa);
router.get('/', listarTarefas);
router.get('/:objectId', obterTarefa);
router.put('/:objectId', atualizarTarefa);
router.delete('/:objectId', deletarTarefa);

module.exports = router;