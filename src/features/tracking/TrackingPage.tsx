// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", Decisao.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Fragment } from 'react';
import { Link } from 'react-router-dom';
import { DCLogic, s_ } from '../../app/dc';

const css = "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,\"SF Pro Text\",\"Inter\",\"Helvetica Neue\",sans-serif;-webkit-font-smoothing:antialiased}\na{color:#2C2C2E;text-decoration:none}a:hover{color:#000000}\nbutton,textarea,select{font-family:inherit}\n.bar{margin:0 3px;border-radius:8px;height:30px;box-sizing:border-box;padding:0 10px;font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;display:flex;align-items:center;gap:6px}\n.lbl{font-size:11px;font-weight:600;color:#74787C;letter-spacing:0.5px;text-transform:uppercase}\n.seg{display:flex;align-items:center;gap:2px;background:#EDEFF1;border-radius:7px;padding:2px}\n.segb{border:0;border-radius:5px;height:24px;padding:0 11px;font-size:12px;cursor:pointer;display:flex;align-items:center;gap:6px;white-space:nowrap}\n.fpill{display:inline-flex;align-items:center;gap:5px;height:28px;padding:0 10px;border-radius:6px;font-size:12px;cursor:pointer;white-space:nowrap}\n.menu{position:absolute;top:calc(100% + 4px);left:0;z-index:60;min-width:200px;background:rgba(255,255,255,0.98);border:1px solid rgba(0,0,0,0.1);border-radius:10px;box-shadow:0 12px 32px rgba(0,0,0,0.16);padding:5px;flex-direction:column;gap:1px}\n.mi{display:flex;align-items:center;gap:8px;border:0;background:transparent;text-align:left;border-radius:6px;padding:6px 8px;font-size:12.5px;color:#202020;cursor:pointer}\n.mi:hover{background:#EDEFF1}\n.wi{display:flex;gap:10px;align-items:flex-start;width:100%;text-align:left;border:0;border-radius:8px;padding:10px;cursor:pointer;font-family:inherit;color:#202020}\n.wi:hover{background:#F4F5F6}\n.fade{animation:rvFade .2s ease-out}\n@keyframes rvFade{from{opacity:0;transform:translateY(4px)}to{opacity:1;transform:none}}\n.tr{display:grid;grid-template-columns:84px 110px minmax(0,1.2fr) 170px minmax(0,1.4fr) 100px 72px;gap:10px;align-items:center;padding:0 14px}\n.trow{height:44px;border-top:1px solid #EDEFF1;cursor:pointer;width:100%;border-left:0;border-right:0;border-bottom:0;background:#FFFFFF;text-align:left;font-family:inherit;font-size:12.5px;color:#202020}\n.trow:hover{background:#F7F7F7}\n.act{display:flex;align-items:center;gap:8px;border:0;background:transparent;padding:7px 0;font-size:13px;color:#202020;cursor:pointer;text-align:left;font-family:inherit}\n.act:hover{color:#C9202D}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}\nh1{font-size:24px!important;font-weight:600!important;letter-spacing:-0.2px!important}h1::after{content:\"\";display:block;width:28px;height:3px;border-radius:2px;background:#C9202D;margin-top:8px}[style*=\"color:#1E8E3E\" i],[style*=\"color: #1E8E3E\" i],[style*=\"color: rgb(30, 142, 62)\"],[style*=\"color:#1E6B30\" i],[style*=\"color: #1E6B30\" i],[style*=\"color: rgb(30, 107, 48)\"],[style*=\"color:#248A3D\" i],[style*=\"color: #248A3D\" i],[style*=\"color: rgb(36, 138, 61)\"]{color:#217A43!important}[style*=\"color:#A1261B\" i],[style*=\"color: #A1261B\" i],[style*=\"color: rgb(161, 38, 27)\"],[style*=\"color:#B3261E\" i],[style*=\"color: #B3261E\" i],[style*=\"color: rgb(179, 38, 30)\"],[style*=\"color:#D70015\" i],[style*=\"color: #D70015\" i],[style*=\"color: rgb(215, 0, 21)\"],[style*=\"color:#C4261D\" i],[style*=\"color: #C4261D\" i],[style*=\"color: rgb(196, 38, 29)\"]{color:#B42318!important}[style*=\"color:#8A4B00\" i],[style*=\"color: #8A4B00\" i],[style*=\"color: rgb(138, 75, 0)\"],[style*=\"color:#B25E00\" i],[style*=\"color: #B25E00\" i],[style*=\"color: rgb(178, 94, 0)\"]{color:#A15C08!important}[style*=\"color:#0A64D6\" i],[style*=\"color: #0A64D6\" i],[style*=\"color: rgb(10, 100, 214)\"],[style*=\"color:#0A4FA8\" i],[style*=\"color: #0A4FA8\" i],[style*=\"color: rgb(10, 79, 168)\"]{color:#2563A9!important}[style*=\"color:#5856D6\" i],[style*=\"color: #5856D6\" i],[style*=\"color: rgb(88, 86, 214)\"],[style*=\"color:#3634A3\" i],[style*=\"color: #3634A3\" i],[style*=\"color: rgb(54, 52, 163)\"]{color:#6255B8!important}";

const MINI = {
  bomba: ['/blob/33ff2a1385dd76a59d6cfa444c4f3052.webp', 'Troca de bomba'],
  sonda: ['/blob/bf2146acb156bbbde89986ac0f1913a2.webp', 'Operação de sonda'],
  areia: ['/blob/755b09593a52751351b7cdb7002205ab.webp', 'Controle de areia'],
  mecanica: ['/blob/f74fe32a27ee0643fca9dea9b3f0073f.webp', 'Manutenção mecânica'],
  cabeca: ['/blob/482f3f559ecc33014b3832262205af7f.webp', 'Cabeça do poço'],
  coluna: ['/blob/f99f5879a8e39c9125d084cb89a65c03.webp', 'Coluna de produção']
};
const STG = {
  inv: { label: 'Em investigação', short: 'Investigação', fg: '#2563A9', bg: '#EAF1F9', i: 0, tab: 'geral', journey: 'Investigar' },
  apr: { label: 'Aguardando aprovação', short: 'Aprovação', fg: '#A15C08', bg: '#FBF1E3', i: 2, tab: 'geral', journey: 'Acompanhar decisão' },
  son: { label: 'Aguardando sonda', short: 'Aguard. sonda', fg: '#5E6164', bg: '#EDEFF1', i: 3, tab: 'exec', journey: 'Validar planejamento' },
  exe: { label: 'Em intervenção', short: 'Em intervenção', fg: '#202020', bg: '#E4E6E8', i: 4, tab: 'exec', journey: 'Registrar atualização' },
  val: { label: 'Em validação', short: 'Em validação', fg: '#217A43', bg: '#E9F4EC', i: 5, tab: 'res', journey: 'Avaliar resultado' }
};
const IND = [['att', 'Requer atenção', '#C9202D'], ['inv', 'Em investigação', '#2563A9'], ['apr', 'Aguardando aprovação', '#A15C08'], ['son', 'Aguardando sonda', '#74787C'], ['exe', 'Em intervenção', '#202020'], ['val', 'Em validação', '#217A43']];
const TL = ['Investigação', 'Proposta', 'Aprovação', 'Programação', 'Execução', 'Validação', 'Encerramento'];
const TL_DONE = [
  ['Anomalia confirmada e hipóteses registradas.', 'Carta dinamométrica, histórico ANP'],
  ['Alternativas comparadas no simulador da ficha do poço.', 'Simulação v4, casos parecidos'],
  ['Investimento aprovado pela gerência do ativo.', 'Pacote de decisão'],
  ['Sonda, equipe e materiais confirmados.', 'Programa de intervenção'],
  ['Serviço concluído e poço devolvido à produção.', 'Boletins diários de operação'],
  ['Recuperação produtiva confirmada.', 'Relatório de 90 dias'],
  ['Caso consolidado na biblioteca.', 'Lições aprendidas']];
const TL_NEXT = ['Formular hipóteses e reunir evidências.', 'Comparar alternativas e validar a viabilidade técnica.', 'Encaminhar o pacote de decisão à gerência.', 'Definir sonda, equipe, equipamentos e janela operacional.', 'Executar o programa e registrar ocorrências.', 'Comparar a produção observada com a esperada.', 'Consolidar impacto, documentação e aprendizado.'];
const ROLES = [
  ['prod', 'Engenheiro de produção', 'Registrar avaliação técnica'],
  ['poco', 'Engenheiro de poços', 'Validar programa de intervenção'],
  ['gestor', 'Gestor do ativo', 'Aprovar investimento'],
  ['plan', 'Planejador', 'Programar recursos e sondas'],
  ['campo', 'Equipe de campo', 'Registrar execução'],
  ['res', 'Eng. responsável pelo resultado', 'Validar recuperação produtiva']];
const STEPS = {
  bomba: ['Mobilização', 'Retirada da coluna', 'Substituição da bomba', 'Descida da coluna', 'Teste de produção'],
  pescaria: ['Mobilização', 'Tentativas de pescaria', 'Recuperação do peixe', 'Descida da coluna', 'Teste de produção'],
  vedacao: ['Mobilização', 'Isolamento da zona', 'Cimentação', 'Pega do cimento', 'Teste de produção'],
  areia: ['Mobilização', 'Retirada da coluna', 'Limpeza do fundo', 'Instalação da tela', 'Teste de produção'],
  limpeza: ['Mobilização', 'Circulação de solvente', 'Raspagem da coluna', 'Normalização', 'Teste de produção'],
  geral: ['Mobilização', 'Preparação do poço', 'Serviço principal', 'Normalização', 'Teste de produção']};
const EV = {
  bomba: [84, '185 de 220 trocas de bomba', 'US$ 45.490', 'mediana de 257 serviços · 4 dias de sonda', 4],
  coluna: [78, '75 de 96 limpezas de coluna', 'US$ 21.084', 'mediana de 96 serviços · 2 dias de sonda', 2],
  areia: [71, '42 de 59 controles de areia', 'US$ 60.243', 'mediana de 59 serviços · 5 dias de sonda', 5],
  sonda: [62, '31 de 50 pescarias', 'US$ 52.300', 'mediana de 50 serviços · 4 dias de sonda', 4],
  mecanica: [88, '112 de 127 reparos na UB', 'US$ 12.800', 'mediana de 127 serviços · sem sonda', 1],
  cabeca: [80, '48 de 60 reparos na cabeça', 'US$ 9.500', 'mediana de 60 serviços · sem sonda', 1]};
const DEF_PEND = {
  inv: [['Reunir evidências', 'Engenharia de produção', true], ['Confirmar hipótese principal', 'Análise técnica', false], ['Propor intervenção', 'Simulador da ficha do poço', false]],
  apr: [['Revisão técnica inicial', 'Engenharia de produção', true], ['Pacote de decisão enviado', 'Gerência do ativo', true]],
  son: [['Programa de intervenção', 'Engenharia de poços', true], ['Confirmar materiais', 'Almoxarifado', false], ['Validar janela operacional', 'Planejamento', false]],
  exe: [['Programa aprovado', 'Engenharia de poços', true], ['Acompanhar a etapa atual', 'Equipe de campo', false], ['Registrar custos realizados', 'Prestadora', false]],
  val: [['Leitura de 7 dias', 'Engenharia de produção', true], ['Leitura de 15 dias', 'Engenharia de produção', true], ['Avaliação de 30 dias', 'Estabilidade da recuperação', false]]};
const DEF_DEPS = {
  inv: [['Dados SCADA', 'Automação', 'Disponível', 'ok'], ['Carta dinamométrica', 'Equipe de campo', 'A coletar', 'w']],
  apr: [['Aprovação do gasto', 'Gerência do ativo', 'Pendente', 'w'], ['Disponibilidade de sonda', 'Planejamento', 'A confirmar', 'n']],
  son: [['Sonda', 'Planejamento', 'Programada', 'ok'], ['Materiais', 'Almoxarifado', 'A confirmar', 'w']],
  exe: [['Prestadora', 'Contrato de sonda', 'Em campo', 'ok'], ['Materiais de reposição', 'Almoxarifado', 'Entregues', 'ok']],
  val: [['Teste de produção', 'Medição individual', 'Agendado', 'n'], ['Dados ANP', 'Fechamento mensal', 'Próximo envio', 'n']]};
const DEF_CUR = {
  inv: ['Hipóteses em avaliação.', 'Evidências reunidas pela Revantis.'],
  apr: ['Aguardando decisão do responsável financeiro.', 'Revisão técnica registrada.'],
  son: ['Aguardando a sonda programada.', 'Programa de intervenção aprovado.'],
  exe: ['Serviço em andamento na locação.'],
  val: ['Comparando a produção observada com a esperada.']};
