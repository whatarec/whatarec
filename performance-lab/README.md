# SQL Performance Lab — MVP

## Incluído
- Página HTML com análise SQL e prática de problemas.
- Cinco exercícios de SQL.
- Revisão por OpenAI, Claude/Anthropic ou Gemini.
- Comparação de medições informadas pelo usuário.
- Chaves de API somente no servidor; sem dependências npm externas.

## Rodar localmente
Requer Node.js 18+.
1. Configure uma variável de ambiente com a chave do provedor escolhido.
2. `node server.js`
3. Abra http://localhost:8787

macOS/Linux: `export OPENAI_API_KEY="sua-chave" && node server.js`
PowerShell: `$env:OPENAI_API_KEY="sua-chave"; node server.js`

Outras chaves: ANTHROPIC_API_KEY ou GEMINI_API_KEY. Modelos podem ser configurados com OPENAI_MODEL, ANTHROPIC_MODEL e GEMINI_MODEL. PORT opcional (padrão 8787). Em produção, defina ALLOWED_ORIGIN.

## Limites funcionais
O URL é enviado ao modelo como texto, mas o servidor não o visita nem faz scraping (proteção contra SSRF). Esta versão não conecta a banco nem executa SQL. A IA sugere casos de teste; não os executa. Métricas só são calculadas a partir dos valores inseridos pelo usuário. Para análise de runtime, cole EXPLAIN/EXPLAIN ANALYZE real.

## Segurança e LGPD
Não envie dados pessoais, credenciais, dumps de produção ou segredos. Use dados sintéticos e schema anonimizado. O conteúdo enviado é processado pelo provedor escolhido e fica sujeito aos termos e retenção da sua conta. O servidor não persiste prompts/respostas, mas o host pode manter logs técnicos. Para produção: HTTPS, autenticação, gestão de acesso, retenção/exclusão, logs sem payload, contratos com operadores e avaliação de transferência internacional. Isto não é certificação de conformidade LGPD.

Execução real de queries exigirá sandbox isolado, banco descartável, usuário read-only, limites de CPU/memória/tempo, sem rede de saída e descarte automático.
