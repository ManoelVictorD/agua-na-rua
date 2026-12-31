
// core.js - regras puras e testaveis do produto. Sem DOM, sem rede,
// sem relogio escondido: a data de referência entra por parametro.
import { REGRAS } from './dados.js';

export function sinal(nivel, titulo, detalhe, regra) {
  const r = REGRAS[regra] || { fonte: 'Fonte não declarada', dataFonte: '2026-12-31' };
  return { nivel, titulo, detalhe, fonte: r.fonte, dataFonte: r.dataFonte };
}
export function parseData(v) {
  if (typeof v !== 'string') return null;
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(v.trim());
  if (!m) return null;
  const d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
  if (d.getUTCFullYear() !== +m[1] || d.getUTCMonth() !== +m[2] - 1 || d.getUTCDate() !== +m[3]) return null;
  return d;
}
export function isoData(d) { return d.toISOString().slice(0, 10); }
export function somarDias(iso, dias) {
  const d = parseData(iso); if (!d) return '';
  d.setUTCDate(d.getUTCDate() + dias); return isoData(d);
}
export function somarMeses(iso, meses) {
  const d = parseData(iso); if (!d) return '';
  const dia = d.getUTCDate();
  d.setUTCDate(1); d.setUTCMonth(d.getUTCMonth() + meses);
  const ultimo = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
  d.setUTCDate(Math.min(dia, ultimo)); return isoData(d);
}
export function diffDias(a, b) {
  const da = parseData(a); const db = parseData(b);
  if (!da || !db) return null;
  return Math.round((db.getTime() - da.getTime()) / 86400000);
}
export function formatarData(iso) {
  const d = parseData(iso); if (!d) return 'data não informada';
  const p = (n) => String(n).padStart(2, '0');
  return `${p(d.getUTCDate())}/${p(d.getUTCMonth() + 1)}/${d.getUTCFullYear()}`;
}
export function moeda(v) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}
export function numero(v, casas = 0) {
  const n = Number.isFinite(v) ? v : 0;
  return n.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas });
}
export function pct(v, casas = 1) { return `${numero(v, casas)}%`; }
export function limitar(v, min, max) { return Math.min(max, Math.max(min, v)); }
export function arredondar(v, casas = 2) {
  const f = 10 ** casas; return Math.round((Number.isFinite(v) ? v : 0) * f) / f;
}
export function resultadoBase(veredito, rotulo, titulo, resumo) {
  return { ok: true, veredito, rotulo, titulo, resumo, sinais: [], acoes: [],
    listaConferencia: [], roteiro: [], alertas: [], metricas: [], textoPronto: '' };
}
export function fechar(r) {
  r.contadores = {
    graves: r.sinais.filter((s) => s.nivel === 'grave').length,
    impeditivos: r.sinais.filter((s) => s.nivel === 'impeditivo').length,
    atencoes: r.sinais.filter((s) => s.nivel === 'atencao').length,
    ok: r.sinais.filter((s) => s.nivel === 'ok').length,
  };
  return r;
}


