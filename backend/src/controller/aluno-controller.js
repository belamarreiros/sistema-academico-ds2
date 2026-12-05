import AlunoService from "../service/aluno-service.js";

const AlunoController = {
  async listar(req, res, next) {
    try {
      const alunos = await AlunoService.listar();

      return res.status(200).json(alunos);
    } catch (erro) {
      return next(erro);
    }
  },

  async buscarPorId(req, res, next) {
    try {
      const resultado = await AlunoService.buscarPorId(req.params.id);

      if (!resultado.sucesso) {
        return res.status(resultado.status).json({
          mensagem: resultado.mensagem,
        });
      }

      return res.status(200).json(resultado.aluno);
    } catch (erro) {
      return next(erro);
    }
  },

  async cadastrar(req, res, next) {
    try {
      const resultado = await AlunoService.cadastrar(req.body);

      if (!resultado.sucesso) {
        return res.status(resultado.status).json({
          mensagem: resultado.mensagem,
        });
      }

      return res.status(201).json(resultado.aluno);
    } catch (erro) {
      return next(erro);
    }
  },

  async atualizar(req, res, next) {
    try {
      const resultado = await AlunoService.atualizar(req.params.id, req.body);

      if (!resultado.sucesso) {
        return res.status(resultado.status).json({
          mensagem: resultado.mensagem,
        });
      }

      return res.status(200).json(resultado.aluno);
    } catch (erro) {
      return next(erro);
    }
  },

  async excluir(req, res, next) {
    try {
      const resultado = await AlunoService.excluir(req.params.id);

      if (!resultado.sucesso) {
        return res.status(resultado.status).json({
          mensagem: resultado.mensagem,
        });
      }

      return res.status(200).json({
        mensagem: resultado.mensagem,
      });
    } catch (erro) {
      return next(erro);
    }
  },
};

export default AlunoController;
