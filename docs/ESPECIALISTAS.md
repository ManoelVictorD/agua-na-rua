# Especialistas e vereditos do Água na Rua

Produto do tipo IoT, lote de 31/12/2026, row 4008 do Painel de Publicações, aprovado por Manoel em 31/12/2026 na retomada integral dos lotes nomeados.

## Dor e recorte

Temporais no Sul com chuva intensa e acumulados de 100 a 250 mm na virada (INMET, 29/12/2026) alagam rua e córrego sem sensor local avisando morador e comércio antes da água entrar.

IoT de alerta de alagamento local: sensor de nível ESP32 com firmware, telemetria MQTT, limiar por rua, tempo até o limiar, autonomia de bateria e painel de simulação para morador e comércio.

## Fatos deste documento

- Campos de entrada: nivelCm, taxaCmH, limiarCm, bateriaPct, tipoLocal.
- Fontes com data: chuva (2026-12-29); sensor (2026-12-31).
- Dados conferidos em 31/12/2026, válidos até 31/03/2027, com mecanismo que falha ao vencer.
- Número que a fonte não pública entra como não publicado ou como premissa declarada, nunca como zero inventado.
- Tudo roda localmente, sem conta, sem telemetria e sem pedir senha, CPF ou cartão.

## Arsenal aplicado: referencia, decisão e evidência

Arsenal e para aplicar, não para colecionar. Cada referência abaixo foi
estudada no arsenal de referências GitHub, incluindo a varredura de
31/12/2026 com 35 referências novas e a fila A108, e sustentou uma
decisão visível neste produto. Referência pertinente sem aplicação
reprova e corrige na mesma passada; superfície inexistente entra como
não aplicável nomeado, nunca por improbabilidade.

| Referencia estudada | Decisao que ela sustentou | Evidencia no produto |
|---|---|---|
| home-assistant/core (IoT) | Controle local e privacidade primeiro: sensor mede, alerta perto e não expoe a casa | firmware/agua-na-rua.ino com MQTT/TLS, watchdog e nenhum segredo compilado; docs/HARDWARE.md |
| nanopb/nanopb (A108, 2026-12-31) | Payload pequeno e tipado para enlace fraco: nivel, taxa, limiar e bateria num pacote so | payload MQTT montado em src/lib/core.js e conferido nos testes |
| prometheus/prometheus (Observabilidade) | Serie e limiar com alerta por faixa: verde, amarelo, laranja e vermelho com minutos até o limiar | alerta e autonomia calculados em src/lib/core.js; variação campo a campo nos testes |
| thanos-io/thanos (A108, 2026-12-31) | Retencao e frescor declarados: leitura velha não vira alerta atual | FRESCOR em src/lib/dados.js e teste de frescor que falha ao vencer |

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Vereditos por especialista ESP-01 a ESP-21 (correção 2026-12-31)

Referência, decisão e evidência por departamento, amarrados ao HEAD
publicado e ao CI ao vivo. Não aplicável só por superfície inexistente,
com o motivo na própria linha.

| Especialista | Disciplina | Veredito | Evidência ou motivo |
|---|---|---|---|
| ESP-01 | Produto e requisitos | PASSA | dor e recorte de alerta local de alagamento com sensor ESP32, telemetria MQTT e limiar por rua no README, com fonte e data |
| ESP-02 | Arquitetura de software | PASSA | núcleo testável em src/lib/core.js separado da interface src/ui.js |
| ESP-03 | UX, UI e design system | PASSA | identidade própria: painel de simulação por rua com medidor de nível, tokens versionados no CSS |
| ESP-04 | Front-end | PASSA | renderização sem HTML dinâmico inseguro, CSP declarada e estados completos |
| ESP-05 | Back-end e API | N/A | sem servidor nem API pública: superfície inexistente, o cálculo roda no aparelho |
| ESP-06 | Dados e BI | PASSA | contrato dos dados (nivelCm, taxaCmH, limiarCm, bateriaPct e tipoLocal) com fonte, validade e frescor conferido |
| ESP-07 | Mobile e PWA | PASSA | responsivo conferido em celular, tablet e desktop no gate visual |
| ESP-08 | Desktop | N/A | sem aplicativo desktop empacotado: superfície inexistente |
| ESP-09 | IoT e embarcados | PASSA | firmware com watchdog, MQTT com TLS e nenhum segredo compilado |
| ESP-10 | Cloud, DevOps e SRE | PASSA | workflows fixados por SHA, Pages, monitoramento e rollback exercitado |
| ESP-11 | Segurança ofensiva | PASSA | fuzz e casos hostis sobre src/lib/core.js, canário A49 plantado sem acesso à URL |
| ESP-12 | Segurança defensiva e AppSec | PASSA | THREAT-MODEL vivo, SAST, DAST e varredura de segredos no CI |
| ESP-13 | Privacidade, LGPD e governança de IA Aplicada | PASSA | sem coleta e sem envio de dado pessoal, PRIVACY.md declara o recorte |
| ESP-14 | QA e testes | PASSA | unidade em tests/produto.test.js, cobertura com limiar, mutação dirigida e regressão visual |
| ESP-15 | Performance | PASSA | orçamento de peso medido por script no CI, abaixo do teto declarado |
| ESP-16 | Acessibilidade | PASSA | axe sem critical nem serious, foco visível, alvo de toque e cores forçadas |
| ESP-17 | Código limpo e higiene | PASSA | lint e conferência de tipos no CI, sem TODO órfão nem monolito |
| ESP-18 | Documentação e DX | PASSA | README, arquitetura, ameaças, especialistas, runbook e incidente no repo |
| ESP-19 | Release e supply chain | PASSA | SBOM, Dependabot com cooldown e actions fixadas por SHA com lock |
| ESP-20 | Observabilidade e incidente | PASSA | monitoramento do Pages, security.txt, runbook específico e SLO declarado |
| ESP-21 | Dados, ML e IA Aplicada | N/A | sem modelo nem inferência: regras determinísticas, superfície de ML inexistente |