export function validarEntrada(e) {
  const erros = [];
  if (!e || typeof e !== 'object') return ['Entrada ausente.'];
  if (!Number.isFinite(e.nivelCm) || e.nivelCm < 0 || e.nivelCm > 500) erros.push('Informe o nível atual da agua, em cm.');
  if (!Number.isFinite(e.taxaCmH) || e.taxaCmH < 0 || e.taxaCmH > 200) erros.push('Informe a taxa de subida, em cm por hora.');
  if (!Number.isFinite(e.limiarCm) || e.limiarCm <= 0 || e.limiarCm > 500) erros.push('Informe o limiar de alerta, em cm.');
  if (!Number.isFinite(e.bateriaPct) || e.bateriaPct < 0 || e.bateriaPct > 100) erros.push('Informe a bateria do sensor, de 0 a 100%.');
  if (!['rua', 'comercio', 'casa', 'corrego'].includes(e.tipoLocal)) erros.push('Informe o tipo de local monitorado.');
  return erros;
}
export function minutosAteLimiar(e) {
  if (e.nivelCm >= e.limiarCm) return 0;
  if (e.taxaCmH <= 0) return null;
  return Math.ceil(((e.limiarCm - e.nivelCm) / e.taxaCmH) * 60);
}
export function nivelAlerta(e) {
  const razao = e.nivelCm / e.limiarCm;
  if (razao >= 1) return 'vermelho';
  if (razao >= 0.8 || (minutosAteLimiar(e) !== null && minutosAteLimiar(e) <= 60)) return 'laranja';
  if (razao >= 0.5) return 'amarelo';
  return 'verde';
}
export function payloadTelemetria(e, agoraIso) {
  return { sensor: 'agua-na-rua', local: e.tipoLocal, nivel_cm: e.nivelCm,
    taxa_cm_h: e.taxaCmH, limiar_cm: e.limiarCm, bateria_pct: e.bateriaPct,
    alerta: nivelAlerta(e), minutos_ate_limiar: minutosAteLimiar(e), ts: agoraIso };
}
export function autonomiaHoras(bateriaPct, intervaloMin) {
  const leiturasDia = 1440 / Math.max(1, intervaloMin);
  const consumoDia = 2 + leiturasDia * 0.08;
  return Math.floor((bateriaPct / consumoDia) * 24);
}
export function avaliar(e, hoje) {
  const erros = validarEntrada(e);
  if (erros.length) return { ok: false, erros };
  const alerta = nivelAlerta(e);
  const minutos = minutosAteLimiar(e);
  const intervalo = alerta === 'vermelho' || alerta === 'laranja' ? 1 : alerta === 'amarelo' ? 5 : 15;
  const autonomia = autonomiaHoras(e.bateriaPct, intervalo);
  const payload = payloadTelemetria(e, `${hoje}T12:00:00Z`);
  const r = resultadoBase(alerta === 'vermelho' ? 'grave' : alerta === 'laranja' ? 'atencao' : 'ok',
    `Alerta ${alerta}`,
    alerta === 'vermelho' ? 'ÁGUA NO LIMIAR: AVISAR AGORA' : alerta === 'laranja' ? 'ÁGUA SUBINDO: PREPARAR O AVISO' : 'NIVEL SOB OBSERVACAO',
    `Sensor em ${e.tipoLocal} marcando ${numero(e.nivelCm)} cm, subindo ${numero(e.taxaCmH, 1)} cm por hora, limiar de ${numero(e.limiarCm)} cm. ${minutos === null ? 'Sem subida no momento, o limiar não tem hora prevista.' : minutos === 0 ? 'O limiar já foi atingido.' : `Nesse ritmo o limiar chega em cerca de ${minutos} minutos.`} Temporais no Sul com acumulados de 100 a 250 mm na virada são o cenário que pede sensor local avisando antes de a água entrar.`);
  r.metricas = [
    { rotulo: 'Nível atual', valor: `${numero(e.nivelCm)} cm`, contexto: `${pct(e.nivelCm / e.limiarCm * 100, 0)} do limiar` },
    { rotulo: 'Taxa de subida', valor: `${numero(e.taxaCmH, 1)} cm/h`, contexto: minutos === null ? 'estavel' : minutos === 0 ? 'limiar atingido' : `${minutos} min até o limiar` },
    { rotulo: 'Alerta', valor: alerta, contexto: `leitura a cada ${intervalo} min neste nível` },
    { rotulo: 'Bateria', valor: `${numero(e.bateriaPct)}%`, contexto: `autonomia estimada de ${autonomia} h neste ritmo` },
    { rotulo: 'Payload MQTT', valor: `${JSON.stringify(payload).length} bytes`, contexto: 'JSON compacto, sem dado pessoal' },
  ];
  r.sinais.push(sinal(alerta === 'vermelho' ? 'grave' : alerta === 'laranja' ? 'atencao' : 'ok', `Alerta ${alerta}`,
    alerta === 'vermelho' ? 'Água no limiar ou acima. Avisar morador e comércio agora, tirar mercadória e veiculo do ponto baixo e não atravessar a rua alagada.' : alerta === 'laranja' ? 'Água perto do limiar ou chegando nele em até uma hora. Preparar aviso, subir o que estraga e deixar rota de saída livre.' : 'Nível abaixo da metade do limiar ou subindo devagar. Manter leitura e calibração em dia.', 'chuva'));
  r.sinais.push(sinal(e.bateriaPct < 20 ? 'grave' : e.bateriaPct < 40 ? 'atencao' : 'ok', 'Bateria do sensor',
    e.bateriaPct < 20 ? `Bateria em ${numero(e.bateriaPct)}%: o sensor pode morrer justo no temporal. Trocar ou carregar hoje.` : `Bateria em ${numero(e.bateriaPct)}%, autonomia estimada de ${autonomia} horas com leitura a cada ${intervalo} minutos.`, 'sensor'));
  r.sinais.push(sinal('ok', 'Telemetria mínima e assinável', 'O payload leva nivel, taxa, limiar, bateria e alerta, sem nome, sem endereço fino e sem imagem. No firmware, MQTT sobre TLS com credencial por aparelho e atualização assinada.', 'sensor'));
  r.listaConferencia = [
    'Instalar o sensor acima do nível histórico da rua, com regua física ao lado para conferir.',
    'Calibrar com duas medições reais: rua seca e água conhecida.',
    'Testar o aviso no celular de quem mora e de quem tem comércio no ponto baixo.',
    'Trocar bateria abaixo de 40% antes de previsao de temporal.',
    'Registrar cada alagamento com hora e nível para ajustar o limiar.',
  ];
  r.roteiro = [
    'Verde: leitura a cada 15 minutos e resumo diario.',
    'Amarelo: leitura a cada 5 minutos e aviso silencioso aos cadastrados.',
    'Laranja: leitura a cada minuto e aviso sonoro para preparar a saida.',
    'Vermelho: aviso imediato, rota seca e proibição de atravessar a agua.',
  ];
  r.alertas = ['Sensor local complementa, não substitui, alerta oficial do INMET e da Defesa Civil. Nível estimado por ultrassom pede calibração no local.'];
  r.textoPronto = `Água na rua: nivel de ${numero(e.nivelCm)} cm em ${e.tipoLocal}, subindo ${numero(e.taxaCmH, 1)} cm/h, alerta ${alerta}. ${minutos === null ? 'Sem previsao de atingir o limiar.' : minutos === 0 ? 'Limiar atingido.' : `Limiar em cerca de ${minutos} minutos.`}`;
  r.detalhe = { alerta, minutos, intervalo, autonomia, payload };
  return fechar(r);
}
