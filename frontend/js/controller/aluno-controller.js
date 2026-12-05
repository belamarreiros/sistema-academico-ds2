const AlunoController = {
  idEmEdicao: null,

  async iniciar() {
    AlunoView.inicializar();

    AlunoView.configurarFormulario((evento) => AlunoController.salvar(evento));

    AlunoView.configurarAcoes(
      (id) => AlunoController.editar(id),
      (id) => AlunoController.excluir(id),
      () => AlunoController.cancelarEdicao(),
    );

    AlunoView.exibirMensagem("Carregando alunos...", "informacao");

    try {
      await AlunoController.atualizarVisualizacao();

      AlunoView.exibirMensagem("Alunos carregados com sucesso.", "sucesso");
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    }
  },

  async salvar(evento) {
    evento.preventDefault();

    const dadosInformados = AlunoView.lerDados();

    const validacao = AlunoModel.validar(dadosInformados);

    if (!validacao.sucesso) {
      AlunoView.exibirMensagem(validacao.mensagem, "erro");
      return;
    }

    AlunoView.alterarEstadoFormulario(true);

    try {
      if (AlunoController.idEmEdicao !== null) {
        await AlunoService.atualizar(
          AlunoController.idEmEdicao,
          validacao.dados,
        );

        AlunoController.idEmEdicao = null;

        AlunoView.limparFormulario();

        await AlunoController.atualizarVisualizacao();

        AlunoView.exibirMensagem("Aluno atualizado com sucesso.", "sucesso");
      } else {
        await AlunoService.cadastrar(validacao.dados);

        AlunoView.limparFormulario();

        await AlunoController.atualizarVisualizacao();

        AlunoView.exibirMensagem("Aluno cadastrado com sucesso.", "sucesso");
      }
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    } finally {
      AlunoView.alterarEstadoFormulario(false);

      AlunoView.elementos.botaoSalvar.textContent =
        AlunoController.idEmEdicao !== null
          ? "Atualizar aluno"
          : "Cadastrar aluno";
    }
  },

  async editar(id) {
    try {
      const aluno = await AlunoService.buscarPorId(id);

      AlunoController.idEmEdicao = Number(id);

      AlunoView.preencherFormulario(aluno);

      AlunoView.exibirMensagem(
        "Edite os dados do aluno e clique em Atualizar aluno.",
        "informacao",
      );
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    }
  },

  async excluir(id) {
    const confirmar = window.confirm(
      "Tem certeza de que deseja excluir este aluno?",
    );

    if (!confirmar) return;

    try {
      await AlunoService.excluir(id);

      if (AlunoController.idEmEdicao === Number(id)) {
        AlunoController.idEmEdicao = null;
        AlunoView.limparFormulario();
      }

      await AlunoController.atualizarVisualizacao();

      AlunoView.exibirMensagem("Aluno excluído com sucesso.", "sucesso");
    } catch (erro) {
      AlunoView.exibirMensagem(erro.message, "erro");
    }
  },

  cancelarEdicao() {
    AlunoController.idEmEdicao = null;

    AlunoView.limparFormulario();

    AlunoView.exibirMensagem("Edição cancelada.", "informacao");
  },

  async atualizarVisualizacao() {
    const alunos = await AlunoService.listar();

    AlunoView.exibirLista(alunos);

    AlunoView.exibirJSON(alunos);
  },
};

AlunoController.iniciar();