const DEF_NEXT = {
  inv: 'Confirmar a hipótese principal com as evidências de campo e propor a intervenção no simulador.',
  apr: 'Acompanhar a decisão financeira e manter a programação preliminar da sonda.',
  son: 'Confirmar materiais e validar o programa de intervenção antes da chegada da sonda.',
  exe: 'Acompanhar a etapa atual do serviço e registrar ocorrências e custos.',
  val: 'Avaliar a estabilidade da recuperação produtiva e registrar os resultados técnicos.'};
const DEP_C = { ok: '#217A43', w: '#A15C08', n: '#74787C', bad: '#B42318' };

const W = [
  { id: 'B-036', campo: 'Campo Sul', met: 'Bombeio mecânico', iv: 'Troca da bomba', ivLong: 'Substituição da bomba de fundo', mini: 'bomba', gain: 6.2, st: 'apr', att: true, mine: true, when: 'Hoje', prazo: 'Esta semana', s: 0,
    pend: 'Avaliação de areia', next: 'Avaliar recorrência de areia', nextLong: 'Revisar os indícios de recorrência de areia e verificar a necessidade de medidas complementares à troca da bomba.',
    cond: 'Poço fechado', condSub: 'Último período informado no prontuário.',
    pends: [['Revisão técnica inicial', 'Engenharia de produção', true], ['Investigar recorrência de areia', 'Avaliação complementar', false], ['Avaliar controle de areia', 'Verificar necessidade de serviço adicional', false]],
    risk: ['Paradas curtas todo mês desde set/25 lembram areia na bomba. O controle de areia de jan/25 não resolveu (−1,4 bbl/dia em 3 meses).', 'Segunda falha mecânica em 13 meses: avaliar controle de areia junto com a troca.'],
    hyps: [['Desgaste do pistão por areia', 'Principal'], ['Vazamento na válvula de pé', 'Descartada']],
    plan: ['Sonda 9003', '3 a 6/12', 'preliminar, aguarda aprovação'] },
  { id: 'B-207', campo: 'Campo Sul', met: 'Bombeio mecânico', iv: 'Troca da bomba', ivLong: 'Substituição da bomba de fundo', mini: 'bomba', gain: 4.1, st: 'apr', mine: true, when: 'Ontem', prazo: 'Esta semana', s: 4,
    pend: 'Decisão financeira', next: 'Aguardar decisão da gerência', cond: 'Produzindo abaixo da curva', condSub: '2,1 bbl/dia contra 6,0 esperados.',
    plan: ['Sonda 9001', '10 a 13/12', 'preliminar, aguarda aprovação'] },
  { id: 'A-090', campo: 'Campo Norte', met: 'PCP', iv: 'Limpeza do poço', ivLong: 'Limpeza de parafina na coluna', mini: 'coluna', steps: 'limpeza', gain: 2.3, st: 'apr', mine: true, when: 'Há 3 dias', prazo: 'Este mês', s: 8,
    pend: 'Decisão financeira', next: 'Aguardar decisão da gerência', cond: 'Produzindo com restrição', condSub: 'Pressão na cabeça subindo há 6 semanas.',
    plan: ['Sonda 9004', '8 a 9/12', 'preliminar, aguarda aprovação'] },
  { id: 'C-015', campo: 'Campo Leste', met: 'Bombeio mecânico', iv: 'Diagnóstico de queda', ivLong: 'Investigar queda de produção', mini: 'mecanica', gain: 3.1, st: 'inv', att: true, mine: true, when: 'Hoje', prazo: 'Esta semana', s: 30,
    pend: 'Confirmar dinamometria', next: 'Confirmar carta dinamométrica', nextLong: 'A produção caiu 30% em 3 semanas. Confirmar com a carta dinamométrica se é vazamento na válvula ou interferência de gás.',
    cond: 'Produzindo com queda', condSub: '−30% em 3 semanas.',
    hyps: [['Vazamento na válvula de passeio', 'Em avaliação'], ['Interferência de gás', 'Em avaliação'], ['Desbalanceamento da UB', 'Descartada']] },
  { id: 'B-091', campo: 'Campo Sul', met: 'Surgente', iv: 'Diagnóstico de parada', ivLong: 'Investigar perda de pressão', mini: 'cabeca', gain: 2.4, st: 'inv', when: 'Há 2 dias', prazo: 'Este mês', s: 28,
    pend: 'Inspeção da cabeça do poço', next: 'Inspecionar a cabeça do poço', cond: 'Produção intermitente', condSub: 'Pressão na cabeça oscilando.' },
  { id: 'B-118', campo: 'Campo Sul', met: 'Bombeio mecânico', iv: 'Troca da bomba', ivLong: 'Substituição da bomba de fundo', mini: 'bomba', gain: 3.8, st: 'exe', mine: true, when: 'Hoje', prazo: 'Esta semana', s: -10,
    pend: 'Substituição da bomba', next: 'Acompanhar substituição da bomba', cond: 'Poço em intervenção', condSub: 'Sonda na locação desde 29/11.',
    exe: { day: 2, total: 4, sonda: 'Sonda 9001', since: '29/11', step: 2, real: null, log: [['Hoje 07:40', 'Coluna retirada; furo encontrado a 412 m.'], ['29/11 16:10', 'Sonda montada e poço amortecido.']] } },
  { id: 'C-061', campo: 'Campo Leste', met: 'Bombeio mecânico', iv: 'Pescaria', ivLong: 'Pescaria de haste partida', mini: 'sonda', steps: 'pescaria', gain: 3.0, st: 'exe', att: true, mine: true, when: 'Hoje', prazo: 'Atrasado', s: -20,
    pend: 'Prazo excedido', next: 'Revisar plano de pescaria', nextLong: 'O serviço está no 12º dia, contra 4 previstos. Revisar o plano de pescaria com a prestadora e reavaliar o custo.',
    cond: 'Poço em intervenção', condSub: 'Sonda na locação desde 19/11.',
    risk: ['Pescaria no 12º dia; 90% dos serviços do tipo terminam em até 8.', 'Custo acumulado quase o dobro da mediana.'],
    exe: { day: 12, total: 4, sonda: 'Sonda 9002', since: '19/11', step: 2, real: 'US$ 89.064', log: [['Hoje 09:15', 'Peixe recuperado; haste partida a 748 m.'], ['28/11', 'Terceira tentativa de pescaria sem sucesso.']] } },
  { id: 'A-057', campo: 'Campo Norte', met: 'BCS', iv: 'Vedação de água', ivLong: 'Vedação da zona de água', mini: 'coluna', steps: 'vedacao', gain: 2.6, st: 'exe', when: 'Ontem', prazo: 'Esta semana', s: -16,
    pend: 'Pega do cimento', next: 'Aguardar pega do cimento', cond: 'Poço em intervenção', condSub: 'Sonda na locação desde 25/11.',
    exe: { day: 6, total: 6, sonda: 'Sonda 9003', since: '25/11', step: 3, real: 'US$ 55.628', log: [['Hoje 06:30', 'Aguardando pega do cimento.']] } },
  { id: 'C-022', campo: 'Campo Leste', met: 'BCS', iv: 'Controle de areia', ivLong: 'Instalação de tela de contenção', mini: 'areia', steps: 'areia', gain: 4.6, st: 'son', mine: true, when: 'Há 2 dias', prazo: 'Este mês', s: 10,
    pend: 'Sonda em 5/12', next: 'Validar programa de intervenção', cond: 'Poço fechado', condSub: 'Produção de areia acima do limite.', plan: ['Sonda 9004', '5 a 9/12', 'programada'] },
  { id: 'B-064', campo: 'Campo Sul', met: 'Bombeio mecânico', iv: 'Troca da bomba', ivLong: 'Substituição da bomba de fundo', mini: 'bomba', gain: 3.4, st: 'son', when: 'Há 4 dias', prazo: 'Este mês', s: 6,
    pend: 'Sonda em 3/12', next: 'Confirmar materiais', cond: 'Poço fechado', condSub: 'Desde 18/11.', plan: ['Sonda 9001', '3 a 6/12', 'programada'] },
  { id: 'A-101', campo: 'Campo Norte', met: 'PCP', iv: 'Limpeza do poço', ivLong: 'Limpeza de parafina na coluna', mini: 'coluna', steps: 'limpeza', gain: 1.6, st: 'son', when: 'Há 5 dias', prazo: 'Este mês', s: 4,
    pend: 'Sonda em 8/12', next: 'Confirmar janela', cond: 'Produzindo com restrição', condSub: 'Queda gradual desde out/26.', plan: ['Sonda 9004', '8 a 9/12', 'programada'] },
  { id: 'B-012', campo: 'Campo Sul', met: 'Bombeio mecânico', iv: 'Troca da bomba', ivLong: 'Substituição da bomba de fundo', mini: 'bomba', gain: 6.2, st: 'val', mine: true, when: 'Há 1 semana', prazo: 'Este mês', s: -60,
    pend: 'Avaliação de 30 dias', next: 'Avaliar estabilidade da recuperação', cond: 'Produzindo', condSub: 'Partida em 27/10.',
    res: { pre: 0.6, obs: 5.4, day: 34 } },
  { id: 'A-044', campo: 'Campo Norte', met: 'Bombeio mecânico', iv: 'Manutenção mecânica', ivLong: 'Reparo da caixa de redução da UB', mini: 'mecanica', gain: 1.8, st: 'val', when: 'Há 2 semanas', prazo: 'Este mês', s: -80,
    pend: 'Avaliação de 60 dias', next: 'Registrar avaliação de 60 dias', cond: 'Produzindo', condSub: 'Partida em 30/09.',
    res: { pre: 3.2, obs: 2.0, day: 61 } }
];

const FILTERS = [
  ['campo', 'Campo', ['Todos', 'Campo Norte', 'Campo Sul', 'Campo Leste']],
  ['met', 'Método de elevação', ['Todos', 'Bombeio mecânico', 'BCS', 'PCP', 'Surgente']],
  ['iv', 'Tipo de intervenção', ['Todos', 'Troca da bomba', 'Limpeza do poço', 'Controle de areia', 'Pescaria', 'Vedação de água', 'Manutenção mecânica', 'Diagnóstico']],
  ['prazo', 'Prazo', ['Qualquer', 'Esta semana', 'Este mês', 'Atrasado']]];

const fmt = (n) => (n >= 0 ? '+' : '−') + Math.abs(n).toFixed(1).replace('.', ',');
const dd = (off) => { const d = new Date(2026, 10, 30); d.setDate(d.getDate() + off); return String(d.getDate()).padStart(2, '0') + '/' + String(d.getMonth() + 1).padStart(2, '0'); };

class TrackingPage extends DCLogic {
  constructor(props) { super(props); this.state = { scope: 'mine', ind: null, f: {}, menu: null, view: 'list', sel: 'B-036', tab: null, tlOpen: null, role: 'prod', chk: {}, dec: {}, notes: {}, sheet: null, toast: null }; }

  well(w) {
    const st = this.state;
    const dec = st.dec[w.id];
    const stage = dec === 'approved' ? 'son' : dec === 'rejected' ? 'inv' : w.st;
    return Object.assign({}, w, { st: stage, att: w.att && !dec });
  }

