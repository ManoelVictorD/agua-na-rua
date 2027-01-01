# Auditoria especializada do Água na Rua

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

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.

## Reauditoria corretiva de 2026-12-31 (AUD-01 a AUD-09)

Veredito vigente por auditor, com evidência da disciplina, após a correção da auditoria recorrente das 22:40. Linha posterior supera leitura anterior.

- AUD-01 design e personalidade: PASSA. Identidade de painel de rua com medidor de nível e tokens próprios em `src/styles.css`, folha de contato conferida contra os irmãos do lote sem arquétipo repetido e sem paleta da consultoria.
- AUD-02 layout visual: PASSA. Screenshot desktop, tablet e celular olhados com rubrica de overflow e corte, baselines em `tests/visual/` e gate visual reprovando divergência acima do limite.
- AUD-03 UX e navegação: PASSA. Percurso exercido nos três tamanhos: simular chuva, ajustar limiar da rua e ler tempo até o limiar, com estados de carregando, vazio e erro e alvo de toque de 44 px.
- AUD-04 acessibilidade e performance: PASSA. Axe sem critical nem serious no gate, contraste conferido, cores forçadas ativas no CSS e orçamento de peso medido em `scripts/performance-budget.mjs`.
- AUD-05 front-end e código: PASSA. Console zero no console-check, sem innerHTML dinâmico, lint, tipos e código morto conferidos no CI, validador de entrada em `src/lib/validators.js` com teste de controle.
- AUD-08 arsenal e referências: PASSA. Cadeia referência, decisão e evidência em `docs/ARSENAL-APLICADO.md`, com home-assistant/core sustentando controle local do sensor e evidência no firmware.
- AUD-09 cético independente: PASSA. Segunda verificação refez testes e gate, tentou refutar o veredito do limiar com leitura fora de faixa e conferiu o canário presente sem acessar a URL.
