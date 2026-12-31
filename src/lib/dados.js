// dados.js - fatos, fontes e validade do Água na Rua.
// Cada regra carrega fonte e data. O campo validoAte e a marca de
// frescor: o teste de frescor FALHA quando a data passa, obrigando
// reconferir as fontes. Número que a fonte não pública não e
// inventado: entra como não publicado ou como premissa declarada.

export const APP = 'agua-na-rua';
export const NOME = "Água na Rua";
export const FRESCOR = {
  atualizadoEm: '2026-12-31',
  validoAte: '2027-03-31',
};
export const CAMPOS = [
  {
    "nome": "nivelCm",
    "rotulo": "Nível atual da água em cm",
    "tipo": "numero",
    "passo": "0.1"
  },
  {
    "nome": "taxaCmH",
    "rotulo": "Taxa de subida em cm por hora",
    "tipo": "numero",
    "passo": "0.1"
  },
  {
    "nome": "limiarCm",
    "rotulo": "Limiar de alerta em cm",
    "tipo": "numero"
  },
  {
    "nome": "bateriaPct",
    "rotulo": "Bateria do sensor em percentual",
    "tipo": "numero"
  },
  {
    "nome": "tipoLocal",
    "rotulo": "Local monitorado",
    "tipo": "select",
    "opcoes": [
      {
        "valor": "rua",
        "rotulo": "Rua"
      },
      {
        "valor": "comercio",
        "rotulo": "Comércio"
      },
      {
        "valor": "casa",
        "rotulo": "Casa"
      },
      {
        "valor": "corrego",
        "rotulo": "Córrego"
      }
    ]
  }
];
export const EXEMPLO = {
  "nivelCm": 32,
  "taxaCmH": 9,
  "limiarCm": 40,
  "bateriaPct": 76,
  "tipoLocal": "rua"
};
export const REGRAS = {
  "chuva": {
    "fonte": "INMET (28 e 29/12/2026): Região Sul com os maiores acumulados do país entre 28/12/2026 e 04/01/2027, de 100 a 200 mm em áreas do Rio Grande do Sul e de Santa Catarina e pontos perto de 250 mm no noroeste gaúcho",
    "dataFonte": "2026-12-29"
  },
  "sensor": {
    "fonte": "Projeto deste repositório (31/12/2026): sensor ultrassônico em ESP32, MQTT sobre TLS com credencial por aparelho, watchdog, atualização assinada e telemetria mínima sem dado pessoal",
    "dataFonte": "2026-12-31"
  }
};
