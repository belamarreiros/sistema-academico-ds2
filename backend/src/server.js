import "dotenv/config";
import app from "./app.js";
import pool from "./database/connection.js";

const PORTA = Number(process.env.PORT || 3000);

async function iniciarServidor() {
  try {
    const conexao = await pool.getConnection();

    console.log("Conexão com MySQL realizada com sucesso.");

    conexao.release();

    app.listen(PORTA, () => {
      console.log(`Servidor disponível em http://localhost:${PORTA}`);
    });
  } catch (erro) {
    console.error("Erro ao conectar com o MySQL:", erro.message);
    process.exit(1);
  }
}

iniciarServidor();
