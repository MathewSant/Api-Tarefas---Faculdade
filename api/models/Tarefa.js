// api/models/Tarefa.js
class Tarefa {
  constructor(descricao, concluida = false) {
    this.descricao = descricao;
    this.concluida = concluida;
    this.createdAt = new Date().toISOString();
  }
}

module.exports = Tarefa;