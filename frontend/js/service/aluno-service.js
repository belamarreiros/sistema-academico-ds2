const AlunoService = {
  URL_API: "http://localhost:3000/api/alunos",

  async processarResposta(resposta) {
    let resultado;

    try {
      resultado = await resposta.json();
    } catch (erro) {
      throw new Error("O servidor retornou uma resposta inválida.");
    }

    if (!resposta.ok) {
      throw new Error(
        resultado.mensagem || "Não foi possível concluir a operação.",
      );
    }

    return resultado;
  },

  async requisitar(url, opcoes = {}) {
    let resposta;

    try {
      resposta = await fetch(url, opcoes);
    } catch (erro) {
      throw new Error("Não foi possível conectar ao servidor.");
    }

    return AlunoService.processarResposta(resposta);
  },

  async listar() {
    return AlunoService.requisitar(AlunoService.URL_API, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });
  },

  async buscarPorId(id) {
    return AlunoService.requisitar(`${AlunoService.URL_API}/${id}`, {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });
  },

  async cadastrar(aluno) {
    return AlunoService.requisitar(AlunoService.URL_API, {
      method: "POST",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(aluno),
    });
  },

  async atualizar(id, aluno) {
    return AlunoService.requisitar(`${AlunoService.URL_API}/${id}`, {
      method: "PUT",
      headers: {
        Accept: "application/json",
        "Content-Type": "application/json",
      },
      body: JSON.stringify(aluno),
    });
  },

  async excluir(id) {
    return AlunoService.requisitar(`${AlunoService.URL_API}/${id}`, {
      method: "DELETE",
      headers: {
        Accept: "application/json",
      },
    });
  },
};
