# Software de terceiro reaproveitado, ESP-12, 2027-01-02

Base: HEAD dfe2f2cfab24ac96329b928c191464040072d42c.

Em uso: Vite, Vitest com cobertura, Stryker para mutacao, axe-core,
jsdom, knip, pixelmatch, playwright-core, pngjs e TypeScript em
desenvolvimento; no firmware, pilha ESP32 e MQTT sobre TLS
consagradas, com credencial por aparelho. Runtime da pagina: zero
dependencia. O que e proprio e por que: nivel de alerta, minutos ate
o limiar e autonomia de bateria sao regra do produto, pequena e
testada, sem biblioteca equivalente. Procedencia: SBOM, Dependabot
com cooldown, overrides de minimatch e qs registrados no package.json
e actions fixadas por SHA com lock. Configuracao segura: lockfile
versionado e revisao de dependencia. Conferencia: 2027-01-02.
Reavaliar se a telemetria passar a carregar imagem ou localizacao
fina, mudanca substancial de uso.
