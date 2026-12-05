import pool from "../database/connection.js";

const AlunoRepository = {
  async listar() {
    const [linhas] = await pool.execute(
      "SELECT id, ra, nome, email, curso, turma, ativo FROM alunos ORDER BY id",
    );

    return linhas;
  },

  async buscarPorId(id) {
    const [linhas] = await pool.execute(
      "SELECT id, ra, nome, email, curso, turma, ativo FROM alunos WHERE id = ?",
      [id],
    );

    return linhas[0] || null;
  },

  async buscarPorRa(ra) {
    const [linhas] = await pool.execute(
      "SELECT id, ra, nome, email, curso, turma, ativo FROM alunos WHERE ra = ?",
      [ra],
    );

    return linhas[0] || null;
  },

  async cadastrar(aluno) {
    const [resultado] = await pool.execute(
      `INSERT INTO alunos (ra, nome, email, curso, turma, ativo)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [
        aluno.ra,
        aluno.nome,
        aluno.email,
        aluno.curso,
        aluno.turma,
        aluno.ativo ?? true,
      ],
    );

    return this.buscarPorId(resultado.insertId);
  },

  async atualizar(id, aluno) {
    const [resultado] = await pool.execute(
      `UPDATE alunos
       SET ra = ?, nome = ?, email = ?, curso = ?, turma = ?
       WHERE id = ?`,
      [aluno.ra, aluno.nome, aluno.email, aluno.curso, aluno.turma, id],
    );

    if (resultado.affectedRows === 0) {
      return null;
    }

    return this.buscarPorId(id);
  },

  async excluir(id) {
    const [resultado] = await pool.execute("DELETE FROM alunos WHERE id = ?", [
      id,
    ]);

    return resultado.affectedRows > 0;
  },
};

export default AlunoRepository;
