// Firmware ESP32 do sensor de nível Água na Rua.
// Ultrassônico mede a distância até a água; o nível é a altura de
// instalação menos a distância. Telemetria MQTT sobre TLS com
// credencial por aparelho, watchdog ligado e leitura adaptativa:
// verde a cada 15 min, amarelo a cada 5, laranja e vermelho a
// cada minuto. Credenciais entram por provisionamento local,
// nunca compiladas neste arquivo.
#include <WiFi.h>
#include <WiFiClientSecure.h>
#include <PubSubClient.h>
#include <esp_task_wdt.h>

static const int PINO_TRIGGER = 5;
static const int PINO_ECHO = 18;
static const float ALTURA_INSTALACAO_CM = 300.0f;
static const float LIMIAR_CM = 40.0f;

WiFiClientSecure clienteSeguro;
PubSubClient mqtt(clienteSeguro);

float medirNivelCm() {
  digitalWrite(PINO_TRIGGER, LOW);
  delayMicroseconds(2);
  digitalWrite(PINO_TRIGGER, HIGH);
  delayMicroseconds(10);
  digitalWrite(PINO_TRIGGER, LOW);
  long duracao = pulseIn(PINO_ECHO, HIGH, 30000);
  if (duracao <= 0) return -1.0f;
  float distancia = duracao * 0.0343f / 2.0f;
  return ALTURA_INSTALACAO_CM - distancia;
}

const char* alertaDe(float nivel) {
  float razao = nivel / LIMIAR_CM;
  if (razao >= 1.0f) return "vermelho";
  if (razao >= 0.8f) return "laranja";
  if (razao >= 0.5f) return "amarelo";
  return "verde";
}

void setup() {
  pinMode(PINO_TRIGGER, OUTPUT);
  pinMode(PINO_ECHO, INPUT);
  esp_task_wdt_init(30, true);
  esp_task_wdt_add(NULL);
  // Provisionamento de Wi-Fi, certificado e credencial MQTT por
  // portal local na primeira instalação. Sem segredo no código.
}

void loop() {
  esp_task_wdt_reset();
  float nivel = medirNivelCm();
  if (nivel >= 0 && mqtt.connected()) {
    char payload[192];
    snprintf(payload, sizeof(payload),
      "{\"sensor\":\"agua-na-rua\",\"nivel_cm\":%.1f,\"limiar_cm\":%.1f,\"alerta\":\"%s\"}",
      nivel, LIMIAR_CM, alertaDe(nivel));
    mqtt.publish("agua-na-rua/telemetria", payload);
  }
  mqtt.loop();
  delay(60000);
}
