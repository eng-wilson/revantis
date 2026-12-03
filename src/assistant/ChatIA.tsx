// @ts-nocheck
/* Gerado a partir do protótipo (canvas "Maple", ChatIA.dc.html) e ajustado à mão.
   O template e a lógica seguem o protótipo à risca para manter a paridade visual. */
import { Fragment } from 'react';
import { Selo } from '../app/Selo';
import { DCLogic } from '../app/dc';

const css = "body{margin:0}\n@keyframes chatDot{0%,80%,100%{opacity:.25}40%{opacity:1}}\n*{scrollbar-width:thin;scrollbar-color:rgba(60,60,67,0.22) transparent}*::-webkit-scrollbar{width:8px;height:8px}*::-webkit-scrollbar-track,*::-webkit-scrollbar-corner{background:transparent}*::-webkit-scrollbar-thumb{background:rgba(60,60,67,0.2);border-radius:999px;border:2px solid transparent;background-clip:content-box}*::-webkit-scrollbar-thumb:hover{background:rgba(60,60,67,0.38);background-clip:content-box}";

class ChatIA extends DCLogic {
  constructor(props) { super(props); this.state = { msgs: [], draft: '' }; }
  componentWillUnmount() { clearInterval(this._iv); clearTimeout(this._to); }
  componentDidUpdate() { const el = this._list; if (el) el.scrollTop = el.scrollHeight; }
  norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, ''); }
  data() {
    const W = [
      ['POÇO-A-077', 'Campo Norte', '9,9', '8,4', '11,0', 'Parado desde jul/26: falha no bombeio', 'Alta', 'Fechado', 'bombeio mecânico', 98, 'falha no conjunto de bombeio', '2ª falha mecânica; a anterior foi em jul/24'],
      ['POÇO-A-080', 'Campo Norte', '8,4', '7,1', '9,4', 'Parado desde ago/26: falha no bombeio', 'Alta', 'Fechado', 'bombeio mecânico', 92, 'falha no conjunto de bombeio', 'sem intervenção nos últimos 24 meses'],
      ['POÇO-A-073', 'Campo Norte', '7,3', '6,2', '8,1', 'Parado desde set/26: falha no bombeio', 'Alta', 'Fechado', 'cavidades progressivas (PCP)', 87, 'falha no conjunto de bombeio', 'sem intervenção nos últimos 24 meses'],
      ['POÇO-A-019', 'Campo Norte', '7,1', '6,0', '7,9', 'Parado desde ago/26: falha no bombeio', 'Alta', 'Fechado', 'bombeio mecânico', 86, 'falha no conjunto de bombeio', 'sem intervenção nos últimos 24 meses'],
      ['POÇO-C-069', 'Campo Leste', '9,4', '5,3', '10,5', 'Óleo abaixo da curva, histórico de areia', 'Média', 'Produzindo', 'cavidades progressivas (PCP)', 83, 'produção de areia restringindo o fluxo', 'histórico de produção de areia'],
      ['POÇO-B-036', 'Campo Sul', '6,2', '5,2', '6,9', 'Parado desde set/26: falha no bombeio', 'Alta', 'Fechado', 'bombeio mecânico', 82, 'falha no conjunto de bombeio', '2ª falha mecânica; a anterior foi em ago/25'],
      ['POÇO-B-043', 'Campo Sul', '6,3', '5,3', '7,0', 'Falha de bombeio e óleo abaixo da curva', 'Alta', 'Produzindo', 'bomba centrífuga submersa (BCS)', 72, 'avanço de água na zona produtora', 'corte de água acima de 90% há 9 meses'],
      ['POÇO-B-075', 'Campo Sul', '9,5', '5,3', '10,5', 'Óleo abaixo da curva, histórico de areia', 'Média', 'Produzindo', 'surgente (árvore de natal)', 71, 'produção de areia restringindo o fluxo', 'histórico de produção de areia']
    ].map((r, i) => ({ n: r[0], f: r[1], g: r[2], lo: r[3], hi: r[4], r: r[5], c: r[6], anp: r[7], m: r[8], prio: r[9], cause: r[10], hist: r[11], rank: i + 1 }));
    return W;
  }
  answer(q, ctxWell) {
    const W = this.data();
    const t = this.norm(q);
    const S = {
      anp: { t: '[1] ANP · produção mensal até out/26' },
      sop: { t: '[2] Operadora · relatórios SOP' },
      idx: { t: '[3] Revantis · índice de prioridade' },
      lib: { t: '[4] Biblioteca de casos (220 trocas de bomba)' },
      scada: { t: '[5] SCADA · prévia, leitura a cada 15 min' },
      prem: { t: '[6] Premissas v4 · barril a US$ 70' }
    };
    const m = t.match(/\b([abc])\s*-?\s*0*(\d{2,3})\b/) || t.match(/\b0(\d{2})\b/);
    let well = null;
    if (m) { const num = (m[2] || m[1]).padStart(3, '0'); well = W.find((w) => w.n.endsWith('-' + num) && (!m[2] || w.n.includes('-' + m[1].toUpperCase() + '-'))) || W.find((w) => w.n.endsWith('-' + num)); }
    const w = well || W.find((x) => x.n === ctxWell) || null;
    const has = (...ks) => ks.some((k) => t.includes(k));
    if (has('ola', 'oi ', 'bom dia', 'boa tarde', 'ajuda') && t.length < 25) {
      return { text: 'Olá! Posso explicar a posição de um poço na fila, comparar intervenções, estimar retorno e ler os sinais de campo. Experimente: "por que o A-077 é o primeiro?" ou "a troca da bomba vale a pena no B-036?"', src: [] };
    }
    if (has('fila', 'primeiro', 'ranking', 'prioridade', 'priorizar', 'mais urgente', 'qual poco')) {
      if (well) {
        return { text: well.n + ' está em ' + well.rank + 'º na fila, com índice ' + well.prio + ' de 100.\n\n• Ganho estimado: ' + well.g + ' bbl/dia (faixa ' + well.lo + ' a ' + well.hi + ') [1][3]\n• Motivo: ' + well.r.toLowerCase() + ' [1]\n• Confiança ' + well.c.toLowerCase() + ': ' + well.hist + ' [2]\n\nO índice pesa 40% o ganho, 20% o desvio da própria curva, 20% os vizinhos e 20% a confiança.', src: [S.anp, S.sop, S.idx] };
      }
      const top = W.slice(0, 3);
      return { text: 'Os três primeiros da fila:\n\n' + top.map((x) => '• ' + x.rank + 'º ' + x.n + ' (' + x.f + '): +' + x.g + ' bbl/dia, ' + x.r.toLowerCase()).join('\n') + '\n\nA-077 lidera porque une o maior ganho (9,9 bbl/dia) a uma causa clara e repetida: é a 2ª falha mecânica [1][2]. O índice pesa 40% o ganho, 20% o desvio da curva, 20% os vizinhos e 20% a confiança [3].', src: [S.anp, S.sop, S.idx] };
    }
    if (has('payback', 'retorno', 'vale a pena', 'compensa', 'lucro', 'custo', 'quanto custa')) {
      const x = w || W[5];
      return { text: 'Para o ' + x.n + ', no cenário esperado (ganho × chance de sucesso):\n\n• Troca da bomba: US$ 45,5 mil, 4 dias de sonda, 84% de chance → se paga em cerca de 4 meses e deixa ~US$ 88 mil em 12 meses [4][6]\n• Controle de areia: US$ 60,2 mil, 5 dias, 56% de chance → se paga em cerca de 11 meses [4][6]\n\nCom a falha de bombeio como causa provável, a troca da bomba é a opção com melhor retorno. Os valores mudam se você editar as premissas na Ficha do poço.', src: [S.lib, S.prem] };
    }
    if (has('intervenc', 'troca', 'bomba', 'areia', 'o que fazer', 'qual fazer', 'recomenda', 'sugere')) {
      const x = w || W[5];
      const sand = x.cause.includes('areia');
      return { text: 'Para o ' + x.n + ' (' + x.m + '), a causa provável é ' + x.cause + ' [1][2].\n\n' + (sand
        ? '• Controle de areia: 56% de sucesso em 32 casos parecidos, US$ 60,2 mil, 5 dias [4]\n• Troca da bomba: só resolve se a areia já gastou a bomba; 84% de sucesso em 220 casos [4]\n\nSugestão: começar pelo controle de areia e medir a produção de sólidos.'
        : '• Troca da bomba: 84% de sucesso em 220 casos parecidos, US$ 45,5 mil, 4 dias de sonda [4]\n• Controle de areia: 56% em 32 casos, US$ 60,2 mil; faz sentido só se houver areia na bomba [4]\n\nSugestão: troca da bomba. ' + (x.hist.includes('2ª') ? 'Como é a ' + x.hist.split(';')[0] + ', vale pedir à equipe a análise da causa raiz do desgaste.' : '')), src: [S.anp, S.sop, S.lib] };
    }
    if (has('scada', 'sensor', 'nivel', 'enchimento', 'dinamometr', 'corrente', 'ciclo')) {
      return { text: 'Com o SCADA integrado, o B-036 mostraria (prévia, set/26):\n\n• Nível do fluido 380 m acima da bomba: há fluido sobrando no poço\n• Enchimento da bomba 42% (normal: acima de 80%)\n• Corrente do motor 18,4 A, oscilando ±22%\n\nJuntos, apontam bomba gasta e não falta de reservatório. Só com a ANP vemos o efeito (1,1 bbl/dia, 168 h produzindo), mas não a causa [1][5].', src: [S.anp, S.scada] };
    }
    if (has('vizinh', 'reservat', 'campo caiu', 'area')) {
      const x = w || W[5];
      return { text: 'Nos poços parecidos com o ' + x.n + ' no ' + x.f + ', a maioria segue dentro da própria curva nos últimos 12 meses. Isso indica problema no próprio poço, e não no reservatório [1].\n\nQuando os vizinhos caem juntos, a Revantis avisa para investigar a área antes de mexer no poço.', src: [S.anp] };
    }
    if (has('histor', 'aconteceu', 'evento', 'caiu', 'por que', 'porque', 'motivo', 'causa')) {
      const x = w || W[5];
      if (x.n === 'POÇO-B-036') {
        return { text: 'Linha do tempo do B-036:\n\n• jan/25: controle de areia, não resolveu (−1,4 bbl/dia) [2]\n• jun–jul/25: parado dois meses [1]\n• ago/25: troca da bomba por desgaste do pistão, resolveu (+5,2 bbl/dia) [2]\n• jun/26: estabiliza 40% abaixo da curva [1]\n• set/26: cai para 1,1 bbl/dia, só 168 h produzindo [1]\n• out/26: fechado [1]\n\nO padrão repete a falha de ago/25: causa provável é nova falha no bombeio.', src: [S.anp, S.sop] };
      }
      return { text: x.n + ' (' + x.f + ', ' + x.m + '): ' + x.r.toLowerCase() + ' [1]. Causa provável: ' + x.cause + '; ' + x.hist + ' [2]. Status ANP: ' + x.anp.toLowerCase() + '.', src: [S.anp, S.sop] };
    }
    if (has('anp', 'status', 'fechad', 'produzindo', 'quantos')) {
      const closed = W.filter((x) => x.anp === 'Fechado');
      return { text: 'Na fila há ' + W.length + ' poços: ' + closed.length + ' fechados e ' + (W.length - closed.length) + ' produzindo abaixo da curva [1].\n\nFechados: ' + closed.map((x) => x.n.replace('POÇO-', '')).join(', ') + '. Juntos somam ' + closed.reduce((a, x) => a + parseFloat(x.g.replace(',', '.')), 0).toFixed(1).replace('.', ',') + ' bbl/dia de potencial.', src: [S.anp, S.idx] };
    }
    if (well) {
      return { text: well.n + ' · ' + well.f + ' · ' + well.m + '\n\n• ' + well.rank + 'º na fila (índice ' + well.prio + ')\n• Status ANP: ' + well.anp.toLowerCase() + ' [1]\n• ' + well.r + ' [1]\n• Ganho estimado: ' + well.g + ' bbl/dia, confiança ' + well.c.toLowerCase() + ' [3]\n• Causa provável: ' + well.cause + ' [2]', src: [S.anp, S.sop, S.idx] };
    }
    return { text: 'Não encontrei isso nos dados da Revantis. Posso responder sobre a fila de prioridade, um poço específico (ex.: A-077), as intervenções e o retorno delas, o histórico do B-036 e os sinais de SCADA.', src: [] };
  }
  ask(q) {
    const text = String(q || '').trim();
    if (!text) return;
    clearInterval(this._iv); clearTimeout(this._to);
    const ans = this.answer(text, this.props.well);
    const msgs = (this.state.msgs || []).filter((x) => !x.typing).concat([{ role: 'user', text }, { role: 'ai', text: '', typing: true, src: [] }]);
    this.setState({ msgs, draft: '' });
    this._to = setTimeout(() => {
      let i = 0;
      const full = ans.text;
      this._iv = setInterval(() => {
        i = Math.min(full.length, i + 7);
        const cur = (this.state.msgs || []).slice();
        const last = cur.length - 1;
        cur[last] = { role: 'ai', text: full.slice(0, i), typing: false, src: i >= full.length ? ans.src : [] };
        this.setState({ msgs: cur });
        if (i >= full.length) clearInterval(this._iv);
      }, 24);
    }, 650);
  }
  renderVals() {
    const st = this.state || {};
    const ctx = this.props.ctx || 'fila';
    const floating = !!this.props.floating;
    const open = this.props.open ?? true;
    const well = this.props.well || (ctx === 'poco' ? 'POÇO-B-036' : '');
    const SUG = ctx === 'poco'
      ? ['Por que o B-036 caiu?', 'A troca da bomba vale a pena aqui?', 'O que o SCADA mostraria neste poço?', 'Os vizinhos também caíram?']
      : ['Por que o A-077 é o primeiro da fila?', 'Quantos poços estão fechados?', 'O que fazer no C-069?', 'Qual o retorno da troca da bomba no B-036?'];
    const msgs = (st.msgs || []).map((m) => ({
      ...m, align: m.role === 'user' ? 'flex-end' : 'flex-start', maxW: m.role === 'user' ? '82%' : '92%',
      bg: m.role === 'user' ? '#EDEFF1' : '#FFFFFF', border: m.role === 'user' ? '0' : '1px solid #E3E5E7',
      hasSrc: !!(m.src && m.src.length), typing: !!m.typing
    }));
    return {
      pos: floating ? 'fixed' : 'relative',
      panelH: floating ? '560px' : '600px',
      showLauncher: floating && !open,
      showPanel: !floating || open,
      canClose: floating,
      ctxLabel: ctx === 'poco' ? (well || 'Ficha do poço') + ' · Ficha do poço' : 'Fila de prioridade' + (well ? ' · ' + well : ''),
      empty: msgs.length === 0,
      suggestions: SUG.map((q) => ({ q, ask: () => this.ask(q) })),
      msgs,
      draft: st.draft || '',
      sendBg: (st.draft || '').trim() ? '#202020' : '#C7C9CB',
      onDraft: (e) => this.setState({ draft: e.target.value }),
      send: (e) => { if (e && e.preventDefault) e.preventDefault(); this.ask(this.state.draft); },
      openChat: () => { if (this.props.onOpen) this.props.onOpen(); },
      closeChat: () => { if (this.props.onClose) this.props.onClose(); },
      clearChat: () => { clearInterval(this._iv); clearTimeout(this._to); this.setState({ msgs: [], draft: '' }); },
      setList: (el) => { this._list = el; }
    };
  }
}

