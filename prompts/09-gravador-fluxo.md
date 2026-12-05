# Projeto 09 — Gravador de Fluxo → Skill

**Pasta:** `gravador-fluxo/` · **Pilar:** Construir · **Tamanho:** 🔴

## Missão
A pessoa faz uma tarefa uma vez no navegador, narrando em voz alta, e a ferramenta transforma isso numa skill reutilizável: passos, pontos de decisão e o que conferir. É ensinar a IA mostrando, sem precisar saber escrever prompt.

## Para quem
Quem repete processos no navegador (cadastros, relatórios, conferências) e quer delegar para um agente.

## Deve ter
1. **Extensão Chrome (Manifest V3):**
   - Botão iniciar/parar com **indicador de gravação sempre visível** na página.
   - Registra: URL, cliques (seletor + texto visível do elemento), digitação em campos (com máscara), navegação, rolagem relevante.
   - Narração opcional pelo microfone, com permissão explícita do navegador.
   - Tela de revisão antes de exportar: a pessoa vê cada passo e pode apagar ou editar.
   - Exporta `gravacao.json` (+ áudio, se houver).
2. **Conversor CLI:** `gravador converter gravacao.json` → transcreve a narração (escolha uma opção e registre em "Decisões") e usa a Claude API para gerar `SKILL.md` no formato oficial de Agent Skills (confira a documentação), com passos numerados, decisões ("se aparecer X, faça Y") e verificações finais.
3. A skill gerada passa pelo validador do projeto 08 (se ele existir; senão, implemente uma checagem mínima de formato).

## Requisito
O conversor precisa da Claude API. A extensão funciona sem chave.

## Fora do escopo
- Reproduzir a gravação automaticamente (isso é trabalho do agente que usar a skill).

## Critérios de aceite sugeridos
- Campos de senha, cartão, CPF e campos com `autocomplete` sensível **nunca** são gravados; só aparece `[CAMPO PROTEGIDO]` (testes automatizados com uma página de exemplo).
- Nada é enviado para fora do computador pela extensão (verifique que ela não faz requisições de rede).
- Uma gravação de exemplo em `fixtures/` vira um `SKILL.md` válido.
- A tela de revisão permite apagar um passo e a exportação reflete isso (teste).

## Cuidados
- Privacidade acima de tudo. Na dúvida se um campo é sensível, mascare.
- A extensão não grava em abas onde não foi ativada.

## Fatias sugeridas
1. Formato `gravacao.json` + página de teste + máscara de campos sensíveis.
2. Extensão: gravação de cliques, digitação e navegação.
3. Tela de revisão e exportação.
4. Narração por áudio.
5. Conversor para `SKILL.md`.
