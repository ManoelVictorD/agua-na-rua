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
