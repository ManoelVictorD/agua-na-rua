# Operação do Água na Rua

Quem mantém o sensor da rua usa este roteiro quando o painel discorda
da água na calçada. O produto junta firmware ESP32, telemetria MQTT e
o painel de simulação publicado; cada parte falha de um jeito próprio.

## Subir uma versão nova do painel

O painel sai pelo workflow de Pages a partir da branch principal.
Antes de publicar, rode `npm run build` e `npm test` na raiz e confira
o medidor de nível com o exemplo de chuva forte. Firmware não sobe por
Pages: ele é gravado no aparelho a partir de `firmware/`, com a
credencial do broker fora do código, e a troca fica anotada com a data
e o número do sensor.

## Sinais de que está saudável

O monitoramento horário abre a página publicada e procura o título do
painel. No aparelho, saúde é leitura chegando no intervalo esperado,
bateria acima do piso declarado e limiar da rua igual ao configurado.
Se a telemetria parar e o painel continuar no ar, o defeito é do
sensor ou do broker, não da página.

## Quando o alerta não vem

Diagnóstico em ordem: a rua passou do limiar de verdade ou foi só
poça? O sensor mede distância até a água, então galho e lixo debaixo
dele fingem nível alto. Depois confira energia, sinal de rede do
aparelho e se o tópico MQTT do sensor é o mesmo que o painel assina.
Erro de leitura fora da faixa é descartado pelo validador em
`src/lib/validators.js` e aparece como ausência, nunca como zero.

## Voltar atrás sem perder a rua

Rollback do painel é republicar o commit anterior pelo Pages, sem
tocar no firmware. Rollback de firmware é regravar a versão anterior
guardada junto do aparelho e confirmar a primeira leitura depois da
troca. Limiar errado não se corrige com rollback: ajusta-se o limiar
da rua e registra-se o motivo, porque rua que alaga cedo tem limiar
menor que rua alta.

## Quem chamar e o que registrar

O mantenedor do repositório recebe o relato pelo canal privado de
segurança quando houver dado de morador envolvido, e por issue comum
quando for só leitura errada. Todo episódio anota rua, horário da
chuva, nível medido, limiar vigente e o que a calçada mostrou, para o
próximo ajuste nascer de fato e não de memória.
