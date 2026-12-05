const AlunoView = {
  elementos: {},

  inicializar() {
    AlunoView.elementos.formulario = document.querySelector("#form-aluno");
    AlunoView.elementos.ra = document.querySelector("#ra");
    AlunoView.elementos.nome = document.querySelector("#nome");
    AlunoView.elementos.email = document.querySelector("#email");
    AlunoView.elementos.curso = document.querySelector("#curso");
    AlunoView.elementos.turma = document.querySelector("#turma");
    AlunoView.elementos.mensagem = document.querySelector("#mensagem");
    AlunoView.elementos.corpoTabela = document.querySelector(
      "#corpo-tabela-alunos",
    );
    AlunoView.elementos.saidaJson = document.querySelector("#saida-json");
    AlunoView.elementos.botaoSalvar = document.querySelector("#botao-salvar");
    AlunoView.elementos.botaoCancelar =
      document.querySelector("#botao-cancelar");
  },

  configurarFormulario(aoEnviar) {
    AlunoView.elementos.formulario.addEventListener("submit", aoEnviar);
  },

  configurarAcoes(aoEditar, aoExcluir, aoCancelar) {
    AlunoView.elementos.corpoTabela.addEventListener("click", (evento) => {
      const botao = evento.target.closest("button");

      if (!botao) return;

      const id = botao.dataset.id;

      if (botao.classList.contains("botao-editar")) {
        aoEditar(id);
      }

      if (botao.classList.contains("botao-excluir")) {
        aoExcluir(id);
      }
    });

    AlunoView.elementos.botaoCancelar.addEventListener("click", aoCancelar);
  },

  lerDados() {
    return {
      ra: AlunoView.elementos.ra.value,
      nome: AlunoView.elementos.nome.value,
      email: AlunoView.elementos.email.value,
      curso: AlunoView.elementos.curso.value,
      turma: AlunoView.elementos.turma.value,
    };
  },

  preencherFormulario(aluno) {
    AlunoView.elementos.ra.value = aluno.ra;
    AlunoView.elementos.nome.value = aluno.nome;
    AlunoView.elementos.email.value = aluno.email;
    AlunoView.elementos.curso.value = aluno.curso;
    AlunoView.elementos.turma.value = aluno.turma;

    AlunoView.elementos.botaoSalvar.textContent = "Atualizar aluno";
    AlunoView.elementos.botaoCancelar.hidden = false;

    AlunoView.elementos.ra.focus();
  },

  configurarModoCadastro() {
    AlunoView.elementos.formulario.reset();

    AlunoView.elementos.botaoSalvar.textContent = "Cadastrar aluno";
    AlunoView.elementos.botaoCancelar.hidden = true;
  },

  exibirMensagem(mensagem, tipo) {
    AlunoView.elementos.mensagem.textContent = mensagem;
    AlunoView.elementos.mensagem.className = `mensagem ${tipo}`;
  },

  criarCelula(valor) {
    const celula = document.createElement("td");
    celula.textContent = valor ?? "";
    return celula;
  },

  criarBotao(texto, classe, id) {
    const botao = document.createElement("button");

    botao.type = "button";
    botao.textContent = texto;
    botao.className = classe;
    botao.dataset.id = id;

    return botao;
  },

  exibirLista(alunos) {
    AlunoView.elementos.corpoTabela.innerHTML = "";

    if (alunos.length === 0) {
      const linha = document.createElement("tr");
      const celula = document.createElement("td");

      celula.colSpan = 8;
      celula.textContent = "Nenhum aluno foi cadastrado.";

      linha.appendChild(celula);
      AlunoView.elementos.corpoTabela.appendChild(linha);

      return;
    }

    alunos.forEach((aluno) => {
      const linha = document.createElement("tr");

      linha.appendChild(AlunoView.criarCelula(aluno.id));
      linha.appendChild(AlunoView.criarCelula(aluno.ra));
      linha.appendChild(AlunoView.criarCelula(aluno.nome));
      linha.appendChild(AlunoView.criarCelula(aluno.email));
      linha.appendChild(AlunoView.criarCelula(aluno.curso));
      linha.appendChild(AlunoView.criarCelula(aluno.turma));
      linha.appendChild(AlunoView.criarCelula(aluno.ativo ? "Sim" : "Não"));

      const celulaAcoes = document.createElement("td");

      celulaAcoes.appendChild(
        AlunoView.criarBotao("Editar", "botao-editar", aluno.id),
      );

      celulaAcoes.appendChild(
        AlunoView.criarBotao("Excluir", "botao-excluir", aluno.id),
      );

      linha.appendChild(celulaAcoes);

      AlunoView.elementos.corpoTabela.appendChild(linha);
    });
  },

  exibirJSON(alunos) {
    AlunoView.elementos.saidaJson.textContent = JSON.stringify(alunos, null, 2);
  },

  limparFormulario() {
    AlunoView.elementos.formulario.reset();
    AlunoView.configurarModoCadastro();
    AlunoView.elementos.ra.focus();
  },

  alterarEstadoFormulario(processando) {
    AlunoView.elementos.botaoSalvar.disabled = processando;
    AlunoView.elementos.botaoCancelar.disabled = processando;

    if (processando) {
      AlunoView.elementos.botaoSalvar.textContent = "Processando...";
    }
  },
};