  renderVals() {
    const st = this.state;
    const set = (o) => this.setState(o);
    const all = W.map((w) => this.well(w));
    const scoped = all;
    const fOk = (w) => FILTERS.every(([k]) => {
      const v = st.f[k];
      if (!v) return true;
      if (k === 'iv') return v === 'Diagnóstico' ? w.st === 'inv' : w.iv === v;
      return w[k] === v;
    });
    const base = scoped.filter(fOk);
    const indOk = (w) => !st.ind || (st.ind === 'att' ? w.att : w.st === st.ind);
    const rows = base.filter(indOk).sort((a, b) => (b.att ? 1 : 0) - (a.att ? 1 : 0) || STG[a.st].i - STG[b.st].i || b.gain - a.gain);
    const selW = rows.find((w) => w.id === st.sel) || rows[0] || all.find((w) => w.id === st.sel) || all[0];
    const pickWell = (id, extra) => set(Object.assign({ sel: id, tab: null, tlOpen: null, toast: null }, extra || {}));

    // indicadores
    const inds = IND.map(([k, label, dot]) => {
      const n = base.filter((w) => (k === 'att' ? w.att : w.st === k)).length;
      const on = st.ind === k;
      return { label, dot, n: String(n).padStart(2, '0'), on: on ? 'true' : 'false',
        bg: on ? '#EDEFF1' : '#FFFFFF', bd: on ? '#202020' : '#E3E5E7',
        numC: k === 'att' && n ? '#C9202D' : '#202020',
        pick: () => set({ ind: on ? null : k, menu: null }) };
    });

    // filtros operacionais
    const filters = FILTERS.map(([k, label, opts]) => {
      const v = st.f[k];
      const open = st.menu === k;
      return { label, val: v || opts[0], fw: v ? 600 : 400, bd: v ? '#202020' : '#DCDEE0', bg: v ? '#EDEFF1' : '#FFFFFF',
        exp: open ? 'true' : 'false', menuD: open ? 'flex' : 'none',
        toggle: () => set({ menu: open ? null : k }),
        opts: opts.map((o, i) => { const chk = (i === 0 && !v) || o === v; return { label: o, chk: chk ? 'true' : 'false', mark: chk ? '✓' : '',
          pick: () => set({ f: Object.assign({}, st.f, { [k]: i === 0 ? null : o }), menu: null }) }; }) };
    });
    const anyFilter = Object.values(st.f).some(Boolean) || !!st.ind;

    const segItem = (on) => ({ on: on ? 'true' : 'false', bg: on ? '#FFFFFF' : 'transparent', fw: on ? 600 : 400, sh: on ? '0 1px 2px rgba(0,0,0,0.12),0 0 0 0.5px rgba(0,0,0,0.06)' : 'none' });
    const scopes = [['mine', 'Meus poços'], ['all', 'Todos os ativos']].map(([k, label]) => Object.assign(segItem(st.scope === k), { label, pick: () => set({ scope: k }) }));
    const views = [['list', 'Lista'], ['table', 'Tabela'], ['crono', 'Cronograma']].map(([k, label]) => Object.assign(segItem(st.view === k), { label, pick: () => set({ view: k, menu: null }) }));

    // linhas da lista / tabela
    const list = rows.map((w) => {
      const sg = STG[w.st], cur = w.id === selW.id;
      return { id: w.id, campo: w.campo, iv: w.iv, when: w.when, prazo: w.prazo, pend: w.pend,
        miniUrl: MINI[w.mini][0], gainTxt: fmt(w.gain), stBg: sg.bg, stFg: sg.fg, stShort: sg.label,
        next: w.next,
        nextC: w.att ? '#C9202D' : '#3A3D40', nextW: w.att ? 600 : 400, nextDot: w.att ? '#C9202D' : '#C7C9CB',
        attDot: w.att ? '#C9202D' : 'transparent', st: w.st,
        prazoC: w.prazo === 'Atrasado' ? '#B42318' : '#3A3D40', prazoW: w.prazo === 'Atrasado' ? 600 : 400,
        cur: cur ? 'true' : 'false', bg: cur ? '#EDEFF1' : 'transparent', sh: cur ? 'inset 0 0 0 1px #DCDEE0' : 'none', dot: IND.find((x) => x[0] === w.st)[2],
        pick: () => pickWell(w.id), open: () => pickWell(w.id, { view: 'list' }) };
    });


    // workspace do poço selecionado
    const w = selW, sg = STG[w.st], ci = sg.i;
    const ev = EV[w.mini];
    const tab = st.tab || sg.tab;
    const wtabs = [['geral', 'Visão geral'], ['eng', 'Engenharia'], ['exec', 'Execução'], ['res', 'Resultados']].map(([k, label]) =>
      Object.assign(segItem(tab === k), { label, dotD: k === sg.tab && k !== 'geral' ? 'block' : 'none', pick: () => set({ tab: k }) }));
    const notes = st.notes[w.id] || [];
    const curLines = (w.exe ? ['Dia ' + w.exe.day + ' de ' + w.exe.total + ' · ' + STEPS[w.steps || (w.mini === 'bomba' ? 'bomba' : 'geral')][w.exe.step] + '.'] : (w.st === 'apr' && st.dec[w.id] ? [] : DEF_CUR[w.st]))
      .concat(st.dec[w.id] === 'approved' ? ['Investimento aprovado agora. Sonda a programar.'] : st.dec[w.id] === 'rejected' ? ['Proposta rejeitada agora; volta à investigação.'] : [])
      .concat(notes.map((n) => n + ' · agora'));
    const tlOpen = st.tlOpen == null ? ci : st.tlOpen;
    const tl = TL.map((label, i) => {
      const done = i < ci, now = i === ci, nxt = i === ci + 1, open = tlOpen === i;
      const lines = done ? [TL_DONE[i][0]] : now ? curLines : [TL_NEXT[i]];
      const meta = done ? 'Documentos: ' + TL_DONE[i][1] : now ? 'Prazo: ' + w.prazo.toLowerCase() : 'Previsto após a etapa anterior';
      return { title: now ? 'Etapa atual — ' + label : nxt ? 'Próxima etapa — ' + label : label,
        date: done ? dd(-Math.abs(w.s) - (ci - i) * 6) : now ? 'em andamento' : '',
        fw: now || nxt ? 600 : 400, fg: done || now || nxt ? '#202020' : '#74787C',
        mBg: done ? '#217A43' : now ? '#FFFFFF' : '#FFFFFF', mBd: done ? '0' : now ? '5px solid #202020' : '1.5px solid #C7C9CB', mark: done ? '✓' : '',
        line: done ? '#217A43' : '#E4E6E8', lineD: i < TL.length - 1 ? 'block' : 'none',
        open, exp: open ? 'true' : 'false', rot: open ? 'rotate(90deg)' : 'none',
        boxBg: now ? '#F7F7F7' : '#FBFBFB',
        lines: lines.map((t) => ({ t })), meta,
        toggle: () => set({ tlOpen: open ? -1 : i }) };
    });

    const stepsKey = w.steps || (w.mini === 'bomba' ? 'bomba' : 'geral');
    const stepIdx = w.exe ? w.exe.step : -1;
    const late = w.exe && w.exe.day > w.exe.total;
    const steps = STEPS[stepsKey].map((label, i) => {
      const done = i < stepIdx, now = i === stepIdx;
      return { label, mark: done ? '✓' : '', bg: done ? '#217A43' : '#FFFFFF', bd: done ? '0' : now ? '5px solid #202020' : '1.5px solid #C7C9CB',
        fw: now ? 600 : 400, fg: done || now ? '#202020' : '#74787C',
        tag: done ? 'Concluída' : now ? (late ? 'Em andamento · acima do prazo' : 'Em andamento') : '', tagC: done ? '#217A43' : late ? '#A15C08' : '#202020' };
    });

    let res = {};
    if (w.res) {
      const r = w.res, X = (d) => ((d + 14) / 104 * 600).toFixed(1), maxV = (r.pre + w.gain) * 1.25, Y = (v) => (150 - v / maxV * 140).toFixed(1);
      const exp = [], obs = [];
      for (let d = -14; d <= 90; d += 2) exp.push(X(d) + ',' + Y(d < 0 ? r.pre : r.pre + w.gain * Math.exp(-d / 400)));
      for (let d = -14; d <= r.day; d += 1) {
        const v = d < 0 ? r.pre + 0.15 * Math.sin(d * 1.7) : r.pre + r.obs * (1 - Math.exp(-(d + 1) / 3)) + 0.35 * Math.sin(d * 1.3) * Math.exp(-d / 40) + 0.12 * Math.sin(d * 2.9);
        obs.push(X(d) + ',' + Y(Math.max(0, v)));
      }
      res = { hasRes: true, noRes: false, obsTxt: fmt(r.obs), pct: Math.round(r.obs / w.gain * 100), resDay: r.day, resPillD: 'inline-block',
        expPts: exp.join(' '), obsPts: obs.join(' '), x0: X(0),
        ticks: [[-14, '−14 d'], [0, 'Partida'], [30, '30 d'], [60, '60 d'], [90, '90 d']].map(([d, t]) => ({ t, left: ((d + 14) / 104 * 100).toFixed(1) })) };
    } else res = { hasRes: false, noRes: true, resPillD: 'none', expPts: '', obsPts: '', x0: 0, ticks: [] };
    const checks = [7, 15, 30, 60, 90].map((d) => { const ok = w.res && d <= w.res.day; return { t: d + ' dias', mark: ok ? '✓ ' : '', bg: ok ? '#E9F4EC' : '#F4F5F6', fg: ok ? '#217A43' : '#74787C', fw: ok ? 600 : 400 }; });

    const pendSrc = w.pends || DEF_PEND[w.st];
    const pends = pendSrc.map(([t, sub, d0], i) => {
      const key = w.id + ':' + i; const chk = key in st.chk ? st.chk[key] : d0;
      return { t, sub, chk: chk ? 'true' : 'false', boxBg: chk ? '#202020' : '#FFFFFF', boxBd: chk ? '0' : '1.5px solid #9A9DA0', tickD: chk ? 'block' : 'none', fg: chk ? '#74787C' : '#202020',
        toggle: () => set({ chk: Object.assign({}, st.chk, { [key]: !chk }) }) };
    });
    const nOpen = pends.filter((p) => p.chk === 'false').length;
    const depSrc = (w.id === 'B-036' && st.dec[w.id] === 'approved') ? DEF_DEPS.son : DEF_DEPS[w.st];
    const deps = depSrc.map(([t, sub, s2, c]) => ({ t, sub, st: s2, c: DEP_C[c] }));
    const hypSrc = w.hyps || [[w.ivLong, 'Principal']];
    const HC = { Principal: ['#202020', '#EDEFF1'], 'Em avaliação': ['#2563A9', '#EAF1F9'], Descartada: ['#74787C', '#F4F5F6'] };
    const plan = w.plan || ['A definir', 'A definir', 'definida após a proposta'];

    const s = {
      id: w.id, campo: w.campo, met: w.met, miniUrl: MINI[w.mini][0], miniAlt: 'Maquete: ' + MINI[w.mini][1],
      stLabel: sg.label, stBg: sg.bg, stFg: sg.fg, attD: w.att ? 'inline-flex' : 'none',
      ivPrefix: w.st === 'inv' ? 'Investigação em curso' : w.st === 'apr' ? 'Intervenção proposta' : 'Intervenção',
      ivLower: w.iv.charAt(0).toLowerCase() + w.iv.slice(1), ivLong: w.ivLong, ivLongLower: w.ivLong.charAt(0).toLowerCase() + w.ivLong.slice(1),
      gainTxt: fmt(w.gain), cond: w.cond, condSub: w.condSub,
      nextLong: w.nextLong || DEF_NEXT[w.st], nextBar: w.att ? '#C9202D' : '#202020', journey: sg.journey,
      chance: ev[0], casos: ev[1], custo: ev[2], custoSub: ev[3],
      hyps: hypSrc.map(([t, s2]) => ({ t, st: s2, fg: HC[s2][0], bg: HC[s2][1] })),
      hasRisk: !!w.risk, risk: (w.risk || []).map((t) => ({ t })),
      hasExe: !!w.exe, noExe: !w.exe,
      exDay: w.exe ? w.exe.day : 0, exTotal: w.exe ? w.exe.total : 0,
      exPct: w.exe ? Math.min(100, Math.round(w.exe.day / w.exe.total * 100)) : 0,
      dayC: late ? '#A15C08' : '#202020', dayBar: late ? '#A15C08' : '#202020',
      exSonda: w.exe ? w.exe.sonda : '', exResp: w.exe ? 'Na locação desde ' + w.exe.since : '',
      exPrev: 'Previsto ' + ev[2], exReal: w.exe && w.exe.real ? w.exe.real : '—', exRealSub: w.exe && w.exe.real ? 'realizado' : 'a registrar',
      realC: late ? '#B42318' : '#202020',
      planNote: w.st === 'inv' ? 'A programação é definida depois que a proposta for validada.' : 'Programação ' + plan[2] + '.',
      plSonda: plan[0], plJanela: plan[1], plDias: w.plan ? ev[4] + ' dias' : '—',
      stepsTitle: w.exe ? 'Etapas do serviço' : 'Etapas previstas do serviço', steps,
      hasLog: !!(w.exe && w.exe.log), log: (w.exe && w.exe.log || []).map(([when, t]) => ({ when, t })),
      checks,
      pends, openTxt: nOpen ? nOpen + (nOpen > 1 ? ' abertas' : ' aberta') : 'Nenhuma aberta', openC: nOpen ? '#202020' : '#217A43',
      deps
    };
    Object.assign(s, res);

    // ação principal conforme o perfil
    const role = ROLES.find((r) => r[0] === st.role);
    const canApprove = w.st === 'apr';
    let primaryLabel = role[2], primaryHint = 'Ação principal do perfil ' + role[1].toLowerCase() + '.', dis = false, primary;
    if (st.role === 'gestor') {
      if (canApprove) primary = () => set({ sheet: 'approve' });
      else { dis = true; primaryHint = 'Nenhum investimento aguardando sua aprovação neste poço.'; primary = () => {}; }
    } else if (st.role === 'plan') primary = () => set({ view: 'crono' });
    else if (st.role === 'campo') primary = () => set({ sheet: 'field', tab: 'exec' });
    else if (st.role === 'res') primary = () => set({ sheet: 'result', tab: 'res' });
    else if (st.role === 'poco') primary = () => set({ sheet: 'program', tab: 'exec' });
    else primary = () => set({ sheet: 'eval' });

    const SHEETS = {
      approve: ['Aprovar investimento', 'O poço sai da fila e entra na programação de sondas. As premissas atuais ficam congeladas nesta decisão.', 'Aprovar', '#202020', 'Comentário (opcional)', 'Investimento aprovado. O poço foi para a programação de sondas.'],
      reject: ['Rejeitar intervenção', 'O poço volta para a investigação com o motivo registrado. O motivo vira dado de treino.', 'Rejeitar', '#B42318', 'Comentário (opcional)', 'Proposta rejeitada com motivo.'],
      eval: ['Registrar avaliação técnica', 'A avaliação fica no histórico da intervenção e na linha do tempo.', 'Registrar', '#202020', 'Avaliação', 'Avaliação técnica registrada'],
      info: ['Solicitar informações complementares', 'O pedido vai para o responsável pela etapa atual.', 'Enviar pedido', '#202020', 'O que você precisa saber?', 'Pedido de informações enviado'],
      field: ['Registrar atualização de campo', 'Registre ocorrências, alterações de escopo, atrasos e custos realizados.', 'Registrar', '#202020', 'Atualização', 'Atualização de campo registrada'],
      program: ['Validar programa de intervenção', 'Confirme a sequência de etapas, os materiais e a janela operacional.', 'Validar', '#202020', 'Observações (opcional)', 'Programa de intervenção validado'],
      result: ['Validar recuperação produtiva', 'Confirme se o ganho observado é estável o suficiente para encerrar a validação.', 'Validar', '#202020', 'Parecer técnico', 'Recuperação produtiva validada']};
    const sh = st.sheet ? SHEETS[st.sheet] : SHEETS.eval;

    const menuOpen = !!st.menu;
    const b36 = all.find((x) => x.id === 'B-036');
    return {
      nAttention: all.filter((x) => x.att).length,
      menuOpen, closeMenu: () => set({ menu: null }),
      roleLabel: role[1], roleExp: st.menu === 'role' ? 'true' : 'false', roleMenuD: st.menu === 'role' ? 'flex' : 'none',
      toggleRole: () => set({ menu: st.menu === 'role' ? null : 'role' }),
      roleOpts: ROLES.map(([k, label, act]) => ({ label, act, chk: k === st.role ? 'true' : 'false', mark: k === st.role ? '✓' : '', pick: () => set({ role: k, menu: null, toast: null }) })),
      scopes, inds, filters, anyFilter, views,
      clearFilters: () => set({ f: {}, ind: null, menu: null }),
      countTxt: rows.length + (rows.length === 1 ? ' poço' : ' poços') + (st.scope === 'mine' ? ' seus' : ' na carteira'),
      countShort: rows.length + (rows.length === 1 ? ' poço' : ' poços'),
      viewList: st.view === 'list', viewTable: st.view === 'table', viewCrono: st.view === 'crono',
      list, listEmpty: rows.length === 0,
      s, wtabs, tl,
      tabGeral: tab === 'geral', tabEng: tab === 'eng', tabExec: tab === 'exec', tabRes: tab === 'res',
      goCrono: () => set({ view: 'crono' }),
      goB036: () => pickWell('B-036', { view: 'list', scope: 'all', ind: null, f: {} }),
      goB118: () => pickWell('B-118', { view: 'list', scope: 'all', ind: null, f: {} }),
      goC061: () => pickWell('C-061', { view: 'list', scope: 'all', ind: null, f: {} }),
      b36Bg: b36.st === 'son' ? '#E4E6E8' : '#FFFFFF', b36Bd: b36.st === 'son' ? '0' : '1.5px dashed #74787C',
      b36Txt: b36.st === 'son' ? 'programada' : b36.st === 'inv' ? 'rejeitada' : 'aguarda aprovação',
      primary, primaryLabel, primaryHint, primaryDis: dis ? 'true' : 'false',
      primaryBg: dis ? '#EDEFF1' : '#202020', primaryFg: dis ? '#9A9DA0' : '#FFFFFF', primaryCur: dis ? 'default' : 'pointer',
      showReject: st.role === 'gestor' && canApprove,
      showSecondaryEval: st.role !== 'prod',
      openReject: () => set({ sheet: 'reject' }), openInfo: () => set({ sheet: 'info' }), openEval: () => set({ sheet: 'eval' }),
      openFieldNote: () => set({ sheet: 'field' }),
      hasToast: !!st.toast, toast: st.toast || '',
      sheetOpen: !!st.sheet, isReject: st.sheet === 'reject',
      sheetTitle: sh[0], sheetText: sh[1], confirmLabel: sh[2], confirmBg: sh[3], noteLabel: sh[4],
      closeSheet: () => set({ sheet: null }),
      stop: (e) => e.stopPropagation(),
      confirm: () => {
        const k = st.sheet;
        if (k === 'approve' || k === 'reject') set({ dec: Object.assign({}, st.dec, { [w.id]: k === 'approve' ? 'approved' : 'rejected' }), sheet: null, tab: null, tlOpen: null, toast: SHEETS[k][5] });
        else set({ notes: Object.assign({}, st.notes, { [w.id]: (st.notes[w.id] || []).concat([SHEETS[k][5]]) }), sheet: null, toast: SHEETS[k][5] + '.' });
      }
    };
  }
}

