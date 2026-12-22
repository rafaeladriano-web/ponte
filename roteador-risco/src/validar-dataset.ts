import { caminhoCategoriasPadrao } from "./caminho.js";
import { carregarCategorias, ErroDataset } from "./schema.js";

try {
  const categorias = carregarCategorias(caminhoCategoriasPadrao());
  console.log(
    `✅ dados/categorias.json válido — ${categorias.length} categorias.`,
  );
} catch (erro) {
  if (erro instanceof ErroDataset) {
    console.error(`❌ ${erro.message}`);
    process.exit(1);
  }
  throw erro;
}
