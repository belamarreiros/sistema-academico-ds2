const AlunoModel = {
  normalizarTexto(valor) {
    if (valor === null || valor === undefined) {
      return "";
    }

    return String(valor).trim();
  },

  validarEmail(email) {
    return email.includes("@") && email.includes(".");
  },

  validarDados(dados) {
    const aluno = {
      ra: AlunoModel.normalizarTexto(dados?.ra),
      nome: AlunoModel.normalizarTexto(dados?.nome),
      email: AlunoModel.normalizarTexto(dados?.email),
      curso: AlunoModel.normalizarTexto(dados?.curso),
      turma: AlunoModel.normalizarTexto(dados?.turma),
    };

    if (
      aluno.ra === "" ||
      aluno.nome === "" ||
      aluno.email === "" ||
      aluno.curso === "" ||
      aluno.turma === ""
    ) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Todos os campos são obrigatórios.",
      };
    }

    if (!AlunoModel.validarEmail(aluno.email)) {
      return {
        sucesso: false,
        status: 400,
        mensagem: "Informe um e-mail válido.",
      };
    }

    return {
      sucesso: true,
      dados: aluno,
    };
  },
};

export default AlunoModel;