TrackingPage.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ minHeight: "100vh", background: "#EDEFF1", padding: "24px", boxSizing: "border-box" }}>
        {" "}
        <div style={{ maxWidth: "1392px", margin: "0 auto", background: "#FFFFFF", borderRadius: "12px", border: "1px solid rgba(0,0,0,0.14)", boxShadow: "0 24px 60px rgba(0,0,0,0.18)", overflow: "hidden", color: "#202020", fontSize: "13px" }}>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", minHeight: "30px", padding: "8px 16px", borderBottom: "1px solid #E3E3E8", background: "#F6F6F8", height: "18px" }}>
            {" "}
            <div style={{ display: "flex", gap: "8px", alignItems: "center" }} aria-hidden="true">
              {" "}
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FF5F57", display: "block" }}></span>
              {" "}
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#FEBC2E", display: "block" }}></span>
              {" "}
              <span style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#28C840", display: "block" }}></span>
              {" "}
            </div>
            {" "}
            <span style={{ paddingLeft: "12px", fontSize: "10.5px", fontWeight: "600", letterSpacing: "2.2px", textTransform: "uppercase", color: "#686B6E", whiteSpace: "nowrap" }}>
              {"Inteligência para campos maduros"}
            </span>
            {" "}
            <div style={{ flex: "1 1 40px" }}></div>
            {" "}
            <span style={{ fontSize: "11px", color: "#8A4B00", background: "#FFF3DC", border: "1px solid #F5D9A8", padding: "3px 8px", borderRadius: "999px" }}>
              {"Dados ilustrativos"}
            </span>
            {" "}
            <button style={{ border: "1px solid #D9D9DE", background: "#FFFFFF", borderRadius: "7px", padding: "5px 12px", fontSize: "12px", color: "#1D1D1F", cursor: "pointer" }}>
              {"Exportar PDF"}
            </button>
            {" "}
          </div>
          {" "}
          <div style={{ display: "flex", flexWrap: "wrap", alignItems: "stretch" }}>
            {" "}
            <nav aria-label="Navegação" style={{ flex: "0 0 220px", background: "#F7F7F7", borderRight: "1px solid #EDEFF1", padding: "14px 10px 12px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "2px" }}>
              {" "}
              <Link aria-label="Revantis, início" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "4px 8px 16px", textDecoration: "none", color: "#202020" }} to="/ranking">
                <svg width="24" height="24" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.5 3h5v18h-5z" fill="#202020"></path>
                  <path d="M11 13.2h4.6L21 21h-5.4z" fill="#202020"></path>
                  <path d="M8.5 3h5a5.1 5.1 0 0 1 0 10.2h-5v-3.7h4.6a1.4 1.4 0 0 0 0-2.8H8.5z" fill="#C9202D"></path>
                </svg>
                <span style={{ fontSize: "20px", fontWeight: "800", letterSpacing: "-0.8px", lineHeight: "1" }}>
                  {"revantis"}
                  <span style={{ color: "#C9202D" }}>
                    {"."}
                  </span>
                </span>
              </Link>
              {" "}
              <div style={{ fontSize: "11px", fontWeight: "600", color: "#6E6E73", padding: "8px 8px 4px" }}>
                {"Fluxo"}
              </div>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/ranking">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 4h10M3 8h7M3 12h4"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Ranking de poços"}
                </span>
                <span style={{ fontSize: "11px", color: "#6E6E73" }}>
                  {"12"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/pocos/POCO-B-036">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M8 2v12M5 14h6M6 5h4"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Ficha do poço"}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", background: "#C9202D", color: "#FFFFFF", boxShadow: "0 2px 8px rgba(201,32,45,0.28)" }} aria-current="page" to="/acompanhamento">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <rect x="2.5" y="3.5" width="11" height="10" rx="1.5"></rect>
                  <path d="M2.5 6.5h11M5.5 2v3M10.5 2v3"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Acompanhamento"}
                </span>
                <span style={{ fontSize: "11px", background: "rgba(255,255,255,0.25)", borderRadius: "999px", padding: "0 6px" }}>
                  {v.nAttention}
                </span>
              </Link>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/resultados">
                {" "}
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M2.5 13.5h11M4.5 11V8M8 11V4.5M11.5 11V6.5"></path>
                </svg>
                {" "}
                <span style={{ flex: "1" }}>
                  {"Resultados"}
                </span>
              </Link>
              {" "}
              <div style={{ fontSize: "11px", fontWeight: "600", color: "#6E6E73", padding: "14px 8px 4px" }}>
                {"Carteira"}
              </div>
              {" "}
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M2 5.5l6-3 6 3-6 3-6-3zM2 10.5l6 3 6-3"></path>
                </svg>
                <span>
                  {"Campos"}
                </span>
              </a>
              {" "}
              <a href="#" style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }}>
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 4h10M3 8h10M3 12h10"></path>
                </svg>
                <span>
                  {"Premissas"}
                </span>
              </a>
              {" "}
              <Link style={{ display: "flex", alignItems: "center", gap: "8px", padding: "6px 8px", borderRadius: "6px", color: "#1D1D1F" }} to="/resultados">
                <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                  <path d="M3 3h4v10H3zM9 3h4v10H9z"></path>
                </svg>
                <span>
                  {"Biblioteca de casos"}
                </span>
              </Link>
              {" "}
            </nav>
            {" "}
            <main style={{ flex: "999 1 560px", minWidth: "0", position: "relative", background: "#FFFFFF", padding: "20px 24px 24px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "14px" }}>
              {" "}
              {v.menuOpen ? (
                <>
                  <div onClick={v.closeMenu} style={{ position: "fixed", inset: "0", zIndex: "40" }}></div>
                </>
              ) : null}
              {" "}
              <header style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", gap: "16px", flexWrap: "wrap" }}>
                {" "}
                <div style={{ display: "flex", flexDirection: "column", gap: "6px", minWidth: "0" }}>
                  {" "}
                  <h1 style={{ margin: "0", lineHeight: "1.1" }}>
                    {"Acompanhamento"}
                  </h1>
                  {" "}
                </div>
                {" "}
                <div className="seg" role="group" aria-label="Escopo" style={{ display: "none" }}>
                  {" "}
                  {(v.scopes || []).map((sc: any, $index: number) => (
                    <Fragment key={$index}>
                      <button type="button" className="segb" aria-pressed={sc.on} onClick={sc.pick} style={{ background: sc.bg, color: "#202020", fontWeight: sc.fw, boxShadow: sc.sh, display: "none" }}>
                        {sc.label}
                      </button>
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </header>
              {" "}
              <div role="group" aria-label="Indicadores da carteira (funcionam como filtro)" style={{ display: "grid", gridTemplateColumns: "repeat(6,minmax(0,1fr))", gap: "8px" }}>
                {" "}
                {(v.inds || []).map((d: any, $index: number) => (
                  <Fragment key={$index}>
                    {" "}
                    <button type="button" aria-pressed={d.on} onClick={d.pick} title="Filtrar a carteira. Os filtros podem se sobrepor." style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "2px", padding: "9px 12px 10px", borderRadius: "10px", border: `1px solid ${s_(d.bd)}`, background: d.bg, cursor: "pointer", textAlign: "left", fontFamily: "inherit", transition: "background .15s,border-color .15s" }}>
                      {" "}
                      <span style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "-0.4px", lineHeight: "1.1", color: d.numC, fontVariantNumeric: "tabular-nums" }}>
                        {d.n}
                      </span>
                      {" "}
                      <span style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "12px", color: "#3A3D40", whiteSpace: "nowrap" }}>
                        <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: d.dot }}></span>
                        {d.label}
                      </span>
                      {" "}
                    </button>
                    {" "}
                  </Fragment>
                ))}
                {" "}
              </div>
              {" "}
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap" }}>
                {" "}
                {(v.filters || []).map((f: any, $index: number) => (
                  <Fragment key={$index}>
                    {" "}
                    <div style={{ position: "relative" }}>
                      {" "}
                      <button type="button" onClick={f.toggle} aria-haspopup="menu" aria-expanded={f.exp} className="fpill" style={{ border: `1px solid ${s_(f.bd)}`, background: f.bg, color: "#202020" }}>
                        <span style={{ color: "#74787C" }}>
                          {f.label}
                        </span>
                        <span style={{ fontWeight: f.fw }}>
                          {f.val}
                        </span>
                        <svg width="9" height="9" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
                          <path d="M2 3.5l3 3 3-3"></path>
                        </svg>
                      </button>
                      {" "}
                      <div role="menu" className="menu" style={{ display: f.menuD }}>
                        {" "}
                        {(f.opts || []).map((o: any, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" role="menuitemradio" aria-checked={o.chk} onClick={o.pick} className="mi">
                              <span style={{ width: "12px", color: "#C9202D", fontWeight: "700" }}>
                                {o.mark}
                              </span>
                              {o.label}
                            </button>
                          </Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </Fragment>
                ))}
                {" "}
                {v.anyFilter ? (
                  <>
                    <button type="button" onClick={v.clearFilters} style={{ border: "0", background: "transparent", fontSize: "12px", color: "#C9202D", fontWeight: "600", cursor: "pointer", padding: "0 6px" }}>
                      {"Limpar filtros"}
                    </button>
                  </>
                ) : null}
                {" "}
                <div style={{ flex: "1 1 20px" }}></div>
                {" "}
                <div className="seg" role="group" aria-label="Visualização">
                  {" "}
                  {(v.views || []).map((v: any, $index: number) => (
                    <Fragment key={$index}>
                      <button type="button" className="segb" aria-pressed={v.on} onClick={v.pick} style={{ background: v.bg, color: "#202020", fontWeight: v.fw, boxShadow: v.sh }}>
                        {v.label}
                      </button>
                    </Fragment>
                  ))}
                  {" "}
                </div>
                {" "}
              </div>
              {" "}
              {v.viewList ? (
                <>
                  {" "}
                  <div style={{ display: "flex", border: "1px solid #E3E5E7", borderRadius: "10px", overflow: "hidden", minHeight: "620px", background: "#FFFFFF" }}>
                    {" "}
                    <aside aria-label="Carteira de intervenções" style={{ flex: "0 0 256px", borderRight: "1px solid #EDEFF1", background: "#FBFBFB", display: "flex", flexDirection: "column", minWidth: "0" }}>
                      {" "}
                      <div style={{ padding: "14px 14px 4px", fontSize: "13px", fontWeight: "600" }}>
                        {"Carteira de intervenções"}
                      </div>
                      {" "}
                      <div style={{ display: "flex", flexDirection: "column", gap: "1px", padding: "4px 6px 10px", overflowY: "auto", maxHeight: "680px" }}>
                        {" "}
                        {(v.list || []).map((w: any, $index: number) => (
                          <Fragment key={$index}>
                            {" "}
                            <button type="button" className="wi" aria-current={w.cur} onClick={w.pick} title={w.stShort} style={{ background: w.bg, boxShadow: w.sh, flexDirection: "column", gap: "3px", padding: "10px 12px" }}>
                              {" "}
                              <span style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "8px", width: "100%" }}>
                                <span style={{ display: "flex", alignItems: "center", gap: "7px", minWidth: "0" }}>
                                  <span aria-label={w.stShort} style={{ flex: "0 0 7px", width: "7px", height: "7px", borderRadius: "50%", background: w.dot }}></span>
                                  <b style={{ fontWeight: "600", fontSize: "13px", whiteSpace: "nowrap" }}>
                                    {"POÇO-"}{w.id}
                                  </b>
                                </span>
                                <span style={{ fontSize: "12.5px", fontWeight: "600", color: "#217A43", whiteSpace: "nowrap", fontVariantNumeric: "tabular-nums" }}>
                                  {w.gainTxt}{" "}
                                  <span style={{ fontSize: "11px", fontWeight: "500" }}>
                                    {"bbl/d"}
                                  </span>
                                </span>
                              </span>
                              {" "}
                              <span style={{ paddingLeft: "14px", fontSize: "12px", color: w.nextC, fontWeight: w.nextW, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis", maxWidth: "calc(100% - 14px)" }}>
                                {w.next}
                              </span>
                              {" "}
                            </button>
                            {" "}
                          </Fragment>
                        ))}
                        {" "}
                        {v.listEmpty ? (
                          <>
                            {" "}
                            <div style={{ padding: "24px 10px", textAlign: "center", fontSize: "12.5px", color: "#686B6E", display: "flex", flexDirection: "column", gap: "8px", alignItems: "center" }}>
                              {"Nenhum poço com esses filtros."}
                              <button type="button" onClick={v.clearFilters} style={{ border: "1px solid #DCDEE0", background: "#FFFFFF", borderRadius: "6px", height: "28px", padding: "0 10px", fontSize: "12px", cursor: "pointer" }}>
                                {"Limpar filtros"}
                              </button>
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                      </div>
                      {" "}
                    </aside>
                    {" "}
                    <section aria-label="Workspace técnico do poço" style={{ flex: "1 1 0", minWidth: "0", padding: "18px 22px 22px", display: "flex", flexDirection: "column", gap: "16px", width: "439px" }}>
                      {" "}
                      <header style={{ display: "flex", gap: "14px", alignItems: "center" }}>
                        {" "}
                        <span style={{ flex: "0 0 72px", width: "72px", height: "72px", borderRadius: "10px", background: "#EDEFF1", display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden" }}>
                          <img src={v.s.miniUrl} alt={v.s.miniAlt} style={{ width: "84px", height: "84px", objectFit: "contain" }} />
                        </span>
                        {" "}
                        <div style={{ flex: "1", minWidth: "0", display: "flex", flexDirection: "column", gap: "3px" }}>
                          {" "}
                          <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                            {v.s.campo}{" · "}{v.s.met}
                          </span>
                          {" "}
                          <div style={{ display: "flex", alignItems: "center", gap: "8px", flexWrap: "wrap" }}>
                            <h2 style={{ margin: "0", fontSize: "20px", fontWeight: "600", letterSpacing: "-0.3px" }}>
                              {"POÇO-"}{v.s.id}
                            </h2>
                            <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", height: "22px", padding: "0 9px 0 7px", borderRadius: "999px", background: v.s.stBg, color: v.s.stFg, fontSize: "12px", fontWeight: "600", whiteSpace: "nowrap" }}>
                              <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: "currentColor" }}></span>
                              {v.s.stLabel}
                            </span>
                          </div>
                          {" "}
                          <span style={{ fontSize: "12.5px", color: "#3A3D40" }}>
                            {v.s.ivPrefix}{": "}
                            <b style={{ fontWeight: "600" }}>
                              {v.s.ivLongLower}
                            </b>
                          </span>
                          {" "}
                        </div>
                        {" "}
                        <Link style={{ alignSelf: "flex-start", fontSize: "12px", fontWeight: "600", color: "#202020", whiteSpace: "nowrap", paddingTop: "4px" }} to="/pocos/POCO-B-036">
                          {"Ficha do poço →"}
                        </Link>
                        {" "}
                      </header>
                      {" "}
                      <div className="seg" role="tablist" aria-label="Abas do workspace" style={{ alignSelf: "flex-start" }}>
                        {" "}
                        {(v.wtabs || []).map((t: any, $index: number) => (
                          <Fragment key={$index}>
                            <button type="button" role="tab" aria-selected={t.on} onClick={t.pick} className="segb" style={{ background: t.bg, color: "#202020", fontWeight: t.fw, boxShadow: t.sh, padding: "0 14px" }}>
                              {t.label}
                            </button>
                          </Fragment>
                        ))}
                        {" "}
                      </div>
                      {" "}
                      {v.tabGeral ? (
                        <>
                          {" "}
                          <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", borderTop: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                              {" "}
                              <div style={{ padding: "12px 14px 12px 0", display: "flex", flexDirection: "column", gap: "3px" }}>
                                <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                  {"Ganho produtivo esperado"}
                                </span>
                                <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", color: "#217A43", lineHeight: "1.15" }}>
                                  {v.s.gainTxt}{" "}
                                  <span style={{ fontSize: "13px", fontWeight: "500" }}>
                                    {"bbl/d"}
                                  </span>
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "3px" }}>
                                <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                  {"Condição registrada"}
                                </span>
                                <span style={{ fontSize: "14px", fontWeight: "600", lineHeight: "1.3" }}>
                                  {v.s.cond}
                                </span>
                                <span style={{ fontSize: "11.5px", color: "#74787C", lineHeight: "1.35" }}>
                                  {v.s.condSub}
                                </span>
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <div style={{ display: "flex", gap: "12px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "10px", background: "#F7F7F7" }}>
                              {" "}
                              <span aria-hidden="true" style={{ flex: "0 0 3px", alignSelf: "stretch", borderRadius: "2px", background: v.s.nextBar }}></span>
                              {" "}
                              <div style={{ flex: "1", display: "flex", flexDirection: "column", gap: "4px" }}>
                                {" "}
                                <span style={{ fontSize: "13px", fontWeight: "600" }}>
                                  {"Próxima atuação da engenharia"}
                                </span>
                                {" "}
                                <span style={{ fontSize: "13px", lineHeight: "1.5", color: "#3A3D40" }}>
                                  {v.s.nextLong}
                                </span>
                                {" "}
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <section aria-label="Progresso da intervenção" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                              {" "}
                              <span style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"Progresso da intervenção"}
                              </span>
                              {" "}
                              <div style={{ display: "flex", flexDirection: "column" }}>
                                {" "}
                                {(v.tl || []).map((t: any, $index: number) => (
                                  <Fragment key={$index}>
                                    {" "}
                                    <div style={{ position: "relative", paddingLeft: "30px" }}>
                                      {" "}
                                      <span aria-hidden="true" style={{ position: "absolute", left: "8px", top: "26px", bottom: "-4px", width: "2px", borderRadius: "1px", background: t.line, display: t.lineD }}></span>
                                      {" "}
                                      <span aria-hidden="true" style={{ position: "absolute", left: "0", top: "8px", width: "18px", height: "18px", borderRadius: "50%", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", color: "#FFFFFF", background: t.mBg, border: t.mBd }}>
                                        {t.mark}
                                      </span>
                                      {" "}
                                      <button type="button" onClick={t.toggle} aria-expanded={t.exp} style={{ width: "100%", display: "flex", alignItems: "center", gap: "8px", border: "0", background: "transparent", padding: "8px 0", textAlign: "left", cursor: "pointer", fontFamily: "inherit", color: "#202020" }}>
                                        {" "}
                                        <span style={{ flex: "1", fontSize: "13px", fontWeight: t.fw, color: t.fg }}>
                                          {t.title}
                                        </span>
                                        {" "}
                                        <span style={{ fontSize: "11.5px", color: "#74787C", fontVariantNumeric: "tabular-nums" }}>
                                          {t.date}
                                        </span>
                                        {" "}
                                        <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#74787C" strokeWidth="1.5" aria-hidden="true" style={{ transform: t.rot, transition: "transform .15s" }}>
                                          <path d="M3.5 2l3 3-3 3"></path>
                                        </svg>
                                        {" "}
                                      </button>
                                      {" "}
                                      {t.open ? (
                                        <>
                                          {" "}
                                          <div className="fade" style={{ margin: "0 0 10px", padding: "10px 12px", borderRadius: "8px", background: t.boxBg, display: "flex", flexDirection: "column", gap: "5px" }}>
                                            {" "}
                                            {(t.lines || []).map((l: any, $index: number) => (
                                              <Fragment key={$index}>
                                                <span style={{ display: "flex", gap: "7px", fontSize: "12.5px", lineHeight: "1.45", color: "#3A3D40" }}>
                                                  <span aria-hidden="true" style={{ flex: "0 0 4px", width: "4px", height: "4px", borderRadius: "50%", background: "#9A9DA0", marginTop: "7px" }}></span>
                                                  {l.t}
                                                </span>
                                              </Fragment>
                                            ))}
                                            {" "}
                                            <span style={{ fontSize: "11.5px", color: "#74787C", marginTop: "2px" }}>
                                              {t.meta}
                                            </span>
                                            {" "}
                                          </div>
                                          {" "}
                                        </>
                                      ) : null}
                                      {" "}
                                    </div>
                                    {" "}
                                  </Fragment>
                                ))}
                                {" "}
                              </div>
                              {" "}
                            </section>
                            {" "}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.tabEng ? (
                        <>
                          {" "}
                          <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "grid", gridTemplateColumns: "repeat(2,minmax(0,1fr))", borderTop: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                              {" "}
                              <div style={{ padding: "12px 14px 12px 0", display: "flex", flexDirection: "column", gap: "4px" }}>
                                <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                  {"Casos parecidos"}
                                </span>
                                <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", lineHeight: "1.15" }}>
                                  {v.s.chance}{"% "}
                                  <span style={{ fontSize: "12px", fontWeight: "500", color: "#686B6E" }}>
                                    {"deram certo"}
                                  </span>
                                </span>
                                <span aria-hidden="true" style={{ height: "4px", borderRadius: "2px", background: "#EDEFF1", position: "relative", overflow: "hidden", display: "block", margin: "2px 0" }}>
                                  <span style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: `${s_(v.s.chance)}%`, background: "#217A43", display: "block" }}></span>
                                </span>
                                <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                  {v.s.casos}
                                </span>
                              </div>
                              {" "}
                              <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "4px" }}>
                                <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                  {"Custo típico (SOP)"}
                                </span>
                                <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", lineHeight: "1.15" }}>
                                  {v.s.custo}
                                </span>
                                <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                  {v.s.custoSub}
                                </span>
                              </div>
                              {" "}
                            </div>
                            {" "}
                            <section style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                              {" "}
                              <span style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"Hipóteses da engenharia"}
                              </span>
                              {" "}
                              {(v.s.hyps || []).map((h: any, $index: number) => (
                                <Fragment key={$index}>
                                  {" "}
                                  <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "9px 0", borderBottom: "1px solid #EDEFF1" }}>
                                    {" "}
                                    <span style={{ flex: "1", fontSize: "13px", lineHeight: "1.4" }}>
                                      {h.t}
                                    </span>
                                    {" "}
                                    <span style={{ fontSize: "11.5px", fontWeight: "600", borderRadius: "999px", padding: "2px 8px", background: h.bg, color: h.fg, whiteSpace: "nowrap" }}>
                                      {h.st}
                                    </span>
                                    {" "}
                                  </div>
                                  {" "}
                                </Fragment>
                              ))}
                              {" "}
                            </section>
                            {" "}
                            {v.s.hasRisk ? (
                              <>
                                {" "}
                                <section aria-label="Riscos" style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "10px", background: "#FBF4EA" }}>
                                  {" "}
                                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#A15C08" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 16px", marginTop: "1px" }}>
                                    <path d="M8 2l6.5 11.5h-13z"></path>
                                    <path d="M8 6.5v3.2M8 11.6v.1"></path>
                                  </svg>
                                  {" "}
                                  <div style={{ display: "flex", flexDirection: "column", gap: "5px" }}>
                                    <span style={{ fontSize: "12.5px", fontWeight: "600", color: "#A15C08" }}>
                                      {"Riscos e o que ainda falta"}
                                    </span>
                                    {" "}
                                    {(v.s.risk || []).map((r: any, $index: number) => (
                                      <Fragment key={$index}>
                                        <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#3A3D40" }}>
                                          {r.t}
                                        </span>
                                      </Fragment>
                                    ))}
                                    {" "}
                                  </div>
                                  {" "}
                                </section>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.tabExec ? (
                        <>
                          {" "}
                          <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            {v.s.hasExe ? (
                              <>
                                {" "}
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", borderTop: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                                  {" "}
                                  <div style={{ padding: "12px 14px 12px 0", display: "flex", flexDirection: "column", gap: "4px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Tempo de intervenção"}
                                    </span>
                                    <span style={{ fontSize: "22px", fontWeight: "600", letterSpacing: "-0.3px", lineHeight: "1.15", color: v.s.dayC }}>
                                      {"Dia "}{v.s.exDay}{" "}
                                      <span style={{ fontSize: "13px", fontWeight: "500", color: "#686B6E" }}>
                                        {"de "}{v.s.exTotal}
                                      </span>
                                    </span>
                                    <span aria-hidden="true" style={{ height: "4px", borderRadius: "2px", background: "#EDEFF1", position: "relative", overflow: "hidden", display: "block", margin: "3px 0 1px" }}>
                                      <span style={{ position: "absolute", left: "0", top: "0", bottom: "0", width: `${s_(v.s.exPct)}%`, background: v.s.dayBar, display: "block" }}></span>
                                    </span>
                                    <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                      {"Tempo decorrido frente ao prazo previsto"}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "4px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Sonda"}
                                    </span>
                                    <span style={{ fontSize: "15px", fontWeight: "600" }}>
                                      {v.s.exSonda}
                                    </span>
                                    <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                      {v.s.exResp}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "4px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Custo previsto · realizado"}
                                    </span>
                                    <span style={{ fontSize: "15px", fontWeight: "600", fontVariantNumeric: "tabular-nums" }}>
                                      {v.s.exPrev}
                                    </span>
                                    <span style={{ fontSize: "12.5px", fontWeight: "600", color: v.s.realC, fontVariantNumeric: "tabular-nums" }}>
                                      {v.s.exReal}{" "}
                                      <span style={{ fontWeight: "400", color: "#74787C" }}>
                                        {v.s.exRealSub}
                                      </span>
                                    </span>
                                  </div>
                                  {" "}
                                </div>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            {v.s.noExe ? (
                              <>
                                {" "}
                                <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                  <span style={{ fontSize: "15px", fontWeight: "600" }}>
                                    {"Programação proposta"}
                                  </span>
                                  <span style={{ fontSize: "12.5px", color: "#686B6E" }}>
                                    {v.s.planNote}
                                  </span>
                                </div>
                                {" "}
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", borderTop: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                                  {" "}
                                  <div style={{ padding: "12px 14px 12px 0", display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Sonda"}
                                    </span>
                                    <span style={{ fontSize: "14px", fontWeight: "600" }}>
                                      {v.s.plSonda}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Janela operacional"}
                                    </span>
                                    <span style={{ fontSize: "14px", fontWeight: "600" }}>
                                      {v.s.plJanela}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Duração prevista"}
                                    </span>
                                    <span style={{ fontSize: "14px", fontWeight: "600" }}>
                                      {v.s.plDias}
                                    </span>
                                  </div>
                                  {" "}
                                </div>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            <section aria-label="Etapas do serviço" style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                              {" "}
                              <span style={{ fontSize: "15px", fontWeight: "600", marginBottom: "4px" }}>
                                {v.s.stepsTitle}
                              </span>
                              {" "}
                              {(v.s.steps || []).map((p: any, $index: number) => (
                                <Fragment key={$index}>
                                  {" "}
                                  <div style={{ display: "flex", alignItems: "center", gap: "10px", padding: "8px 0", borderBottom: "1px solid #EDEFF1" }}>
                                    {" "}
                                    <span aria-hidden="true" style={{ width: "18px", height: "18px", borderRadius: "50%", boxSizing: "border-box", flex: "0 0 18px", display: "flex", alignItems: "center", justifyContent: "center", fontSize: "10px", fontWeight: "700", color: "#FFFFFF", background: p.bg, border: p.bd }}>
                                      {p.mark}
                                    </span>
                                    {" "}
                                    <span style={{ flex: "1", fontSize: "13px", fontWeight: p.fw, color: p.fg }}>
                                      {p.label}
                                    </span>
                                    {" "}
                                    <span style={{ fontSize: "11.5px", color: p.tagC, fontWeight: "600" }}>
                                      {p.tag}
                                    </span>
                                    {" "}
                                  </div>
                                  {" "}
                                </Fragment>
                              ))}
                              {" "}
                            </section>
                            {" "}
                            {v.s.hasLog ? (
                              <>
                                {" "}
                                <section aria-label="Ocorrências" style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                                  {" "}
                                  <span style={{ fontSize: "15px", fontWeight: "600" }}>
                                    {"Ocorrências de campo"}
                                  </span>
                                  {" "}
                                  {(v.s.log || []).map((g: any, $index: number) => (
                                    <Fragment key={$index}>
                                      <div style={{ display: "flex", gap: "12px", fontSize: "12.5px", lineHeight: "1.45" }}>
                                        <span style={{ flex: "0 0 84px", color: "#74787C", fontVariantNumeric: "tabular-nums" }}>
                                          {g.when}
                                        </span>
                                        <span style={{ color: "#3A3D40" }}>
                                          {g.t}
                                        </span>
                                      </div>
                                    </Fragment>
                                  ))}
                                  {" "}
                                </section>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            <div style={{ display: "flex", gap: "8px", flexWrap: "wrap" }}>
                              {" "}
                              {v.s.hasExe ? (
                                <>
                                  <button type="button" onClick={v.openFieldNote} style={{ height: "32px", padding: "0 14px", border: "0", borderRadius: "6px", background: "#202020", color: "#FFFFFF", fontSize: "12.5px", fontWeight: "600", cursor: "pointer" }}>
                                    {"Registrar atualização de campo"}
                                  </button>
                                </>
                              ) : null}
                              {" "}
                              <button type="button" onClick={v.goCrono} style={{ height: "32px", padding: "0 14px", border: "1px solid #DCDEE0", borderRadius: "6px", background: "#FFFFFF", color: "#202020", fontSize: "12.5px", cursor: "pointer" }}>
                                {"Ver no cronograma de sondas"}
                              </button>
                              {" "}
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      {v.tabRes ? (
                        <>
                          {" "}
                          <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                            {" "}
                            <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
                              <span style={{ fontSize: "15px", fontWeight: "600" }}>
                                {"Desempenho pós-intervenção"}
                              </span>
                              <span style={{ display: v.s.resPillD, fontSize: "11.5px", fontWeight: "600", borderRadius: "999px", padding: "2px 8px", background: "#E9F4EC", color: "#217A43" }}>
                                {"Em validação · dia "}{v.s.resDay}
                              </span>
                            </div>
                            {" "}
                            {v.s.hasRes ? (
                              <>
                                {" "}
                                <div style={{ display: "grid", gridTemplateColumns: "repeat(3,minmax(0,1fr))", borderTop: "1px solid #EDEFF1", borderBottom: "1px solid #EDEFF1" }}>
                                  {" "}
                                  <div style={{ padding: "12px 14px 12px 0", display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Ganho previsto"}
                                    </span>
                                    <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", lineHeight: "1.15" }}>
                                      {v.s.gainTxt}
                                    </span>
                                    <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                      {"bbl/dia"}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Ganho observado"}
                                    </span>
                                    <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", lineHeight: "1.15", color: "#217A43" }}>
                                      {v.s.obsTxt}
                                    </span>
                                    <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                      {"bbl/dia"}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ padding: "12px 14px", borderLeft: "1px solid #EDEFF1", display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "11.5px", color: "#686B6E" }}>
                                      {"Atingimento"}
                                    </span>
                                    <span style={{ fontSize: "24px", fontWeight: "600", letterSpacing: "-0.4px", lineHeight: "1.15" }}>
                                      {v.s.pct}{"%"}
                                    </span>
                                    <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                      {"do ganho previsto"}
                                    </span>
                                  </div>
                                  {" "}
                                </div>
                                {" "}
                                <div style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                                  {" "}
                                  <div style={{ display: "flex", gap: "16px", fontSize: "11.5px", color: "#3A3D40" }}>
                                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                      <span style={{ width: "16px", height: "0", borderTop: "2px dashed #202020", display: "block" }}></span>
                                      {"Produção esperada"}
                                    </span>
                                    <span style={{ display: "flex", alignItems: "center", gap: "6px" }}>
                                      <span style={{ width: "16px", height: "2px", background: "#217A43", display: "block" }}></span>
                                      {"Produção observada"}
                                    </span>
                                  </div>
                                  {" "}
                                  <div style={{ position: "relative", height: "150px", borderBottom: "1px solid #DCDEE0" }}>
                                    {" "}
                                    <svg viewBox="0 0 600 150" preserveAspectRatio="none" width="100%" height="150" aria-label="Produção esperada e observada" style={{ display: "block", overflow: "visible" }}>
                                      {" "}
                                      <line x1={v.s.x0} y1="0" x2={v.s.x0} y2="150" stroke="#C7C9CB" strokeDasharray="3 3" vectorEffect="non-scaling-stroke"></line>
                                      {" "}
                                      <polyline points={v.s.expPts} fill="none" stroke="#202020" strokeWidth="1.5" strokeDasharray="5 4" vectorEffect="non-scaling-stroke"></polyline>
                                      {" "}
                                      <polyline points={v.s.obsPts} fill="none" stroke="#217A43" strokeWidth="2" vectorEffect="non-scaling-stroke"></polyline>
                                      {" "}
                                    </svg>
                                    {" "}
                                  </div>
                                  {" "}
                                  <div style={{ position: "relative", height: "14px", fontSize: "11px", color: "#74787C" }}>
                                    {" "}
                                    {(v.s.ticks || []).map((k: any, $index: number) => (
                                      <Fragment key={$index}>
                                        <span style={{ position: "absolute", left: `${s_(k.left)}%`, transform: "translateX(-50%)", whiteSpace: "nowrap" }}>
                                          {k.t}
                                        </span>
                                      </Fragment>
                                    ))}
                                    {" "}
                                  </div>
                                  {" "}
                                </div>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            {v.s.noRes ? (
                              <>
                                {" "}
                                <div style={{ padding: "14px", borderRadius: "10px", background: "#F7F7F7", display: "flex", flexDirection: "column", gap: "4px" }}>
                                  <span style={{ fontSize: "13px", fontWeight: "600" }}>
                                    {"Aguardando a partida do poço"}
                                  </span>
                                  <span style={{ fontSize: "12.5px", lineHeight: "1.5", color: "#3A3D40" }}>
                                    {"A comparação entre produção esperada e observada aparece aqui quando o poço voltar a produzir."}
                                  </span>
                                </div>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                            <section style={{ display: "flex", flexDirection: "column", gap: "8px" }}>
                              {" "}
                              <span style={{ fontSize: "13px", fontWeight: "600" }}>
                                {"Avaliações após a partida"}
                              </span>
                              {" "}
                              <div style={{ display: "flex", gap: "6px", flexWrap: "wrap" }}>
                                {" "}
                                {(v.s.checks || []).map((c: any, $index: number) => (
                                  <Fragment key={$index}>
                                    <span style={{ display: "inline-flex", alignItems: "center", gap: "5px", height: "26px", padding: "0 10px", borderRadius: "6px", fontSize: "12px", background: c.bg, color: c.fg, fontWeight: c.fw }}>
                                      {c.mark}{c.t}
                                    </span>
                                  </Fragment>
                                ))}
                                {" "}
                              </div>
                              {" "}
                              <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                {"Períodos configuráveis por tipo de serviço. Os resultados alimentam a biblioteca de casos da Revantis."}
                              </span>
                              {" "}
                            </section>
                            {" "}
                            {v.s.hasRes ? (
                              <>
                                {" "}
                                <div style={{ display: "flex", gap: "12px", padding: "12px 14px", borderRadius: "10px", background: "#F7F7F7" }}>
                                  <span aria-hidden="true" style={{ flex: "0 0 3px", alignSelf: "stretch", borderRadius: "2px", background: "#202020" }}></span>
                                  <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                                    <span style={{ fontSize: "13px", fontWeight: "600" }}>
                                      {"Próximo passo"}
                                    </span>
                                    <span style={{ fontSize: "13px", lineHeight: "1.5", color: "#3A3D40" }}>
                                      {v.s.nextLong}
                                    </span>
                                  </div>
                                </div>
                                {" "}
                              </>
                            ) : null}
                            {" "}
                          </div>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                    </section>
                    {" "}
                    <aside aria-label="Inspector" style={{ flex: "0 0 300px", borderLeft: "1px solid #EDEFF1", background: "#FBFBFB", padding: "16px 16px 18px", boxSizing: "border-box", display: "flex", flexDirection: "column", gap: "16px", minWidth: "0" }}>
                      {" "}
                      <span style={{ fontSize: "17px", fontWeight: "600", letterSpacing: "-0.2px" }}>
                        {"O que precisa de atenção"}
                      </span>
                      {" "}
                      <section style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
                        {" "}
                        <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", marginBottom: "4px" }}>
                          <span style={{ fontSize: "13px", fontWeight: "600" }}>
                            {"Pendências técnicas"}
                          </span>
                          <span style={{ fontSize: "11.5px", color: v.s.openC, fontWeight: "600" }}>
                            {v.s.openTxt}
                          </span>
                        </div>
                        {" "}
                        {(v.s.pends || []).map((p: any, $index: number) => (
                          <Fragment key={$index}>
                            {" "}
                            <button type="button" role="checkbox" aria-checked={p.chk} onClick={p.toggle} style={{ display: "flex", gap: "10px", alignItems: "flex-start", border: "0", background: "transparent", padding: "7px 0", textAlign: "left", cursor: "pointer", fontFamily: "inherit", color: "#202020" }}>
                              {" "}
                              <span aria-hidden="true" style={{ flex: "0 0 16px", width: "16px", height: "16px", marginTop: "1px", borderRadius: "4px", boxSizing: "border-box", display: "flex", alignItems: "center", justifyContent: "center", background: p.boxBg, border: p.boxBd }}>
                                <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: p.tickD }}>
                                  <path d="M2 5.2l2 2 4-4.4"></path>
                                </svg>
                              </span>
                              {" "}
                              <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                                <span style={{ fontSize: "13px", color: p.fg }}>
                                  {p.t}
                                </span>
                                <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                  {p.sub}
                                </span>
                              </span>
                              {" "}
                            </button>
                            {" "}
                          </Fragment>
                        ))}
                        {" "}
                      </section>
                      {" "}
                      <section style={{ display: "flex", flexDirection: "column", gap: "2px", paddingTop: "12px", borderTop: "1px solid #EDEFF1" }}>
                        {" "}
                        <span style={{ fontSize: "13px", fontWeight: "600", marginBottom: "4px" }}>
                          {"Dependências externas"}
                        </span>
                        {" "}
                        {(v.s.deps || []).map((d: any, $index: number) => (
                          <Fragment key={$index}>
                            {" "}
                            <div style={{ display: "flex", gap: "10px", alignItems: "flex-start", padding: "6px 0" }}>
                              {" "}
                              <span aria-hidden="true" style={{ flex: "0 0 8px", width: "8px", height: "8px", borderRadius: "50%", marginTop: "5px", background: d.c }}></span>
                              {" "}
                              <span style={{ display: "flex", flexDirection: "column", gap: "1px" }}>
                                <span style={{ fontSize: "13px" }}>
                                  {d.t}
                                </span>
                                <span style={{ fontSize: "11.5px", color: "#74787C" }}>
                                  {d.sub}{" · "}
                                  <b style={{ fontWeight: "600", color: d.c }}>
                                    {d.st}
                                  </b>
                                </span>
                              </span>
                              {" "}
                            </div>
                            {" "}
                          </Fragment>
                        ))}
                        {" "}
                      </section>
                      {" "}
                      <section style={{ display: "flex", flexDirection: "column", gap: "6px", paddingTop: "12px", borderTop: "1px solid #EDEFF1" }}>
                        {" "}
                        <span style={{ fontSize: "13px", fontWeight: "600" }}>
                          {"Ações"}
                        </span>
                        {" "}
                        <button type="button" onClick={v.primary} aria-disabled={v.primaryDis} style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "6px", height: "36px", border: "0", borderRadius: "6px", background: v.primaryBg, color: v.primaryFg, fontSize: "13px", fontWeight: "600", cursor: v.primaryCur, marginTop: "2px" }}>
                          {v.primaryLabel}
                        </button>
                        {" "}
                        {v.primaryDis ? (
                          <>
                            <span style={{ fontSize: "11.5px", color: "#74787C", lineHeight: "1.4" }}>
                              {v.primaryHint}
                            </span>
                          </>
                        ) : null}
                        {" "}
                        <div style={{ display: "flex", flexDirection: "column", marginTop: "2px" }}>
                          {" "}
                          {v.showReject ? (
                            <>
                              <button type="button" className="act" onClick={v.openReject} style={{ color: "#B42318" }}>
                                {"Rejeitar com motivo"}
                              </button>
                            </>
                          ) : null}
                          {" "}
                          <button type="button" className="act" onClick={v.openInfo}>
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                              <path d="M2.5 4.5h11v7h-6l-3 2.5v-2.5h-2z"></path>
                            </svg>
                            {"Solicitar informações complementares"}
                          </button>
                          {" "}
                          <Link className="act" to="/resultados">
                            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                              <path d="M3 3h4v10H3zM9 3h4v10H9z"></path>
                            </svg>
                            {"Consultar casos semelhantes"}
                          </Link>
                          {" "}
                          {v.showSecondaryEval ? (
                            <>
                              <button type="button" className="act" onClick={v.openEval}>
                                <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.4" aria-hidden="true">
                                  <path d="M3 13l1-3.5L11 2.5l2.5 2.5-7 7z"></path>
                                </svg>
                                {"Registrar avaliação técnica"}
                              </button>
                            </>
                          ) : null}
                          {" "}
                        </div>
                        {" "}
                        {v.hasToast ? (
                          <>
                            {" "}
                            <div className="fade" style={{ display: "flex", gap: "8px", alignItems: "flex-start", padding: "9px 10px", borderRadius: "8px", background: "#E9F4EC", color: "#217A43", fontSize: "12.5px", lineHeight: "1.4" }}>
                              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 14px", marginTop: "2px" }}>
                                <circle cx="8" cy="8" r="6.5"></circle>
                                <path d="M5.2 8.3l1.9 1.9 3.7-3.9"></path>
                              </svg>
                              {v.toast}
                            </div>
                            {" "}
                          </>
                        ) : null}
                        {" "}
                      </section>
                      {" "}
                    </aside>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.viewTable ? (
                <>
                  {" "}
                  <section aria-label="Carteira em tabela" className="fade" style={{ border: "1px solid #E3E5E7", borderRadius: "10px", overflow: "hidden", background: "#FFFFFF" }}>
                    {" "}
                    <div className="tr" style={{ height: "36px", background: "#F7F7F7", fontSize: "11.5px", fontWeight: "600", color: "#686B6E" }}>
                      <span>
                        {"Poço"}
                      </span>
                      <span>
                        {"Campo"}
                      </span>
                      <span>
                        {"Intervenção"}
                      </span>
                      <span>
                        {"Etapa"}
                      </span>
                      <span>
                        {"Pendência"}
                      </span>
                      <span>
                        {"Prazo"}
                      </span>
                      <span style={{ textAlign: "right" }}>
                        {"Potencial"}
                      </span>
                    </div>
                    {" "}
                    {(v.list || []).map((w: any, $index: number) => (
                      <Fragment key={$index}>
                        {" "}
                        <button type="button" className="tr trow" onClick={w.open}>
                          {" "}
                          <span style={{ display: "flex", alignItems: "center", gap: "6px", fontWeight: "600" }}>
                            <span aria-hidden="true" style={{ width: "6px", height: "6px", borderRadius: "50%", background: w.attDot }}></span>
                            {w.id}
                          </span>
                          {" "}
                          <span style={{ color: "#686B6E" }}>
                            {w.campo}
                          </span>
                          {" "}
                          <span>
                            {w.iv}
                          </span>
                          {" "}
                          <span>
                            <span style={{ fontSize: "11px", fontWeight: "600", borderRadius: "999px", padding: "2px 8px", background: w.stBg, color: w.stFg, whiteSpace: "nowrap" }}>
                              {w.stShort}
                            </span>
                          </span>
                          {" "}
                          <span style={{ color: w.nextC, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                            {w.pend}
                          </span>
                          {" "}
                          <span style={{ color: w.prazoC, fontWeight: w.prazoW }}>
                            {w.prazo}
                          </span>
                          {" "}
                          <span style={{ textAlign: "right", fontWeight: "600", color: "#217A43", fontVariantNumeric: "tabular-nums" }}>
                            {w.gainTxt}
                          </span>
                          {" "}
                        </button>
                        {" "}
                      </Fragment>
                    ))}
                    {" "}
                    <div style={{ padding: "10px 14px", fontSize: "11.5px", color: "#74787C", borderTop: "1px solid #EDEFF1" }}>
                      {"Potencial em bbl/dia. Clique numa linha para abrir o workspace do poço."}
                    </div>
                    {" "}
                  </section>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.viewCrono ? (
                <>
                  {" "}
                  <div className="fade" style={{ display: "flex", flexDirection: "column", gap: "14px" }}>
                    {" "}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "12px" }}>
                      {" "}
                      <div style={{ flex: "1 1 320px", display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "10px", background: "#FBF4EA" }}>
                        {" "}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#A15C08" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 16px", marginTop: "1px" }}>
                          <path d="M8 2l6.5 11.5h-13z"></path>
                          <path d="M8 6.5v3.2M8 11.6v.1"></path>
                        </svg>
                        {" "}
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                          <span style={{ fontSize: "12.5px", fontWeight: "600", color: "#A15C08" }}>
                            {"Pescaria longa na sonda 9002"}
                          </span>
                          <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#3A3D40" }}>
                            {"POÇO-C-061 está no 12º dia; 90% das trocas de bomba terminam em até 8. Custo acumulado US$ 89.064 contra US$ 45.490 de mediana."}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div style={{ flex: "1 1 320px", display: "flex", gap: "10px", alignItems: "flex-start", padding: "12px 14px", borderRadius: "10px", background: "#F7F7F7" }}>
                        {" "}
                        <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#202020" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" style={{ flex: "0 0 16px", marginTop: "1px" }}>
                          <rect x="2.5" y="3.5" width="11" height="10" rx="1.5"></rect>
                          <path d="M2.5 6.5h11"></path>
                        </svg>
                        {" "}
                        <div style={{ display: "flex", flexDirection: "column", gap: "3px" }}>
                          <span style={{ fontSize: "12.5px", fontWeight: "600" }}>
                            {"Sonda 9004 livre até 4/12"}
                          </span>
                          <span style={{ fontSize: "12.5px", lineHeight: "1.45", color: "#3A3D40" }}>
                            {"Janela suficiente para a limpeza do POÇO-A-101 (2 dias) antes do controle de areia do C-022."}
                          </span>
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                    <section aria-label="Calendário das sondas" style={{ border: "1px solid #E3E5E7", borderRadius: "10px", overflow: "hidden", background: "#FFFFFF" }}>
                      {" "}
                      <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center", justifyContent: "space-between", gap: "8px 16px", padding: "12px 14px", borderBottom: "1px solid #EDEFF1" }}>
                        {" "}
                        <span style={{ fontWeight: "600" }}>
                          {"Próximas 2 semanas"}
                        </span>
                        {" "}
                        <div aria-label="Legenda" style={{ display: "flex", flexWrap: "wrap", alignItems: "center", gap: "12px", fontSize: "11px", color: "#3A3D40" }}>
                          {" "}
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <span style={{ width: "12px", height: "8px", borderRadius: "3px", background: "#202020", display: "block" }}></span>
                            {"Em andamento"}
                          </span>
                          {" "}
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <span style={{ width: "12px", height: "8px", borderRadius: "3px", background: "#E4E6E8", display: "block" }}></span>
                            {"Programada"}
                          </span>
                          {" "}
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <span style={{ width: "12px", height: "8px", borderRadius: "3px", background: "#FFFFFF", border: "1px dashed #74787C", boxSizing: "border-box", display: "block" }}></span>
                            {"Aguardando aprovação"}
                          </span>
                          {" "}
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <span style={{ width: "12px", height: "8px", borderRadius: "3px", background: "#F6E3C8", display: "block" }}></span>
                            {"Acima do previsto"}
                          </span>
                          {" "}
                          <span style={{ display: "flex", alignItems: "center", gap: "5px" }}>
                            <span style={{ width: "2px", height: "10px", background: "#C9202D", display: "block" }}></span>
                            {"Hoje"}
                          </span>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                      <div style={{ overflowX: "auto" }}>
                        {" "}
                        <div style={{ minWidth: "860px" }}>
                          {" "}
                          <div style={{ display: "grid", gridTemplateColumns: "132px repeat(14,minmax(0,1fr))", borderBottom: "1px solid #EDEFF1", fontSize: "11px", color: "#74787C", lineHeight: "1.3" }}>
                            {" "}
                            <span style={{ padding: "8px 14px", fontWeight: "600", color: "#686B6E" }}>
                              {"Sonda"}
                            </span>
                            {" "}
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"qui"}
                              <br />
                              {"26"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"sex"}
                              <br />
                              {"27"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center", background: "#FAFAFA" }}>
                              {"sáb"}
                              <br />
                              {"28"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center", background: "#FAFAFA" }}>
                              {"dom"}
                              <br />
                              {"29"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center", color: "#C9202D", fontWeight: "700" }}>
                              {"hoje"}
                              <br />
                              {"30"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"ter"}
                              <br />
                              {"1/12"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"qua"}
                              <br />
                              {"2"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"qui"}
                              <br />
                              {"3"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"sex"}
                              <br />
                              {"4"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center", background: "#FAFAFA" }}>
                              {"sáb"}
                              <br />
                              {"5"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center", background: "#FAFAFA" }}>
                              {"dom"}
                              <br />
                              {"6"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"seg"}
                              <br />
                              {"7"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"ter"}
                              <br />
                              {"8"}
                            </span>
                            <span style={{ padding: "8px 0", textAlign: "center" }}>
                              {"qua"}
                              <br />
                              {"9"}
                            </span>
                            {" "}
                          </div>
                          {" "}
                          <div style={{ display: "grid", gridTemplateColumns: "132px repeat(14,minmax(0,1fr))", gridAutoRows: "48px", alignItems: "center", position: "relative" }}>
                            {" "}
                            <span aria-hidden="true" style={{ gridColumn: "4 / span 2", gridRow: "1 / span 4", alignSelf: "stretch", background: "#FAFAFA" }}></span>
                            {" "}
                            <span aria-hidden="true" style={{ gridColumn: "11 / span 2", gridRow: "1 / span 4", alignSelf: "stretch", background: "#FAFAFA" }}></span>
                            {" "}
                            <span aria-hidden="true" style={{ gridColumn: "6", gridRow: "1 / span 4", alignSelf: "stretch", background: "rgba(201,32,45,0.05)", borderLeft: "2px solid #C9202D" }}></span>
                            {" "}
                            <span style={{ gridColumn: "1", gridRow: "1", padding: "0 14px", display: "flex", alignItems: "center", gap: "7px", fontWeight: "600" }}>
                              <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#217A43" }}></span>
                              {"Sonda 9001"}
                            </span>
                            {" "}
                            <button type="button" onClick={v.goB118} className="bar" style={{ gridColumn: "2 / span 5", gridRow: "1", background: "#202020", color: "#FFFFFF", border: "0", fontFamily: "inherit", textAlign: "left", cursor: "pointer" }}>
                              {"POÇO-B-118 · troca da bomba · dia 2 de 4"}
                            </button>
                            {" "}
                            <div className="bar" style={{ gridColumn: "8 / span 4", gridRow: "1", background: "#E4E6E8", color: "#202020" }}>
                              {"POÇO-B-064 · troca da bomba"}
                            </div>
                            {" "}
                            <span style={{ gridColumn: "1", gridRow: "2", padding: "0 14px", display: "flex", alignItems: "center", gap: "7px", fontWeight: "600" }}>
                              <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#A15C08" }}></span>
                              {"Sonda 9002"}
                            </span>
                            {" "}
                            <button type="button" onClick={v.goC061} className="bar" style={{ gridColumn: "2 / span 6", gridRow: "2", background: "#F6E3C8", color: "#A15C08", fontWeight: "600", border: "0", fontFamily: "inherit", textAlign: "left", cursor: "pointer" }}>
                              {"POÇO-C-061 · pescaria · dia 12"}
                            </button>
                            {" "}
                            <div className="bar" style={{ gridColumn: "9 / span 7", gridRow: "2", background: "transparent", color: "#74787C", border: "1px dashed #DCDEE0" }}>
                              {"Livre"}
                            </div>
                            {" "}
                            <span style={{ gridColumn: "1", gridRow: "3", padding: "0 14px", display: "flex", alignItems: "center", gap: "7px", fontWeight: "600" }}>
                              <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#217A43" }}></span>
                              {"Sonda 9003"}
                            </span>
                            {" "}
                            <div className="bar" style={{ gridColumn: "2 / span 6", gridRow: "3", background: "#202020", color: "#FFFFFF" }}>
                              {"POÇO-A-057 · vedação de água"}
                            </div>
                            {" "}
                            <button type="button" onClick={v.goB036} className="bar" style={{ gridColumn: "9 / span 4", gridRow: "3", background: v.b36Bg, color: "#202020", border: v.b36Bd, fontFamily: "inherit", textAlign: "left", cursor: "pointer" }}>
                              {"POÇO-B-036 · troca da bomba · "}{v.b36Txt}
                            </button>
                            {" "}
                            <span style={{ gridColumn: "1", gridRow: "4", padding: "0 14px", display: "flex", alignItems: "center", gap: "7px", fontWeight: "600" }}>
                              <span aria-hidden="true" style={{ width: "7px", height: "7px", borderRadius: "50%", background: "#C7C9CB" }}></span>
                              {"Sonda 9004"}
                            </span>
                            {" "}
                            <div className="bar" style={{ gridColumn: "2 / span 5", gridRow: "4", background: "transparent", color: "#74787C", border: "1px dashed #DCDEE0" }}>
                              {"Livre"}
                            </div>
                            {" "}
                            <div className="bar" style={{ gridColumn: "7 / span 5", gridRow: "4", background: "#E4E6E8", color: "#202020" }}>
                              {"POÇO-C-022 · controle de areia"}
                            </div>
                            {" "}
                            <div className="bar" style={{ gridColumn: "13 / span 2", gridRow: "4", background: "#E4E6E8", color: "#202020" }}>
                              {"POÇO-A-101 · limpeza"}
                            </div>
                            {" "}
                          </div>
                          {" "}
                        </div>
                        {" "}
                      </div>
                      {" "}
                    </section>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
              {v.sheetOpen ? (
                <>
                  {" "}
                  <div onClick={v.closeSheet} style={{ position: "fixed", inset: "0", zIndex: "1000", background: "rgba(0,0,0,0.28)", display: "flex", alignItems: "center", justifyContent: "center", padding: "24px" }}>
                    {" "}
                    <div role="dialog" aria-modal="true" aria-label={v.sheetTitle} onClick={v.stop} style={{ width: "min(440px,100%)", boxSizing: "border-box", background: "#FFFFFF", borderRadius: "14px", boxShadow: "0 24px 60px rgba(0,0,0,0.25)", padding: "18px 20px 16px", display: "flex", flexDirection: "column", gap: "12px" }}>
                      {" "}
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "12px" }}>
                        <span style={{ fontSize: "16px", fontWeight: "600" }}>
                          {v.sheetTitle}
                        </span>
                        <button type="button" onClick={v.closeSheet} aria-label="Fechar" style={{ width: "26px", height: "26px", border: "0", borderRadius: "50%", background: "#EDEFF1", color: "#3A3D40", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer", padding: "0" }}>
                          <svg width="10" height="10" viewBox="0 0 10 10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                            <path d="M1.5 1.5l7 7M8.5 1.5l-7 7"></path>
                          </svg>
                        </button>
                      </div>
                      {" "}
                      <div style={{ fontSize: "13px", color: "#3A3D40", lineHeight: "1.5" }}>
                        {v.sheetText}
                      </div>
                      {" "}
                      {v.isReject ? (
                        <>
                          {" "}
                          <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px", color: "#3A3D40" }}>
                            {"Motivo "}
                            <select style={{ height: "32px", border: "1px solid #DCDEE0", borderRadius: "6px", padding: "0 8px", fontSize: "13px", background: "#FFFFFF" }}>
                              {" "}
                              <option>
                                {"Ganho não paga o custo"}
                              </option>
                              <option>
                                {"Diagnóstico não convence"}
                              </option>
                              <option>
                                {"Sem sonda disponível no período"}
                              </option>
                              <option>
                                {"Outro"}
                              </option>
                              {" "}
                            </select>
                          </label>
                          {" "}
                        </>
                      ) : null}
                      {" "}
                      <label style={{ display: "flex", flexDirection: "column", gap: "6px", fontSize: "12px", color: "#3A3D40" }}>
                        {v.noteLabel}{" "}
                        <textarea rows="3" style={{ border: "1px solid #DCDEE0", borderRadius: "6px", padding: "8px", fontSize: "13px", resize: "vertical" }}></textarea>
                      </label>
                      {" "}
                      <div style={{ display: "flex", justifyContent: "flex-end", gap: "8px" }}>
                        {" "}
                        <button onClick={v.closeSheet} style={{ height: "32px", padding: "0 14px", border: "1px solid #DCDEE0", background: "#FFFFFF", borderRadius: "6px", fontSize: "13px", color: "#202020", cursor: "pointer" }}>
                          {"Cancelar"}
                        </button>
                        {" "}
                        <button onClick={v.confirm} style={{ height: "32px", padding: "0 14px", border: "0", background: v.confirmBg, borderRadius: "6px", fontSize: "13px", color: "#FFFFFF", fontWeight: "600", cursor: "pointer" }}>
                          {v.confirmLabel}
                        </button>
                        {" "}
                      </div>
                      {" "}
                    </div>
                    {" "}
                  </div>
                  {" "}
                </>
              ) : null}
              {" "}
            </main>
            {" "}
          </div>
          {" "}
        </div>
        {" "}
      </div>
      {" "}
    </>
  );
};

export default TrackingPage;
