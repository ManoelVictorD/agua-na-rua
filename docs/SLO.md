# Objetivos de serviço do Água na Rua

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

## Modo degradado do no de rua, 2027-01-02

Gatilho: bateria abaixo de vinte por cento, enlace MQTT falhando ou
nivel subindo mais rapido que a cadencia normal. Reducao: cadencia
menor fora do alerta, resumo parcial com nivel, taxa e bateria quando
o enlace volta, e alerta local preservado mesmo sem rede. Limite
aceito: resumo atrasado e sinalizado com horario da leitura, nunca
apresentado como tempo real. Sinalizacao: payload declara bateria e
minutos ate o limiar, e a pagina mostra o atraso. Exercicio:
simulador nos quatro niveis de alerta cobre a reducao; retorno a
cadencia cheia com bateria trocada e enlace estavel. A degradacao
corta trabalho do no, nao gera rajada de retransmissao.

## Quando chamar uma pessoa (ESP-20, 2027-01-02)

Chama uma pessoa quando o nivel sobe e o aviso para de chegar, seja
por sensor mudo, pagina que nao atualiza ou alerta que nao dispara
no limiar declarado, porque agua na rua vira agua dentro de casa em
minutos e o morador confia no silencio como sinal de rua seca.
Leitura atrasada com o atraso mostrado na tela espera a proxima
rodada sem acordar ninguem.