ChatIA.prototype.template = function (v) {
  return (
    <>
      <style>{css}</style>
      {" "}
      {" "}
      <div style={{ fontFamily: "-apple-system,BlinkMacSystemFont,'SF Pro Text','Inter','Helvetica Neue',sans-serif", WebkitFontSmoothing: "antialiased", color: "#202020", fontSize: "13px" }}>
        {" "}
        {v.showLauncher ? (
          <>
            {" "}
            <button className="rv-chat-botao" onClick={v.openChat} aria-label="Abrir o assistente" style={{ position: v.pos, right: "24px", bottom: "24px", zIndex: "900", display: "flex", alignItems: "center", gap: "8px", border: "0", borderRadius: "999px", padding: "9px 16px 9px 12px", background: "rgba(255,255,255,0.9)", backdropFilter: "blur(16px)", WebkitBackdropFilter: "blur(16px)", outline: "1px solid rgba(0,0,0,0.08)", color: "#202020", fontFamily: "inherit", fontSize: "13px", fontWeight: "600", cursor: "pointer", boxShadow: "0 8px 24px rgba(0,0,0,0.12)" }}>
              {" "}
              <svg width="16" height="16" viewBox="0 0 16 16" fill="#6255B8" aria-hidden="true">
                <path d="M8 1.5l1.3 3.6 3.7 1.3-3.7 1.3L8 11.3 6.7 7.7 3 6.4l3.7-1.3z"></path>
                <path d="M12.5 10.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"></path>
              </svg>
              {" Perguntar à IA "}
            </button>
            {" "}
          </>
        ) : null}
        {" "}
        {v.showPanel ? (
          <>
            {" "}
            <section className="rv-chat-painel" aria-label="Assistente Revantis" style={{ position: v.pos, right: "24px", bottom: "24px", zIndex: "900", width: "380px", height: v.panelH, maxHeight: "calc(100vh - 48px)", display: "flex", flexDirection: "column", background: "#FFFFFF", border: "1px solid rgba(0,0,0,0.12)", borderRadius: "14px", boxShadow: "0 24px 60px rgba(0,0,0,0.22)", overflow: "hidden" }}>
              {" "}
              <header style={{ display: "flex", alignItems: "center", gap: "10px", padding: "12px 12px 12px 14px", borderBottom: "1px solid #EDEFF1" }}>
                {" "}
                <span aria-hidden="true" style={{ width: "28px", height: "28px", borderRadius: "8px", background: "rgba(98,85,184,0.12)", color: "#6255B8", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 28px" }}>
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="currentColor">
                    <path d="M8 1.5l1.3 3.6 3.7 1.3-3.7 1.3L8 11.3 6.7 7.7 3 6.4l3.7-1.3z"></path>
                    <path d="M12.5 10.5l.6 1.6 1.6.6-1.6.6-.6 1.6-.6-1.6-1.6-.6 1.6-.6z"></path>
                  </svg>
                </span>
                {" "}
                <div style={{ flex: "1", minWidth: "0" }}>
                  {" "}
                  <div style={{ fontWeight: "600", fontSize: "14px" }}>
                    {"Assistente Revantis"}<Selo id="simAssistente" />
                  </div>
                  {" "}
                  <div style={{ fontSize: "11px", color: "#686B6E", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {"Contexto: "}{v.ctxLabel}
                  </div>
                  {" "}
                </div>
                {" "}
                <button onClick={v.clearChat} aria-label="Nova conversa" title="Nova conversa" style={{ width: "28px", height: "28px", border: "0", borderRadius: "6px", background: "transparent", color: "#686B6E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <svg width="15" height="15" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                    <path d="M13 3.5A6 6 0 1 0 14 8"></path>
                    <path d="M13.5 1.5v2.5H11"></path>
                  </svg>
                </button>
                {" "}
                {v.canClose ? (
                  <>
                    {" "}
                    <button onClick={v.closeChat} aria-label="Fechar o assistente" style={{ width: "28px", height: "28px", border: "0", borderRadius: "6px", background: "transparent", color: "#686B6E", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
                        <path d="M4 4l8 8M12 4l-8 8"></path>
                      </svg>
                    </button>
                    {" "}
                  </>
                ) : null}
                {" "}
              </header>
              {" "}
              <div ref={v.setList} role="log" aria-live="polite" style={{ flex: "1", minHeight: "0", overflowY: "auto", padding: "14px", display: "flex", flexDirection: "column", gap: "12px", background: "#F7F7F7" }}>
                {" "}
                {v.empty ? (
                  <>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
                      {" "}
                      <div style={{ fontSize: "13px", lineHeight: "1.5", color: "#3A3D40" }}>
                        {"Pergunte sobre a fila, um poço, as intervenções ou os sinais de campo. As respostas citam de onde vem cada dado."}
                      </div>
                      {" "}
                      <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
                        {" "}
                        {(v.suggestions || []).map((sg: any, $index: number) => (
                          <Fragment key={$index}>
                            {" "}
                            <button onClick={sg.ask} style={{ textAlign: "left", border: "1px solid #E3E5E7", background: "#FFFFFF", borderRadius: "10px", padding: "8px 10px", fontSize: "13px", color: "#202020", cursor: "pointer", display: "flex", alignItems: "center", gap: "8px" }}>
                              <span aria-hidden="true" style={{ color: "#686B6E" }}>
                                {"↗"}
                              </span>
                              {sg.q}
                            </button>
                            {" "}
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
                {(v.msgs || []).map((m: any, $index: number) => (
                  <Fragment key={$index}>
                    {" "}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: m.align, gap: "6px" }}>
                      {" "}
                      <div style={{ maxWidth: m.maxW, background: m.bg, color: "#202020", border: m.border, borderRadius: "12px", padding: "9px 12px", fontSize: "13px", lineHeight: "1.5", whiteSpace: "pre-wrap" }}>
                        {m.text}
                        {m.typing ? (
                          <>
                            <span aria-label="Pensando" style={{ display: "inline-flex", gap: "3px", verticalAlign: "middle" }}>
                              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#686B6E", animation: "chatDot 1s infinite" }}></span>
                              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#686B6E", animation: "chatDot 1s .15s infinite" }}></span>
                              <span style={{ width: "5px", height: "5px", borderRadius: "50%", background: "#686B6E", animation: "chatDot 1s .3s infinite" }}></span>
                            </span>
                          </>
                        ) : null}
                      </div>
                      {" "}
                      {m.hasSrc ? (
                        <>
                          {" "}
                          <div style={{ display: "flex", flexWrap: "wrap", gap: "4px", maxWidth: "92%" }}>
                            {" "}
                            {(m.src || []).map((s: any, $index: number) => (
                              <Fragment key={$index}>
                                <span style={{ fontSize: "11px", color: "#3A3D40", background: "#F7F7F7", border: "1px solid #EDEFF1", borderRadius: "6px", padding: "1px 6px" }}>
                                  {s.t}
                                </span>
                              </Fragment>
                            ))}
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
              <form onSubmit={v.send} style={{ display: "flex", gap: "8px", alignItems: "center", padding: "10px 12px", borderTop: "1px solid #EDEFF1", background: "#FFFFFF", margin: "0" }}>
                {" "}
                <label htmlFor="chat-in" style={{ position: "absolute", width: "1px", height: "1px", overflow: "hidden", clip: "rect(0 0 0 0)" }}>
                  {"Sua pergunta"}
                </label>
                {" "}
                <input id="chat-in" value={v.draft} onChange={v.onDraft} placeholder="Ex.: por que o B-036 caiu?" autoComplete="off" style={{ flex: "1", minWidth: "0", border: "1px solid #C7C9CB", borderRadius: "8px", padding: "8px 10px", fontSize: "13px", color: "#202020", outline: "none", fontFamily: "inherit" }} />
                {" "}
                <button type="submit" aria-label="Enviar" style={{ width: "34px", height: "34px", border: "0", borderRadius: "8px", background: v.sendBg, color: "#FFFFFF", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", flex: "0 0 34px" }}>
                  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M8 13V3M3.5 7.5L8 3l4.5 4.5"></path>
                  </svg>
                </button>
                {" "}
              </form>
              {" "}
              <div style={{ fontSize: "10.5px", color: "#686B6E", padding: "0 12px 8px", background: "#FFFFFF" }}>
                {"Demonstração: respostas montadas a partir dos dados ilustrativos da Revantis."}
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
  );
};

export default ChatIA;
