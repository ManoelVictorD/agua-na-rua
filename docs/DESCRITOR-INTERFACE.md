# Descritor de interface do Água na Rua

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

```json
{
  "nome": "agua-na-rua",
  "tipo_interface": "IoT",
  "secoes": ["medidor-topo", "formulario", "resultado", "salvos", "fontes"],
  "header_nav": "marca-esquerda",
  "cards": {"geometria": "medidor-nivel", "raio": "12px", "sombra": "nenhuma", "colunas": 3},
  "tipografia": {"display": "'Liberation Sans', Arial, sans-serif", "corpo": "Liberation Sans", "escala": "1.2"},
  "espacamento": {"ritmo": "16px", "container": "980px"},
  "grafico": "barra-nivel",
  "rolagem": "pagina-unica"
}
```

## Verificação

Os gates do repositório cobrem lint, design, código morto, links, tipos, testes com coverage, fuzz, build, console silencioso, axe, regressão visual, performance, segredos, SAST e dependências. O resultado de cada rodada fica no CI do HEAD publicado e no log do lote.

## Limite honesto

Este documento descreve o recorte entregue e não promete o que a ferramenta não faz. Quando uma superfície não existe neste tipo de produto, ela é declarada como não aplicável pela ausência da superfície, nunca por improbabilidade.
