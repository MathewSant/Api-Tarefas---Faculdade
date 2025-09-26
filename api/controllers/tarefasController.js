// api/controllers/tarefasController.js
const { v4: uuidv4 } = require('uuid');
const Tarefa = require('../models/Tarefa');

let tarefas = [];

// POST /tarefas
const criarTarefa = (req, res) => {
  const { descricao, concluida } = req.body;

  if (!descricao || typeof descricao !== 'string' || descricao.trim() === '') {
    return res.status(400).json({ error: 'Descrição é obrigatória e deve ser uma string não vazia.' });
  }

  const novaTarefa = new Tarefa(descricao.trim(), concluida || false);
  const objectId = uuidv4();

  tarefas.push({ objectId, ...novaTarefa });

  res.status(201).json({ objectId, ...novaTarefa });
};

// GET /tarefas
const listarTarefas = (req, res) => {
  res.json(tarefas);
};

// GET /tarefas/:objectId
const obterTarefa = (req, res) => {
  const { objectId } = req.params;
  const tarefa = tarefas.find(t => t.objectId === objectId);

  if (!tarefa) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  res.json(tarefa);
};

// PUT /tarefas/:objectId
const atualizarTarefa = (req, res) => {
  const { objectId } = req.params;
  const { descricao, concluida } = req.body;

  const index = tarefas.findIndex(t => t.objectId === objectId);

  if (index === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  if (descricao !== undefined) {
    if (typeof descricao !== 'string' || descricao.trim() === '') {
      return res.status(400).json({ error: 'Descrição deve ser uma string não vazia.' });
    }
    tarefas[index].descricao = descricao.trim();
  }

  if (concluida !== undefined) {
    tarefas[index].concluida = Boolean(concluida);
  }

  tarefas[index].updatedAt = new Date().toISOString();

  res.json(tarefas[index]);
};

// DELETE /tarefas/:objectId
const deletarTarefa = (req, res) => {
  const { objectId } = req.params;
  const index = tarefas.findIndex(t => t.objectId === objectId);

  if (index === -1) {
    return res.status(404).json({ error: 'Tarefa não encontrada.' });
  }

  tarefas.splice(index, 1);
  res.status(204).send();
};

module.exports = {
  criarTarefa,
  listarTarefas,
  obterTarefa,
  atualizarTarefa,
  deletarTarefa
};