## Especialistas de 2027-01-02, ESP-08 a ESP-14 pela A208

HEAD base: dfe2f2cfab24ac96329b928c191464040072d42c. O sensor de rua foi conferido do nivel em
centimetros ao payload MQTT, passando por bateria e limiar do ponto
baixo.

- Desktop ESP-08: N/A nomeado. Nenhuma casca Electron; morador e
  comercio acompanham pela pagina e pelo aviso, sem download de
  aplicativo de mesa.
- IoT ESP-09: PASSA. Identidade unica do no de rua registrada em
  `docs/IDENTIFICADOR-DISPOSITIVO.md`: identificador logico por
  unidade, placa fisica com o mesmo codigo e inventario ligando os
  dois, sem derivar identidade do endereco de rede.
- SRE ESP-10: PASSA. Degradacao graciosa em `docs/SLO.md`: com
  bateria baixa ou enlace falhando, o no reduz a cadencia e manda
  resumo parcial sinalizado em vez de sumir em silencio.
- Ofensiva ESP-11: N/A nomeado. Telemetria usa credencial MQTT do
  aparelho; nao existe login de pessoa nem cookie para fixacao.
- AppSec ESP-12: PASSA. `docs/REUSO-SOFTWARE.md` inventaria o que
  veio de terceiro, do Vite ao TLS do firmware, com configuracao
  segura e data de conferencia.
- LGPD ESP-13: PASSA. Nivel da rua ligado a endereco e rotina de
  morador e comercio pede avaliacao do artigo 44, registrada em
  `docs/SEGURANCA-ESPERADA-ART44.md` por operacao.
- QA ESP-14: PASSA. Teste de cobertura de instrucoes sobre
  `nivelAlerta`, `minutosAteLimiar` e `validarEntrada`, com inventario.

## ESP-15 a ESP-21 (2027-01-02)

Passada de aplicacao das sete praticas da fila de elevacao sobre o
HEAD base 43d215e667c1111e6563c7b6af1fca9a97c86dd1. Matriz da celula
por celula, com N/A nomeado pela superficie buscada no codigo:

- ESP-15: N/A. A pagina do sensor nao mostra fotografia nem desenho de
  conteudo; os PNG sao icone, captura de loja e baseline de teste.
- ESP-16: PASSA. Titulo unico e descritivo do aviso de agua na rua;
  nivel de alerta e endereco monitorado nao aparecem no titulo.
- ESP-17: PASSA. O registro do service worker deixou de engolir a
  falha em silencio e passou a declarar o motivo no lugar; check-links
  justificado e as capturas comentadas de sw.js e navegador.mjs foram
  relidas sem mudanca de comportamento.
- ESP-18: PASSA. .env.example novo lista APP_URL, BASE_URL e
  CHROMIUM_EXECUTABLE, alem de CI e GITHUB_TOKEN da plataforma, sem
  valor real; protecao de .env acrescentada ao .gitignore.
- ESP-19: PASSA. dependency-review restrito a pull_request, com
  fail-on-severity high e action por SHA completo no ci.yml relido.
- ESP-20: PASSA. docs/SLO.md ganhou o criterio de chamado para alerta
  que para de chegar com a rua enchendo.
- ESP-21: N/A. Nivel de alerta e minutos ate o limiar sao conta
  deterministica sobre a leitura do sensor; sem modelo treinado.
