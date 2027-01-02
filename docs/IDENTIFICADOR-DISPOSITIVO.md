# Identidade unica do no de rua, ESP-09, 2027-01-02

HEAD base: dfe2f2cfab24ac96329b928c191464040072d42c. NISTIR 8259A, identificacao de dispositivo.

- Logico: cada no de rua recebe identificador proprio no
  provisionamento local, unico na frota e independente de IP, MAC de
  rede convidada ou nome do ponto baixo.
- Fisico: placa externa no poste ou na caixa do sensor com o mesmo
  codigo, legivel para a equipe autorizada sem abrir o equipamento.
- Inventario: vinculo entre codigo logico, placa fisica, rua e
  limiar calibrado, modelo, firmware e responsavel pela manutencao.
- Copia e reuso: credencial MQTT por aparelho amarrada ao
  identificador; codigo clonado em outro no e detectado por
  credencial que nao confere e por telemetria duplicada.
- Troca de placa ou de carcaça gera registro novo no inventario
  mantendo o historico do ponto; no sem identificacao nao e
  gerenciavel e nao publica alerta oficial ate regularizar.
