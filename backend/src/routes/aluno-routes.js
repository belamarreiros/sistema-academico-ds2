import express from "express";
import AlunoController from "../controller/aluno-controller.js";

const router = express.Router();

// Listar todos os alunos
router.get("/", AlunoController.listar);

// Buscar aluno pelo ID
router.get("/:id", AlunoController.buscarPorId);

// Cadastrar aluno
router.post("/", AlunoController.cadastrar);

// Atualizar aluno
router.put("/:id", AlunoController.atualizar);

// Excluir aluno
router.delete("/:id", AlunoController.excluir);

export default router;
