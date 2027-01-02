# Artigo 44 da LGPD no sensor de rua, 2027-01-02

HEAD base: dfe2f2cfab24ac96329b928c191464040072d42c. Avaliacao por operacao da seguranca que morador e
comercio podem esperar do alerta de alagamento.

- Telemetria de nivel ligada a endereco: esperado nao expor rotina
  nem imovel vazio. Entregue: payload minimo sem nome e sem imagem,
  MQTT sobre TLS e credencial por aparelho.
- Alerta ao morador: esperado aviso integro e no prazo, porque
  atraso vira perda material. Entregue: limiar calibrado, bateria
  monitorada e degradacao sinalizada em docs/SLO.md.
- Historico de alagamento do ponto: esperado acesso restrito a quem
  mantem o no. Entregue: registro local e exportacao so por quem usa,
  sem servidor proprio coletando.
- Revisao datada: 2027-01-02. Tecnica nova disponivel ou mudanca de
  risco reabre esta avaliacao; lacuna entre esperado e entregue ganha
  destino nomeado, nunca silencio.
