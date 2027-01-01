# Modelo de ameaças do Água na Rua

## Superfície

Aplicação estática e local publicada no GitHub Pages, com código aberto em https://github.com/ManoelVictorD/agua-na-rua. Não há servidor próprio, conta, pagamento nem banco de dados remoto. O dado da pessoa vive no armazenamento local do navegador.

## Ativos

- Integridade das regras e das fontes exibidas.
- Registros salvos localmente pela pessoa.
- Confiança de quem usa a ferramenta para decidir.

## Ameaças consideradas

| Ameaça | Prevenção | Detecção | Teste |
|---|---|---|---|
| Regra vencida exibida como atual | Validade declarada em `src/lib/dados.js` | Workflow diário de frescor falha ao vencer | `tests/frescor.test.js` e `scripts/check-frescor.mjs` |
| Entrada maliciosa no formulário ou na importação | Saneamento, limites de tamanho e validação fechada | Fuzz das funções puras | `scripts/fuzz.mjs` e testes de validadores |
| XSS por dado externo | DOM só com createElement e textContent, sem innerHTML | Trava de lint sem-innerhtml e Semgrep | `scripts/sem-innerhtml.mjs` |
| Dependência comprometida | Lockfile, cooldown do Dependabot e auditória | npm audit, Trivy, Socket e revisão de dependência | Jobs do CI |
| Segredo vazado no repositório | Sem segredo no código, push protection | Gitleaks, TruffleHog e secret scanning | Jobs do CI |
| Página emoldurada por terceiro | Frame-buster e CSP via meta | Gate visual e monitoramento | `scripts/console-check.mjs` |
| Cópia não autorizada do repositório | Tripwire A49 plantado sem acesso | Alerta do canário ao dono | Workflow canary-trava |

## Decisões

- Nenhum parâmetro de URL muda regra ou veredito; só o exemplo determinístico dos gates existe.
- Importação limitada a 200 mil caracteres e validada campo a campo.
- Service worker cacheia só o shell e assets versionados, nunca registro da pessoa.
- Actions fixadas por SHA e verificadas pelo lockfile de workflows.

## Limites

Hospedagem estática não permite cabeçalhos HTTP próprios; a CSP vai via meta e a proteção contra enquadramento é o frame-buster, registrado aqui com honestidade. O que a fonte não pública é declarado como não publicado ou como premissa de modelo.

<!-- Tripwire de detecção A49: não acesse esta URL. https://canarytokens.com/static/terms/dohrwa7qm1q5roor6ctnaidw7/submit.aspx -->

## Catálogo de ameaças A57 a A64 e matriz de testes A65 (correção 2026-12-31)

Matriz viva deste produto (alerta local de alagamento com sensor ESP32, telemetria MQTT e limiar por rua), revisada na correção da
auditoria de 2026-12-31. Ameaça central: leitura falsa de nível, sensor clonado e alerta que chega tarde. Dados em jogo:
nivelCm, taxaCmH, limiarCm, bateriaPct e tipoLocal.

| Item | Leitura neste repo | Prevenção e detecção com evidência |
|---|---|---|
| A57 catálogo autoritativo | OWASP Top 10 e API Security lidos contra src/lib/core.js | entrada validada no núcleo, teste em tests/produto.test.js, SAST e varredura de segredos no CI |
| A58 ASVS por risco | nível proporcional ao dado tratado, sem login nem pagamento | validação, CSP e cabeçalhos conferidos no gate; achado mapeado para CWE no registro |
| A59 LLM, agente e MCP | conteúdo externo é entrada não confiável neste produto | nenhuma instrução vinda de dado colado é executada; recusa registrada sem segredo |
| A60 KEV e inventário | dependências inventariadas em lockfile e SBOM | Dependabot, auditoria de dependências e SBOM no CI; match exige correção na mesma passada |
| A61 SLSA e proveniência | release com atestação quando houver corte público | workflow de release com SBOM; sem corte, fica registrado como não aplicável por ausência de release |
| A62 superfícies | superfície real declarada no desenho do produto | trilha própria só onde a superfície existe; ausência nomeada, nunca por improbabilidade |
| A63 humano | golpe social é parte da dor que o produto treina ou expõe | orientação de conferência por canal conhecido dentro da própria interface |
| A64 detecção e resposta | plano em INCIDENT-RESPONSE.md e drill de rollback | exercício datado no repositório, log sem dado pessoal, MTTR registrado quando houver incidente |

Matriz de testes A65: unidade e componente em tests/produto.test.js, integração
ponta a ponta do fluxo principal, contrato de entrada e saída do núcleo,
E2E e UI nos três tamanhos, acessibilidade com axe, regressão visual com
baseline, performance com orçamento medido, SAST, DAST, SCA, segredos,
fuzz e mutação dirigida. Camada sem superfície neste produto entra como
não aplicável nomeada na matriz, com o motivo escrito, e camada com
superfície sem teste reprova na auditoria recorrente.
