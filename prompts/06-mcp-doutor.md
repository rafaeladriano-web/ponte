# Projeto 06 — MCP Doutor

**Pasta:** `mcp-doutor/` · **Pilar:** Entrar · **Roteiro:** Meses 4–6 · **Tamanho:** 🟡

## Missão
Tirar a maior barreira de quem não é programador: instalar e configurar servidores MCP. O MCP Doutor detecta o ambiente, instala o que falta, escreve a configuração sem erro, testa a conexão e explica cada problema em português simples.

## Para quem
Pessoas que usam o app Claude para desktop e travam diante de JSON, caminhos de pasta e versões do Node.

## Deve ter
1. **CLI** executável com `npx mcp-doutor`:
   - `diagnosticar` → sistema operacional, versão do Node e do npm, local do arquivo de configuração do app Claude, JSON válido ou não, servidores configurados e se cada um responde.
   - `instalar <nome>` → instala um servidor do catálogo e adiciona à configuração.
   - `remover <nome>` e `listar`.
   - `consertar` → aplica correções conhecidas, sempre mostrando o que vai mudar e pedindo confirmação.
2. **Local da configuração por sistema** (Windows, macOS, Linux): confirme na documentação oficial atual; não presuma (Lei 4).
3. **Backup obrigatório:** antes de qualquer escrita, copia a configuração para `arquivo.backup-AAAAMMDD-HHMMSS`. Comando `restaurar`.
4. **Catálogo** em `catalogo/*.yaml`: nome, descrição em português, comando de instalação, variáveis necessárias (com explicação de onde conseguir cada uma), link da documentação.
5. **Teste de conexão real:** inicia o servidor, faz o handshake MCP e lista as ferramentas, com timeout.
6. **Dicionário de erros** `erros.yaml`: padrão de erro → explicação simples → correção (ex.: caminho com espaço, Node antigo, JSON com vírgula sobrando, variável faltando, permissão negada).
7. Fatia final: **interface gráfica** simples (avalie Tauri ou Electron e registre a decisão) com os mesmos comandos em botões.

## Fora do escopo
- Hospedar servidores MCP remotos. Loja de MCPs com pagamento.

## Critérios de aceite sugeridos
- Nunca escreve sem backup (teste que falha se a escrita acontecer sem o backup existir).
- 10 cenários de erro em `fixtures/` com a mensagem esperada; todos passam.
- CI roda os testes em Windows, macOS e Linux.
- `diagnosticar` numa máquina sem app Claude instalado dá uma mensagem útil, não um erro técnico.
- Teste de conexão com um servidor MCP de exemplo incluído no projeto.

## Cuidados
- Nunca exiba chaves e tokens completos no terminal; mostre só os 4 últimos caracteres.
- Só instale pacotes do catálogo ou indicados explicitamente pela pessoa, sempre mostrando o comando antes.

## Fatias sugeridas
1. `diagnosticar` (somente leitura) + detecção por sistema.
2. Backup, `restaurar` e escrita segura da configuração.
3. Catálogo + `instalar`/`remover`/`listar`.
4. Teste de conexão + dicionário de erros + `consertar`.
5. Interface gráfica.
