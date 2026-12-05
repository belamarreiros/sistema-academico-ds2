import AlunoModel from "../model/aluno-model.js";
import AlunoRepository from "../repository/aluno-repository.js";

const AlunoService = {
  async listar() {
    return await AlunoRepository.listar();
  },

  async buscarPorId(id) {
    const numeroId = Number(id);

    if (!Number.isInteger(numeroId) || numeroId <= 0) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "ID inválido.",
      };
    }

    const aluno = await AlunoRepository.buscarPorId(numeroId);

    if (!aluno) {
      return {
        sucesso: false,
        status: 404,
        mensagem: "Aluno não encontrado.",
      };
    }

    return {
      sucesso: true,
      aluno,
    };
  },

  async cadastrar(dados) {
    const validacao = AlunoModel.validarDados(dados);

    if (!validacao.sucesso) {
      return validacao;
    }

    const existente = await AlunoRepository.buscarPorRa(validacao.dados.ra);

    if (existente) {
      return {
        sucesso: false,
        status: 409,
        mensagem: "Já existe um aluno cadastrado com esse RA.",
      };
    }

    const aluno = await AlunoRepository.cadastrar(validacao.dados);

    return {
      sucesso: true,
      status: 201,
      aluno,
    };
  },

  async atualizar(id, dados) {
    const numeroId = Number(id);

    if (!Number.isInteger(numeroId) || numeroId <= 0) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "ID inválido.",
      };
    }

    const existente = await AlunoRepository.buscarPorId(numeroId);

    if (!existente) {
      return {
        sucesso: false,
        status: 404,
        mensagem: "Aluno não encontrado.",
      };
    }

    const validacao = AlunoModel.validarDados(dados);

    if (!validacao.sucesso) {
      return validacao;
    }

    const alunoComMesmoRa = await AlunoRepository.buscarPorRa(
      validacao.dados.ra,
    );

    if (alunoComMesmoRa && Number(alunoComMesmoRa.id) !== numeroId) {
      return {
        sucesso: false,
        status: 409,
        mensagem: "Esse RA já está cadastrado para outro aluno.",
      };
    }

    const aluno = await AlunoRepository.atualizar(numeroId, validacao.dados);

    return {
      sucesso: true,
      status: 200,
      aluno,
    };
  },

  async excluir(id) {
    const numeroId = Number(id);

    if (!Number.isInteger(numeroId) || numeroId <= 0) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "ID inválido.",
      };
    }

    const excluido = await AlunoRepository.excluir(numeroId);

    if (!excluido) {
      return {
        sucesso: false,
        status: 404,
        mensagem: "Aluno não encontrado.",
      };
    }

    return {
      sucesso: true,
      status: 200,
      mensagem: "Aluno excluído com sucesso.",
    };
  },
};

export default AlunoService;
