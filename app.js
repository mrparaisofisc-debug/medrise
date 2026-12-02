(function(){
"use strict";
/* ================= ICONS ================= */
const I = {
  home:'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  book:'<path d="M4 4h6a3 3 0 0 1 3 3v13a2 2 0 0 0-2-2H4z"/><path d="M20 4h-6a3 3 0 0 0-3 3v13a2 2 0 0 1 2-2h7z"/>',
  quiz:'<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 8h8M8 12h8M8 16h5"/>',
  timer:'<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>',
  cal:'<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  plan:'<path d="M4 6h16M4 12h10M4 18h7"/><circle cx="18" cy="16" r="3"/>',
  x:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
  cards:'<rect x="3" y="6" width="14" height="14" rx="2"/><path d="M7 3h12a2 2 0 0 1 2 2v12"/>',
  trophy:'<path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M17 5h3v2a3 3 0 0 1-3 3M7 5H4v2a3 3 0 0 0 3 3"/>',
  bell:'<path d="M6 8a6 6 0 0 1 12 0c0 7 3 8 3 8H3s3-1 3-8"/><path d="M10 20a2 2 0 0 0 4 0"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  chart:'<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
  spark:'<path d="M12 2v6M12 16v6M2 12h6M16 12h6M5 5l3 3M16 16l3 3M5 19l3-3M16 8l3-3"/>',
  menu:'<path d="M3 6h18M3 12h18M3 18h18"/>',
  bot:'<rect x="4" y="8" width="16" height="12" rx="3"/><path d="M12 4v4M9 13h.01M15 13h.01M9 17h6"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
  zap:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  pen:'<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
  flag:'<path d="M5 21V4h11l-2 4 2 4H5"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20a7 7 0 0 1 14 0"/><path d="M16 4a3.5 3.5 0 0 1 0 7M22 20a7 7 0 0 0-5-6.7"/>',
  phone:'<rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>',
  layers:'<path d="M12 3l9 5-9 5-9-5z"/><path d="M3 13l9 5 9-5"/>',
  folder:'<path d="M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/>',
  heart:'<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',
  play:'<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>',
  ok:'<path d="M5 12l4 4 10-10"/>',
  no:'<path d="M6 6l12 12M18 6L6 18"/>'
};
function LOGO_FULL(h,dark){h=h||40;const ink=dark?"#FFFFFF":"#06343F",acc=dark?"#5EF2C8":"#0FA3A3",sub=dark?"#BFE3DE":"#33514F";const id="lgf"+Math.random().toString(36).slice(2,7);
 return '<svg class="logo-full" height="'+h+'" viewBox="0 0 176 48" role="img" aria-label="MedRise Preparatório Residência"><defs><linearGradient id="'+id+'" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0FA3A3"/><stop offset="1" stop-color="#5EF2C8"/></linearGradient></defs>'+
 '<path transform="translate(0,2) scale(0.6875)" d="M6 58 V18 L19 28 L32 2 L45 28 L58 18 V58 H47 V37 L32 49 L17 37 V58 Z" fill="url(#'+id+')"/>'+
 '<text x="52" y="27" font-family="Sora,Inter,sans-serif" font-weight="800" font-size="25" letter-spacing="-0.8" textLength="120" lengthAdjust="spacingAndGlyphs" fill="'+ink+'">Med<tspan fill="'+acc+'">Rise</tspan></text>'+
 '<text x="53" y="42" font-family="Inter,sans-serif" font-weight="700" font-size="7.4" textLength="118" lengthAdjust="spacing" fill="'+sub+'">PREPARATÓRIO RESIDÊNCIA</text></svg>';}
function ic(n){return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+I[n]+'</svg>';}
const LOGO='<svg width="34" height="34" viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="lg" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#0FA3A3"/><stop offset="1" stop-color="#5EF2C8"/></linearGradient></defs><path d="M6 58 V18 L19 28 L32 2 L45 28 L58 18 V58 H47 V37 L32 49 L17 37 V58 Z" fill="url(#lg)"/></svg>';

/* ================= DATA ================= */
const AREAS=["Clínica Médica","Cirurgia","Pediatria","Ginecologia e Obstetrícia","Medicina Preventiva"];
const AREA_COLOR={"Clínica Médica":"#0FA3A3","Cirurgia":"#06343F","Pediatria":"#3E7CB1","Ginecologia e Obstetrícia":"#9C5BA8","Medicina Preventiva":"#C08A1E"};
const BANCAS=["UERJ","UFRJ","USP-SP","UNIFESP","SUS-SP","SCMSP","ENARE","PSU-MG","UNICAMP","SUS-BA","AMRIGS","SES-DF","USP-RP","UNESP","IAMSPE","HCPA","FAMERP","PSU-GO","SES-GO","SES-PE","SES-RJ","CERMAM","FMABC","UEPA","EINSTEIN","SÍRIO-LIBANÊS","AMP-PR","PUC-PR","FAMEMA","UEL","HPP","DANTE","PUC-SP","UFCSPA","SURCE","UNITAU","SMS-SP","PSU-AL","ICC","UFES","IPSEMG","UNESC","SMS-CURITIBA","UFPA","IDOR","HRAC-USP","HRSC","UFCG","UESPI","SANTA CASA RP","HR PRUDENTE","SCBM","UFMT","UFRN","UFPB","UFGD","HOB","CESUPA","FUBOG","ISCMSP","BOS","HIS","FELUMA","HNMD","SANTA CASA LIMEIRA","UFG","UFSC","UFPI","INTO","SABARÁ","HMTJ","UFAL","RESIMED","H.FOA (UniFOA)","Casa de Saúde São José","IDOMED","HUSE (FUNESA)","UNIRIO (HUGG)","ESP-PB (SES-PB)","HUAC/ESP-PB","UERN","LMECC (Mossoró)","SMS Florianópolis"];
/* Calendário ingresso 2027: datas dos editais (conferido em 26/11/2026). [inscrições, início, fim, prova, obs] */
const CALEND={"UERJ": ["02/09 a 01/10/2026", "2026-09-02", "2026-10-01", "2026-11-01", ""], "UFRJ": ["15/06 a 05/07/2026", "2026-06-15", "2026-07-05", "2026-09-13", "Seleção pelo ENARE"], "USP-SP": ["06 a 28/10/2026", "2026-10-06", "2026-10-28", "2026-12-06", ""], "UNIFESP": ["07/10 a 03/11/2026", "2026-10-07", "2026-11-03", "2026-11-29", ""], "SUS-SP": ["20/10 a 05/11/2026", "2026-10-20", "2026-11-05", "2026-12-13", ""], "SCMSP": ["05/10 a 04/11/2026", "2026-10-05", "2026-11-04", "2026-12-05", ""], "ENARE": ["15/06 a 05/07/2026", "2026-06-15", "2026-07-15", "2026-09-13", "Acesso direto até 05/07; R+ até 15/07"], "PSU-MG": ["06 a 19/10/2026", "2026-10-06", "2026-10-19", "2026-11-22", ""], "UNICAMP": ["01 a 15/10/2026", "2026-10-01", "2026-10-15", "2026-11-15", ""], "SUS-BA": ["até 26/10/2026", "2026-10-01", "2026-10-26", "2026-11-29", ""], "AMRIGS": ["09/09 a 19/10/2026", "2026-09-09", "2026-10-19", "2026-11-22", ""], "SES-DF": ["01/10 a 29/11/2026", "2026-10-01", "2026-11-29", "2026-12-12", ""], "USP-RP": ["06 a 26/10/2026", "2026-10-06", "2026-10-26", "2026-11-20", ""], "UNESP": ["20/10 a 06/11/2026", "2026-10-20", "2026-11-06", "2026-12-12", ""], "IAMSPE": ["20/10 a 03/11/2026", "2026-10-20", "2026-11-03", "2026-11-28", ""], "HCPA": ["28/08 a 29/09/2026", "2026-08-28", "2026-09-29", "2026-10-31", ""], "FAMERP": ["21/09 a 21/10/2026", "2026-09-21", "2026-10-21", "2026-11-24", ""], "PSU-GO": ["07 a 22/10/2026", "2026-10-07", "2026-10-22", "2026-11-29", ""], "SES-GO": ["05/10 a 03/11/2026", "2026-10-05", "2026-11-03", "2026-12-06", ""], "SES-PE": ["21/10 a 16/11/2026", "2026-10-21", "2026-11-16", "2026-12-20", ""], "SES-RJ": ["03 a 19/11/2026", "2026-11-03", "2026-11-19", "2026-12-13", ""], "CERMAM": ["10 a 30/11/2026", "2026-11-10", "2026-11-30", "2027-01-10", ""], "FMABC": ["07/10 a 03/11/2026", "2026-10-07", "2026-11-03", "2026-11-22", ""], "UEPA": ["13 a 26/11/2026", "2026-11-13", "2026-11-26", "2027-01-17", ""], "EINSTEIN": ["19/08 a 21/09/2026", "2026-08-19", "2026-09-21", "2026-11-02", ""], "SÍRIO-LIBANÊS": ["01/06 a 14/08/2026", "2026-06-01", "2026-08-14", "2026-09-27", ""], "AMP-PR": ["03/09 a 05/10/2026", "2026-09-03", "2026-10-05", "2026-11-01", ""], "PUC-PR": ["21/08 a 21/09/2026", "2026-08-21", "2026-09-21", "2026-10-13", ""], "FAMEMA": ["09 a 27/10/2026", "2026-10-09", "2026-10-27", "2026-12-08", ""], "UEL": ["22/09 a 14/10/2026", "2026-09-22", "2026-10-14", "2026-11-08", "Ampla concorrência; ações afirmativas foi de 18 a 25/08"], "HPP": ["01/10 a 09/11/2026", "2026-10-01", "2026-11-09", "2026-11-29", "R+: prova em 06/12/2026"], "DANTE": ["05/10 a 11/11/2026", "2026-10-05", "2026-11-11", "2026-11-29", ""], "PUC-SP": ["21/09 a 20/10/2026", "2026-09-21", "2026-10-20", "2026-11-01", ""], "UFCSPA": ["28/08 a 30/09/2026", "2026-08-28", "2026-09-30", "2026-11-01", ""], "UNITAU": ["19/08 a 25/10/2026", "2026-08-19", "2026-10-25", "2026-11-01", ""], "PSU-AL": ["26/11/2026 a 06/01/2027", "2026-11-26", "2027-01-06", "2027-01-24", ""], "ICC": ["03/09 a 02/10/2026", "2026-09-03", "2026-10-02", "2026-10-18", ""], "IPSEMG": ["28/09 a 12/11/2026", "2026-09-28", "2026-11-12", "2026-12-06", ""], "SMS-CURITIBA": ["21/07 a 02/09/2026", "2026-07-21", "2026-09-02", "2026-09-20", ""], "UFPA": ["15/06 a 05/07/2026", "2026-06-15", "2026-07-15", "2026-09-13", "Seleção pelo ENARE"], "IDOR": ["encerradas", "2026-09-01", "2026-11-01", "2026-12-12", "Prova unificada Econrio (Rede D'Or)"]};
const CAL_FONTE="Datas conforme os editais de cada instituição (calendário conferido em 26/11/2026). Sempre confirme no edital oficial.";
const isoBR=d=>{if(!d)return"";const [y,m,dd]=d.split("-");return dd+"/"+m+"/"+y;};
const hojeISO=()=>dayKey();
function calStatus(b){const c=CALEND[b];if(!c)return {k:"sem",t:"Aguardando edital",cl:"gray"};const h=hojeISO();
  if(h<c[1])return {k:"breve",t:"Inscrições em breve",cl:"gray"};
  if(h<=c[2])return {k:"aberta",t:"Inscrições abertas",cl:"ok"};
  if(h<c[3]){const d=daysTo(c[3]);return {k:"fechada",t:"Prova em "+d+" dia"+(d>1?"s":""),cl:"warn"};}
  if(h===c[3])return {k:"hoje",t:"Prova hoje",cl:"warn"};
  return {k:"feita",t:"Prova realizada",cl:"gray"};}
function proxProva(bs){const h=hojeISO();return (bs||[]).map(b=>[b,CALEND[b]]).filter(x=>x[1]&&x[1][3]>=h).sort((a,b)=>a[1][3]<b[1][3]?-1:1)[0]||null;}
function icsProva(b){const c=CALEND[b];if(!c)return;const d=c[3].replace(/-/g,"");const dt=new Date(c[3]+"T12:00:00");dt.setDate(dt.getDate()+1);const d2=dt.getFullYear()+String(dt.getMonth()+1).padStart(2,"0")+String(dt.getDate()).padStart(2,"0");
  const txt=["BEGIN:VCALENDAR","VERSION:2.0","PRODID:-//MedRise//Calendario//PT","BEGIN:VEVENT","UID:"+b.replace(/\W/g,"")+"-"+d+"@medrisebr.com","DTSTAMP:"+new Date().toISOString().replace(/[-:]/g,"").slice(0,15)+"Z","DTSTART;VALUE=DATE:"+d,"DTEND;VALUE=DATE:"+d2,"SUMMARY:Prova de residência "+b,"DESCRIPTION:Confira local e horário no edital oficial. Lembrete criado pela MedRise.","BEGIN:VALARM","TRIGGER:-P7D","ACTION:DISPLAY","DESCRIPTION:Prova "+b+" em 7 dias","END:VALARM","END:VEVENT","END:VCALENDAR"].join("\r\n");
  const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([txt],{type:"text/calendar"}));a.download="prova-"+b.toLowerCase().replace(/[^a-z0-9]+/g,"-")+".ics";document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove();},500);}
const ESPEC_R1=["Clínica Médica","Cirurgia Geral","Pediatria","Ginecologia e Obstetrícia","Medicina de Família e Comunidade","Ortopedia e Traumatologia","Anestesiologia","Dermatologia","Oftalmologia","Psiquiatria","Neurologia","Radiologia","Otorrinolaringologia","Infectologia","Medicina de Emergência","Neurocirurgia","Medicina Intensiva","Medicina Física e Reabilitação (Fisiatria)","Acupuntura","Cirurgia Cardiovascular","Genética Médica","Homeopatia","Medicina do Trabalho","Medicina Esportiva","Medicina Legal e Perícia Médica","Medicina Nuclear","Medicina Preventiva e Social","Patologia","Patologia Clínica / Medicina Laboratorial","Radioterapia","Outra","Ainda não sei"];
const ESPEC_RMAIS=[
 ["Cardiologia","Clínica Médica"],["Gastroenterologia","Clínica Médica"],["Pneumologia","Clínica Médica"],["Nefrologia","Clínica Médica"],
 ["Endocrinologia","Clínica Médica"],["Reumatologia","Clínica Médica"],["Hematologia","Clínica Médica"],["Oncologia Clínica","Clínica Médica"],
 ["Cirurgia Plástica","Cirurgia Geral / Básica"],["Urologia","Cirurgia Geral / Básica"],["Cirurgia Vascular","Cirurgia Geral / Básica"],
 ["Coloproctologia","Cirurgia Geral / Básica"],["Neonatologia","Pediatria"],["Medicina Intensiva Pediátrica","Pediatria"],["Mastologia","Cirurgia Geral ou GO"],["Outra",""]
];
/* Ordem por procura/concorrência (inscritos ENARE 2026/27 no acesso direto; R+ estimado). Mais escolhidas primeiro. */
const ESP_RANK=["Clínica Médica", "Cirurgia Geral", "Ginecologia e Obstetrícia", "Pediatria", "Dermatologia", "Anestesiologia", "Psiquiatria", "Ortopedia e Traumatologia", "Oftalmologia", "Cardiologia", "Radiologia", "Otorrinolaringologia", "Cirurgia Plástica", "Medicina de Família e Comunidade", "Neurologia", "Neurocirurgia", "Endocrinologia", "Gastroenterologia", "Medicina Intensiva", "Urologia", "Neonatologia", "Nefrologia", "Pneumologia", "Reumatologia", "Hematologia", "Oncologia Clínica", "Cirurgia Vascular", "Coloproctologia", "Mastologia", "Medicina de Emergência", "Infectologia", "Medicina Intensiva Pediátrica", "Patologia", "Cirurgia Cardiovascular", "Medicina do Trabalho", "Radioterapia", "Medicina Esportiva", "Medicina Física e Reabilitação (Fisiatria)", "Medicina Legal e Perícia Médica", "Genética Médica", "Medicina Preventiva e Social", "Patologia Clínica / Medicina Laboratorial", "Acupuntura", "Medicina Nuclear", "Homeopatia"];
const espRank=n=>{const i=ESP_RANK.indexOf(n);return i<0?999:i;};
const byRank=(a,b)=>espRank(a)-espRank(b);
(()=>{const tail=ESPEC_R1.filter(e=>e==="Outra"||e==="Ainda não sei");const head=ESPEC_R1.filter(e=>e!=="Outra"&&e!=="Ainda não sei").sort(byRank);ESPEC_R1.length=0;ESPEC_R1.push(...head,...tail);
 const rt=ESPEC_RMAIS.filter(e=>!e[1]);const rh=ESPEC_RMAIS.filter(e=>e[1]).sort((a,b)=>byRank(a[0],b[0]));ESPEC_RMAIS.length=0;ESPEC_RMAIS.push(...rh,...rt);})();
const PREQ=n=>{const r=ESPEC_RMAIS.find(e=>e[0]===n&&e[1]);return r?r[1]:null;};
const PREQ_BASE=p=>p==="Clínica Médica"?"Clínica Médica":p==="Pediatria"?"Pediatria":"Cirurgia Geral";
const PREQ_TXT=p=>p==="Cirurgia Geral / Básica"?"Cirurgia Geral (ou Cirurgia Básica)":p==="Cirurgia Geral ou GO"?"Cirurgia Geral ou Ginecologia e Obstetrícia":p;
const ESP_ALL=ESPEC_R1.filter(e=>e!=="Outra"&&e!=="Ainda não sei").concat(ESPEC_RMAIS.filter(e=>e[1]).map(e=>e[0])).sort(byRank).concat(["Outra","Ainda não sei"]);
const Q=window.__QD||[];
const INED="Inéditas MedRise";const isOf=q=>!q.ined&&!q.dup;
const DOSSIES=[
 {id:"enare",nome:"Dossiê ENAMED/ENARE",inst:"ENAMED/ENARE",banca:"ENAMED/ENARE",status:"ok",anos:"2021–2026"},
 {id:"usp-sp",nome:"Dossiê USP-SP",inst:"USP-SP",banca:"USP-SP",status:"ok",anos:"2021–2026"},
 {id:"unifesp",nome:"Dossiê UNIFESP",inst:"UNIFESP",banca:"UNIFESP",status:"ok",anos:"2021–2026"},
 {id:"uerj",nome:"Dossiê UERJ",inst:"UERJ",banca:"UERJ",status:"ok",anos:"2021–2026"},
 {id:"sus-sp",nome:"Dossiê SUS-SP",inst:"SUS-SP",banca:"SUS-SP",status:"ok",anos:"2021–2026"},
 {id:"scmsp",nome:"Dossiê SCMSP",inst:"SCMSP",banca:"ISCMSP",status:"ok",anos:"2021–2026"},
 {id:"unicamp",nome:"Dossiê UNICAMP",inst:"UNICAMP",banca:"UNICAMP",status:"ok",anos:"2021–2026"},
 {id:"sus-ba",nome:"Dossiê SUS-BA",inst:"SUS-BA",banca:"SUS-BA",status:"ok",anos:"2021, 2023–2026"},
 {id:"amrigs",nome:"Dossiê AMRIGS",inst:"AMRIGS",banca:"AMRIGS",status:"ok",anos:"2021–2026"},
 {id:"psu-mg",nome:"Dossiê PSU-MG",inst:"PSU-MG",banca:"PSU-MG",status:"ok",anos:"2021–2026"},
 {id:"ses-df",nome:"Dossiê SES-DF",inst:"SES-DF",banca:"SES-DF",status:"ok",anos:"2021–2026"},
 {id:"usp-rp",nome:"Dossiê USP-RP",inst:"USP-RP",banca:"USP-RP",status:"ok",anos:"2021, 2023–2026"},
 {id:"unesp",nome:"Dossiê UNESP",inst:"UNESP",banca:"UNESP",status:"ok",anos:"2021–2026"},
 {id:"ufpa",nome:"Dossiê UFPA",inst:"UFPA",banca:"UFPA",status:"ok",anos:"2012–2015, 2017–2023, 2025–2026"},
 {id:"idor",nome:"Dossiê IDOR",inst:"IDOR (Rede D'Or)",banca:"IDOR",status:"ok",anos:"2023–2026"},
 {id:"sms-curitiba",nome:"Dossiê SMS Curitiba",inst:"SMS Curitiba",banca:"SMS-CURITIBA",status:"ok",anos:"2027"},
 {id:"unesc",nome:"Dossiê UNESC",inst:"UNESC",banca:"UNESC",status:"ok",anos:"2026"},
 {id:"ipsemg",nome:"Dossiê IPSEMG",inst:"IPSEMG",banca:"IPSEMG",status:"ok",anos:"2026"},
 {id:"ufes",nome:"Dossiê UFES",inst:"UFES",banca:"UFES",status:"ok",anos:"2025"},
 {id:"icc",nome:"Dossiê ICC",inst:"ICC",banca:"ICC",status:"ok",anos:"2026"},
 {id:"psu-al",nome:"Dossiê PSU-AL",inst:"PSU-AL",banca:"PSU-AL",status:"ok",anos:"2026"},
 {id:"sms-sp",nome:"Dossiê SMS-SP",inst:"SMS-SP",banca:"SMS-SP",status:"ok",anos:"2024"},
 {id:"unitau",nome:"Dossiê UNITAU",inst:"UNITAU",banca:"UNITAU",status:"ok",anos:"2026"},
 {id:"surce",nome:"Dossiê SURCE",inst:"SURCE",banca:"SURCE",status:"ok",anos:"2021, 2024"},
 {id:"ses-go",nome:"Dossiê SES-GO",inst:"SES-GO",banca:"SES-GO",status:"ok",anos:"2023, 2025–2026"},
 {id:"ufcspa",nome:"Dossiê UFCSPA",inst:"UFCSPA",banca:"UFCSPA",status:"ok",anos:"2022–2023, 2025–2027"},
 {id:"puc-sp",nome:"Dossiê PUC-SP",inst:"PUC-SP",banca:"PUC-SP",status:"ok",anos:"2021–2022, 2024–2026"},
 {id:"ufrj",nome:"Dossiê UFRJ",inst:"UFRJ",banca:"UFRJ",status:"ok",anos:"2025"},
 {id:"dante",nome:"Dossiê Dante Pazzanese",inst:"Dante Pazzanese",banca:"DANTE",status:"ok",anos:"2025–2026"},
 {id:"hpp",nome:"Dossiê HPP",inst:"HPP",banca:"HPP",status:"ok",anos:"2025–2026"},
 {id:"uel",nome:"Dossiê UEL",inst:"UEL",banca:"UEL",status:"ok",anos:"2026"},
 {id:"famema",nome:"Dossiê FAMEMA",inst:"FAMEMA",banca:"FAMEMA",status:"ok",anos:"2025–2026"},
 {id:"puc-pr",nome:"Dossiê PUC-PR",inst:"PUC-PR",banca:"PUC-PR",status:"ok",anos:"2025–2026"},
 {id:"amp-pr",nome:"Dossiê AMP-PR",inst:"AMP-PR",banca:"AMP-PR",status:"ok",anos:"2021–2026"},
 {id:"sírio-libanês",nome:"Dossiê Sírio-Libanês",inst:"Sírio-Libanês",banca:"SÍRIO-LIBANÊS",status:"ok",anos:"2025–2026"},
 {id:"einstein",nome:"Dossiê Einstein",inst:"Einstein",banca:"EINSTEIN",status:"ok",anos:"2025–2026"},
 {id:"uepa",nome:"Dossiê UEPA",inst:"UEPA",banca:"UEPA",status:"ok",anos:"2020–2026"},
 {id:"hrac-usp",nome:"Dossiê HRAC-USP",inst:"HRAC-USP",banca:"HRAC-USP",status:"ok",anos:"2024–2026"},
 {id:"fmabc",nome:"Dossiê FMABC",inst:"FMABC",banca:"FMABC",status:"ok",anos:"2025–2026"},
 {id:"cermam",nome:"Dossiê CERMAM",inst:"CERMAM",banca:"CERMAM",status:"ok",anos:"2024–2026"},
 {id:"ses-rj",nome:"Dossiê SES-RJ",inst:"SES-RJ",banca:"SES-RJ",status:"ok",anos:"2025–2026"},
 {id:"ses-pe",nome:"Dossiê SES-PE",inst:"SES-PE",banca:"SES-PE",status:"ok",anos:"2024–2026"},
 {id:"psu-go",nome:"Dossiê PSU-GO",inst:"PSU-GO",banca:"PSU-GO",status:"ok",anos:"2025–2026"},
 {id:"famerp",nome:"Dossiê FAMERP",inst:"FAMERP",banca:"FAMERP",status:"ok",anos:"2024–2026"},
 {id:"hcpa",nome:"Dossiê HCPA",inst:"HCPA",banca:"HCPA",status:"ok",anos:"2021–2027"},
 {id:"iamspe",nome:"Dossiê IAMSPE",inst:"IAMSPE",banca:"IAMSPE",status:"ok",anos:"2021–2026"},
 {id:"hrsc",nome:"Dossiê HRSC",inst:"HRSC",banca:"HRSC",status:"ok",anos:"2026"},
 {id:"ufcg",nome:"Dossiê UFCG",inst:"UFCG",banca:"UFCG",status:"ok",anos:"2026"},
 {id:"uespi",nome:"Dossiê UESPI",inst:"UESPI",banca:"UESPI",status:"ok",anos:"2026"},
 {id:"santa casa rp",nome:"Dossiê SANTA CASA RP",inst:"SANTA CASA RP",banca:"SANTA CASA RP",status:"ok",anos:"2026"},
 {id:"hr prudente",nome:"Dossiê HR PRUDENTE",inst:"HR PRUDENTE",banca:"HR PRUDENTE",status:"ok",anos:"2026"},
 {id:"scbm",nome:"Dossiê SCBM",inst:"SCBM",banca:"SCBM",status:"ok",anos:"2026"},
 {id:"ufmt",nome:"Dossiê UFMT",inst:"UFMT",banca:"UFMT",status:"ok",anos:"2026"},
 {id:"ufrn",nome:"Dossiê UFRN",inst:"UFRN",banca:"UFRN",status:"ok",anos:"2026"},
 {id:"ufpb",nome:"Dossiê UFPB",inst:"UFPB",banca:"UFPB",status:"ok",anos:"2026"},
 {id:"ufgd",nome:"Dossiê UFGD",inst:"UFGD",banca:"UFGD",status:"ok",anos:"2026"},
 {id:"hob",nome:"Dossiê HOB",inst:"HOB",banca:"HOB",status:"ok",anos:"2026"},
 {id:"cesupa",nome:"Dossiê CESUPA",inst:"CESUPA",banca:"CESUPA",status:"ok",anos:"2026"},
 {id:"fubog",nome:"Dossiê FUBOG",inst:"FUBOG",banca:"FUBOG",status:"ok",anos:"2026"},
 {id:"iscmsp",nome:"Dossiê ISCMSP",inst:"ISCMSP",banca:"ISCMSP",status:"ok",anos:"2026"},
 {id:"bos",nome:"Dossiê BOS",inst:"BOS",banca:"BOS",status:"ok",anos:"2026"},
 {id:"his",nome:"Dossiê HIS",inst:"HIS",banca:"HIS",status:"ok",anos:"2026"},
 {id:"feluma",nome:"Dossiê FELUMA",inst:"FELUMA",banca:"FELUMA",status:"ok",anos:"2026"},
 {id:"hnmd",nome:"Dossiê HNMD",inst:"HNMD",banca:"HNMD",status:"ok",anos:"2026"},
 {id:"santa casa limeira",nome:"Dossiê SANTA CASA LIMEIRA",inst:"SANTA CASA LIMEIRA",banca:"SANTA CASA LIMEIRA",status:"ok",anos:"2026"},
 {id:"ufg",nome:"Dossiê UFG",inst:"UFG",banca:"UFG",status:"ok",anos:"2026"},
 {id:"ufsc",nome:"Dossiê UFSC",inst:"UFSC",banca:"UFSC",status:"ok",anos:"2026"},
 {id:"ufpi",nome:"Dossiê UFPI",inst:"UFPI",banca:"UFPI",status:"ok",anos:"2026"},
 {id:"into",nome:"Dossiê INTO",inst:"INTO",banca:"INTO",status:"ok",anos:"2026"},
 {id:"sabará",nome:"Dossiê SABARÁ",inst:"SABARÁ",banca:"SABARÁ",status:"ok",anos:"2026"},
 {id:"hmtj",nome:"Dossiê HMTJ",inst:"HMTJ",banca:"HMTJ",status:"ok",anos:"2026"},
 {id:"ufal",nome:"Dossiê UFAL",inst:"UFAL",banca:"UFAL",status:"ok",anos:"2026"},
 {id:"resimed",nome:"Dossiê RESIMED",inst:"RESIMED",banca:"RESIMED",status:"ok",anos:"2026"},
 {id:"h.foa (unifoa)",nome:"Dossiê H.FOA (UniFOA)",inst:"H.FOA (UniFOA)",banca:"H.FOA (UniFOA)",status:"ok",anos:"2026"},
 {id:"casa de saúde são josé",nome:"Dossiê Casa de Saúde São José",inst:"Casa de Saúde São José",banca:"Casa de Saúde São José",status:"ok",anos:"2026"},
 {id:"idomed",nome:"Dossiê IDOMED",inst:"IDOMED",banca:"IDOMED",status:"ok",anos:"2026"},
 {id:"huse (funesa)",nome:"Dossiê HUSE (FUNESA)",inst:"HUSE (FUNESA)",banca:"HUSE (FUNESA)",status:"ok",anos:"2026"},
 {id:"unirio (hugg)",nome:"Dossiê UNIRIO (HUGG)",inst:"UNIRIO (HUGG)",banca:"UNIRIO (HUGG)",status:"ok",anos:"2026"},
 {id:"esp-pb (ses-pb)",nome:"Dossiê ESP-PB (SES-PB)",inst:"ESP-PB (SES-PB)",banca:"ESP-PB (SES-PB)",status:"ok",anos:"2026"},
 {id:"huac/esp-pb",nome:"Dossiê HUAC/ESP-PB",inst:"HUAC/ESP-PB",banca:"HUAC/ESP-PB",status:"ok",anos:"2026"},
 {id:"uern",nome:"Dossiê UERN",inst:"UERN",banca:"UERN",status:"ok",anos:"2026"},
 {id:"lmecc (mossoró)",nome:"Dossiê LMECC (Mossoró)",inst:"LMECC (Mossoró)",banca:"LMECC (Mossoró)",status:"ok",anos:"2026"},
 {id:"sms florianópolis",nome:"Dossiê SMS Florianópolis",inst:"SMS Florianópolis",banca:"SMS Florianópolis",status:"ok",anos:"2026"},
 ...BANCAS.filter(b=>!["ENARE","USP-SP","UNIFESP","UERJ","SUS-SP","SCMSP","UNICAMP","SUS-BA","AMRIGS","SES-DF","PSU-MG","USP-RP","UNESP","IAMSPE","HCPA","FAMERP","PSU-GO","SES-GO","SES-PE","SES-RJ","CERMAM","FMABC","UEPA","EINSTEIN","SÍRIO-LIBANÊS","AMP-PR","PUC-PR","FAMEMA","UEL","HPP","DANTE","UFRJ","PUC-SP","UFCSPA","SES-GO","SURCE","UNITAU","SMS-SP","PSU-AL","ICC","UFES","IPSEMG","UNESC","SMS-CURITIBA","UFPA","HRAC-USP","HRSC","UFCG","UESPI","SANTA CASA RP","HR PRUDENTE","SCBM","UFMT","UFRN","UFPB","UFGD","HOB","CESUPA","FUBOG","ISCMSP","BOS","HIS","FELUMA","HNMD","SANTA CASA LIMEIRA","UFG","UFSC","UFPI","INTO","SABARÁ","HMTJ","UFAL","RESIMED","H.FOA (UniFOA)","Casa de Saúde São José","IDOMED","HUSE (FUNESA)","UNIRIO (HUGG)","ESP-PB (SES-PB)","HUAC/ESP-PB","UERN","LMECC (Mossoró)","SMS Florianópolis"].includes(b)).map(b=>({id:b.toLowerCase(),nome:"Dossiê "+b+" 2027",inst:b,status:"producao",anos:"2022–2026"}))
];
const QB=b=>Q.filter(q=>q.banca===b);
function anosTxt(b){const ys=[...new Set(Q.filter(q=>q.banca===b).map(q=>+q.ano))].filter(Boolean).sort((a,c)=>a-c);if(!ys.length)return "";const out=[];let i=0;while(i<ys.length){let j=i;while(j+1<ys.length&&ys[j+1]===ys[j]+1)j++;out.push(j>i?ys[i]+"–"+ys[j]:String(ys[i]));i=j+1;}return out.join(", ");}
DOSSIES.forEach(d=>{const t=anosTxt(d.banca||d.inst);d.anos=t||"—";if(!t)d.status="producao";});
const simsBanca=(b,rot,id,ano,rm)=>{const L=QB(b).filter(q=>q.tipo!=="aberta"&&!q.desat&&(!ano||String(q.ano)===String(ano))&&((q.rmais||"")===(rm||"")||(!!rm&&(q.also||[]).includes(rm))));if(rm)L.sort((x,y)=>((x.rmais===rm?x.num:(x.alsoNum||{})[rm])||0)-((y.rmais===rm?y.num:(y.alsoNum||{})[rm])||0));if(!L.length)return [];return [
 {id:id,nome:rot+": prova completa",desc:L.length+" questões válidas da prova oficial",qs:L.map(q=>q.id),min:Math.round(L.length*3)},
 ...AREAS.map(ar=>{const A=L.filter(q=>q.area===ar);return {id:id+"-"+ar,nome:rot+": "+ar,desc:A.length+" questões da área",qs:A.map(q=>q.id),min:Math.round(A.length*3)};}).filter(x=>x.qs.length)
];};
const SIMULADOS=[
 ...simsBanca("ENAMED/ENARE","ENAMED/ENARE 2026","enamed26",2026),...simsBanca("ENAMED/ENARE","ENAMED/ENARE 2025","enare25",2025),...simsBanca("ENAMED/ENARE","ENAMED/ENARE 2024","enare24",2024),...simsBanca("ENAMED/ENARE","ENAMED/ENARE 2023","enare23",2023),...simsBanca("ENAMED/ENARE","ENAMED/ENARE 2022","enare22",2022),...simsBanca("ENAMED/ENARE","ENAMED/ENARE 2021","enare21",2021),
 ...simsBanca("USP-SP","USP-SP 2026","usp26",2026),...simsBanca("USP-SP","USP-SP 2025","usp25",2025),...simsBanca("USP-SP","USP-SP 2024","usp24",2024),...simsBanca("USP-SP","USP-SP 2023","usp23",2023),...simsBanca("USP-SP","USP-SP 2022","usp22",2022),...simsBanca("USP-SP","USP-SP 2021","usp21",2021),
 ...simsBanca("UNIFESP","UNIFESP 2026","unifesp26",2026),...simsBanca("UNIFESP","UNIFESP 2024","unifesp24",2024),...simsBanca("UNIFESP","UNIFESP 2023","unifesp23",2023),...simsBanca("UNIFESP","UNIFESP 2022","unifesp22",2022),...simsBanca("UNIFESP","UNIFESP 2021","unifesp21",2021),
 ...simsBanca("UERJ","UERJ 2026","uerj26",2026),...simsBanca("UERJ","UERJ 2024","uerj24",2024),...simsBanca("UERJ","UERJ 2023","uerj23",2023),...simsBanca("UERJ","UERJ 2022","uerj22",2022),...simsBanca("UERJ","UERJ 2021","uerj21",2021),
 ...simsBanca("SUS-SP","SUS-SP 2026","sussp26",2026),...simsBanca("SUS-SP","SUS-SP 2025","sussp25",2025),...simsBanca("SUS-SP","SUS-SP 2024","sussp24",2024),...simsBanca("SUS-SP","SUS-SP 2023","sussp23",2023),...simsBanca("SUS-SP","SUS-SP 2022","sussp22",2022),...simsBanca("SUS-SP","SUS-SP 2021","sussp21",2021),
 ...simsBanca("ISCMSP","SCMSP 2026","iscmsp26",2026),...simsBanca("ISCMSP","SCMSP 2024","iscmsp24",2024),...simsBanca("ISCMSP","SCMSP 2023","iscmsp23",2023),...simsBanca("ISCMSP","SCMSP 2022","iscmsp22",2022),...simsBanca("ISCMSP","SCMSP 2021","iscmsp21",2021),
 ...simsBanca("UNICAMP","UNICAMP 2023","unicamp23",2023),...simsBanca("UNICAMP","UNICAMP 2022","unicamp22",2022),...simsBanca("UNICAMP","UNICAMP 2021","unicamp21",2021),
 ...simsBanca("SUS-BA","SUS-BA 2026","susba26",2026),...simsBanca("SUS-BA","SUS-BA 2024","susba24",2024),...simsBanca("SUS-BA","SUS-BA 2023","susba23",2023),...simsBanca("SUS-BA","SUS-BA 2021","susba21",2021),
 ...simsBanca("AMRIGS","AMRIGS 2026","amrigs26",2026),...simsBanca("AMRIGS","AMRIGS 2024","amrigs24",2024),...simsBanca("AMRIGS","AMRIGS 2023","amrigs23",2023),...simsBanca("AMRIGS","AMRIGS 2022","amrigs22",2022),...simsBanca("AMRIGS","AMRIGS 2021","amrigs21",2021),
 ...simsBanca("PSU-MG","PSU-MG 2026","psumg26",2026),...simsBanca("PSU-MG","PSU-MG 2024","psumg24",2024),...simsBanca("PSU-MG","PSU-MG 2023","psumg23",2023),...simsBanca("PSU-MG","PSU-MG 2022","psumg22",2022),...simsBanca("PSU-MG","PSU-MG 2021","psumg21",2021),
 ...simsBanca("SES-DF","SES-DF 2026","sesdf26",2026),...simsBanca("SES-DF","SES-DF 2025","sesdf25",2025),...simsBanca("SES-DF","SES-DF 2024","sesdf24",2024),...simsBanca("SES-DF","SES-DF 2023","sesdf23",2023),...simsBanca("SES-DF","SES-DF 2022","sesdf22",2022),...simsBanca("SES-DF","SES-DF 2021","sesdf21",2021),
 ...simsBanca("USP-RP","USP-RP 2026","usprp26",2026),...simsBanca("USP-RP","USP-RP 2025","usprp25",2025),...simsBanca("USP-RP","USP-RP 2024","usprp24",2024),...simsBanca("USP-RP","USP-RP 2023","usprp23",2023),...simsBanca("USP-RP","USP-RP 2021","usprp21",2021),
 ...simsBanca("UNESP","UNESP 2026","unesp26",2026),...simsBanca("UNESP","UNESP 2025","unesp25",2025),...simsBanca("UNESP","UNESP 2024","unesp24",2024),...simsBanca("UNESP","UNESP 2023","unesp23",2023),...simsBanca("UNESP","UNESP 2022","unesp22",2022),...simsBanca("UNESP","UNESP 2021","unesp21",2021),
 ...simsBanca("UFPA","UFPA 2026","ufpa26",2026),...simsBanca("UFPA","UFPA 2025","ufpa25",2025),...simsBanca("UFPA","UFPA 2023","ufpa23",2023),...simsBanca("UFPA","UFPA 2022","ufpa22",2022),...simsBanca("UFPA","UFPA 2021","ufpa21",2021),...simsBanca("UFPA","UFPA 2020","ufpa20",2020),...simsBanca("UFPA","UFPA 2019","ufpa19",2019),...simsBanca("UFPA","UFPA 2018","ufpa18",2018),...simsBanca("UFPA","UFPA 2017","ufpa17",2017),...simsBanca("UFPA","UFPA 2015","ufpa15",2015),...simsBanca("UFPA","UFPA 2014","ufpa14",2014),...simsBanca("UFPA","UFPA 2013","ufpa13",2013),...simsBanca("UFPA","UFPA 2012","ufpa12",2012),
 ...simsBanca("SMS-CURITIBA","SMS Curitiba 2027","smscur27",2027),
 ...simsBanca("UNESC","UNESC 2026","unesc26",2026),
 ...simsBanca("IPSEMG","IPSEMG 2026","ipsemg26",2026),
 ...simsBanca("UFES","UFES 2025","ufes25",2025),
 ...simsBanca("PUC-SP","PUC-SP 2026","pucsp26",2026),
 ...simsBanca("ICC","ICC 2026","icc26",2026),
 ...simsBanca("UFCSPA","UFCSPA 2027","ufcspa27",2027),...simsBanca("UFCSPA","UFCSPA 2023","ufcspa23",2023),...simsBanca("UFCSPA","UFCSPA 2022","ufcspa22",2022),
 ...simsBanca("HCPA","HCPA 2027","hcpa27",2027),...simsBanca("HCPA","HCPA 2023","hcpa23",2023),...simsBanca("HCPA","HCPA 2022","hcpa22",2022),...simsBanca("HCPA","HCPA 2021","hcpa21",2021),
 ...simsBanca("PSU-AL","PSU-AL 2026","psual26",2026),
 ...simsBanca("SMS-SP","SMS-SP 2024","smssp24",2024),
 ...simsBanca("UNITAU","UNITAU 2026","unitau26",2026),
 ...simsBanca("CERMAM","CERMAM 2024","cermam24",2024),
 ...simsBanca("SURCE","SURCE 2024","surce24",2024),...simsBanca("SURCE","SURCE 2021","surce21",2021),
 ...simsBanca("SES-GO","SES-GO 2023","sesgo23",2023),
 ...simsBanca("UFCSPA","UFCSPA 2026","ufcspa26",2026),...simsBanca("UFCSPA","UFCSPA 2025","ufcspa25",2025),
 ...simsBanca("PUC-SP","PUC-SP 2025","pucsp25",2025),...simsBanca("PUC-SP","PUC-SP 2024","pucsp24",2024),...simsBanca("PUC-SP","PUC-SP 2022","pucsp22",2022),...simsBanca("PUC-SP","PUC-SP 2021","pucsp21",2021),
 ...simsBanca("UFRJ","UFRJ 2025","ufrj25",2025),
 ...simsBanca("DANTE","Dante Pazzanese 2026","dante26",2026),...simsBanca("DANTE","Dante Pazzanese 2025","dante25",2025),
 ...simsBanca("HPP","HPP 2026","hpp26",2026),...simsBanca("HPP","HPP 2025","hpp25",2025),
 ...simsBanca("UEL","UEL 2026","uel26",2026),
 ...simsBanca("FAMEMA","FAMEMA 2026","famema26",2026),...simsBanca("FAMEMA","FAMEMA 2025","famema25",2025),
 ...simsBanca("PUC-PR","PUC-PR 2026","pucpr26",2026),...simsBanca("PUC-PR","PUC-PR 2025","pucpr25",2025),
 ...simsBanca("AMP-PR","AMP-PR 2026","amp26",2026),...simsBanca("AMP-PR","AMP-PR 2025","amp25",2025),...simsBanca("AMP-PR","AMP-PR 2024","amp24",2024),...simsBanca("AMP-PR","AMP-PR 2023","amp23",2023),...simsBanca("AMP-PR","AMP-PR 2022","amp22",2022),...simsBanca("AMP-PR","AMP-PR 2021","amp21",2021),
 ...simsBanca("SÍRIO-LIBANÊS","Sírio-Libanês 2026","sirio26",2026),...simsBanca("SÍRIO-LIBANÊS","Sírio-Libanês 2025","sirio25",2025),
 ...simsBanca("EINSTEIN","Einstein 2026","einstein26",2026),...simsBanca("EINSTEIN","Einstein 2025","einstein25",2025),
 ...simsBanca("UEPA","UEPA 2026","uepa26",2026),...simsBanca("UEPA","UEPA 2025","uepa25",2025),...simsBanca("UEPA","UEPA 2024","uepa24",2024),...simsBanca("UEPA","UEPA 2023","uepa23",2023),...simsBanca("UEPA","UEPA 2022","uepa22",2022),...simsBanca("UEPA","UEPA 2021","uepa21",2021),...simsBanca("UEPA","UEPA 2020","uepa20",2020),
 ...simsBanca("HRAC-USP","HRAC-USP 2026","hrac26",2026),...simsBanca("HRAC-USP","HRAC-USP 2025","hrac25",2025),...simsBanca("HRAC-USP","HRAC-USP 2024","hrac24",2024),
 ...simsBanca("FMABC","FMABC 2026","fmabc26",2026),...simsBanca("FMABC","FMABC 2025","fmabc25",2025),
 ...simsBanca("CERMAM","CERMAM 2026","cermam26",2026),...simsBanca("CERMAM","CERMAM 2025","cermam25",2025),
 ...simsBanca("SES-RJ","SES-RJ 2026","sesrj26",2026),...simsBanca("SES-RJ","SES-RJ 2025","sesrj25",2025),
 ...simsBanca("SES-PE","SES-PE 2026","sespe26",2026),...simsBanca("SES-PE","SES-PE 2025","sespe25",2025),...simsBanca("SES-PE","SES-PE 2024","sespe24",2024),
 ...simsBanca("SES-GO","SES-GO 2026","sesgo26",2026),...simsBanca("SES-GO","SES-GO 2025","sesgo25",2025),
 ...simsBanca("PSU-GO","PSU-GO 2026","psugo26",2026),...simsBanca("PSU-GO","PSU-GO 2025","psugo25",2025),
 ...simsBanca("FAMERP","FAMERP 2026","famerp26",2026),...simsBanca("FAMERP","FAMERP 2025","famerp25",2025),...simsBanca("FAMERP","FAMERP 2024","famerp24",2024),
 ...simsBanca("HCPA","HCPA 2026","hcpa26",2026),...simsBanca("HCPA","HCPA 2025","hcpa25",2025),...simsBanca("HCPA","HCPA 2024","hcpa24",2024),
 ...simsBanca("IAMSPE","IAMSPE 2026","iamspe26",2026),...simsBanca("IAMSPE","IAMSPE 2025","iamspe25",2025),...simsBanca("IAMSPE","IAMSPE 2024","iamspe24",2024),...simsBanca("IAMSPE","IAMSPE 2023","iamspe23",2023),...simsBanca("IAMSPE","IAMSPE 2022","iamspe22",2022),...simsBanca("IAMSPE","IAMSPE 2021","iamspe21",2021),
 ...simsBanca("UNIFESP","UNIFESP 2025","unifesp25",2025),
 ...simsBanca("UERJ","UERJ 2025","uerj25",2025),
 ...simsBanca("ISCMSP","SCMSP 2025","iscmsp25",2025),
 ...simsBanca("SUS-BA","SUS-BA 2025","susba25",2025),
 ...simsBanca("AMRIGS","AMRIGS 2025","amrigs25",2025),
 ...simsBanca("PSU-MG","PSU-MG 2025","psumg25",2025),
 {id:"mix",nome:"Simulado misto: todas as bancas",desc:Q.filter(q=>q.tipo!=="aberta"&&!q.desat&&!q.anul&&isOf(q)).length+" questões de todas as provas",qs:Q.filter(q=>q.tipo!=="aberta"&&!q.desat&&!q.anul&&isOf(q)).map(q=>q.id),min:Math.round(Q.filter(q=>q.tipo!=="aberta"&&!q.desat&&!q.anul&&isOf(q)).length*3)}
];
/*auto-sims*/(()=>{const BY={};Q.filter(q=>!q.ined).forEach(q=>{(BY[q.banca]=BY[q.banca]||new Set()).add(String(q.ano));});Object.keys(BY).forEach(b=>[...BY[b]].forEach(y=>{const rot=b+" "+y;if(!SIMULADOS.some(x=>x.nome===rot+": prova completa"))SIMULADOS.push(...simsBanca(b,rot,b.toLowerCase().replace(/[^a-z0-9]/g,"")+"-"+y,y));}));})();
/*rmais-sims*/(()=>{const S={};Q.filter(q=>q.rmais).forEach(q=>{[q.rmais].concat(q.also||[]).forEach(rm=>{S[q.banca+"|"+q.ano+"|"+rm]=1;});});Object.keys(S).sort().forEach(k=>{const [b,y,rm]=k.split("|");const rot=b+" "+y+" R+ "+rm;SIMULADOS.push(...simsBanca(b,rot,(b+"-"+y+"-r-"+rm).toLowerCase().replace(/[^a-z0-9]+/g,"-"),y,rm).slice(0,1));});})();
const AVISOS=[
 {id:"a1",t:"Bem-vindo(a) à MedRise!",d:"Comece pelo seu perfil: escolha a especialidade e as bancas. A plataforma inteira se organiza a partir disso.",dt:"Hoje"},
 {id:"a2",t:"Dossiês da banca",d:"Cada dossiê foi montado a partir das provas oficiais daquela instituição: o que mais cai, o que não cai e checklist da véspera. Abra o da sua banca em Dossiês.",dt:"Hoje"},
 {id:"a3",t:"Simulados liberados",d:"Provas completas de cada banca, simulado misto, por nível, da sua especialidade e adaptativo, com cronômetro, correção e ranking.",dt:"Hoje"}
];

/* ================= STATE ================= */
const KEY="medrise_v1";
let S;
function blank(){return {study:{},stA:{},stT:{},stPause:false,user:null,ans:{},saved:[],sims:[],hl:{},notes:[],cards:{},read:[],plan:{done:{}}};}
function load(){try{const r=localStorage.getItem(KEY);S=r?Object.assign(blank(),JSON.parse(r)):blank();}catch(e){S=blank();}}
function save(){try{if(run){S.run=Object.assign({},run,{left:Math.max(0,run.end-Date.now()),el:Math.max(0,(run._h||Date.now())-run.start)});delete S.run._h;}else S.run=null;}catch(e){}try{S.qf=qf;}catch(e){}S._ts=Date.now();let _cur=null;try{_cur=JSON.parse(localStorage.getItem(KEY)||"null");tabMerge(_cur);}catch(e){}
  /* aba sem conta (ex.: página inicial aberta) nunca apaga a conta que foi aberta em outra aba */
  if(!S.user&&_cur&&_cur.user)return;try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}try{schedulePush();}catch(e){}try{syQueue();}catch(e){}}
/* Várias abas abertas: nunca deixar uma aba velha apagar o que foi feito em outra */
function tabMerge(O){if(!O||!O.user||!S||!S.user||O.user.nome!==S.user.nome)return false;let ch=false;
  S.ans=S.ans||{};for(const k in (O.ans||{})){const a=O.ans[k],b=S.ans[k];if(!b||(a.ts||0)>(b.ts||0)){S.ans[k]=a;ch=true;}}
  if(O.rvq){S.rvq=S.rvq||{};for(const k in O.rvq){if((O.rvq[k]||0)>(S.rvq[k]||0)){S.rvq[k]=O.rvq[k];ch=true;}}}
  if(O.pl&&O.pl.days){S.pl=S.pl||{start:O.pl.start,days:{}};S.pl.days=S.pl.days||{};for(const d in O.pl.days){const o=O.pl.days[d],m=S.pl.days[d];if(!m){S.pl.days[d]=o;ch=true;continue;}if(!m.ids&&o.ids){m.ids=o.ids;ch=true;}if(o.pos!=null&&(o.pt||0)>(m.pt||0)){m.pos=o.pos;m.pt=o.pt;ch=true;}}}
  if(O.cx&&S.cx){for(const k in O.cx){if(!S.cx[k]){S.cx[k]=O.cx[k];ch=true;}}}
  return ch;}
window.addEventListener("storage",e=>{if(e.key!==KEY||!e.newValue)return;try{if(tabMerge(JSON.parse(e.newValue))){const r=(location.hash||"").slice(1).split("/")[0];if(["inicio","erros","plano","desempenho"].includes(r))render();}}catch(x){}});
load();
/* ===== Supabase: contas, sincronização, tutor IA, ranking ===== */
const SB_URL="https://aqcdmrlhzrguvqgfpjtc.supabase.co",SB_KEY="sb_publishable_mivWPQEyQ7xsWYByyJbmpQ_OKN09KND";
let sb=null,sbUser=null,sbReady=false,syncT=null,pulling=false;
const loadJS=src=>new Promise((ok,err)=>{const e=document.createElement("script");e.src=src;e.onload=ok;e.onerror=err;document.head.appendChild(e);});
async function sbInit(){try{if(!window.supabase)await loadJS("https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.min.js");
  sb=window.supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  const {data}=await sb.auth.getSession();sbUser=data&&data.session?data.session.user:null;
  if(sbUser){await pullState();restoreRun();checkAcc();}
  if(sbUser&&!S.user){await finishPending();if(S.user)location.hash="#inicio";}
  sb.auth.onAuthStateChange((ev,ses)=>{const was=sbUser&&sbUser.id;sbUser=ses?ses.user:null;if(sbUser&&sbUser.id!==was)checkAcc();if(ev==="PASSWORD_RECOVERY"){auth.recovery=true;location.hash="#nova-senha";render();}});
}catch(e){sb=null;}sbReady=true;render();}
function mergeState(L,R){if(!R||!R.user)return L;if(!L||!L.user)return Object.assign(blank(),R);
  const newer=(L._ts||0)>=(R._ts||0)?L:R,older=newer===L?R:L;const M=Object.assign(blank(),older,newer);
  M.ans=Object.assign({},older.ans||{},newer.ans||{});for(const k in (older.ans||{})){const a=older.ans[k],b=(newer.ans||{})[k];if(b&&a&&(a.t||0)>(b.t||0))M.ans[k]=a;}
  const sk=x=>(x.sid||x.nome||"")+"|"+(x.dt||x.date||"")+"|"+(x.total||"")+"|"+(x.secs||"")+"|"+(x.ok||"");const seen={};M.sims=[];[...(older.sims||[]),...(newer.sims||[])].forEach(x=>{const k=sk(x);if(!seen[k]){seen[k]=1;M.sims.push(x);}});
  M.saved=[...new Set([...(older.saved||[]),...(newer.saved||[])])];
  if(older.pl||newer.pl){const od=(older.pl||{}).days||{},nd=(newer.pl||{}).days||{};M.pl=Object.assign({},older.pl||{},newer.pl||{});M.pl.days={};
    new Set([...Object.keys(od),...Object.keys(nd)]).forEach(d=>{const o=od[d],n=nd[d];if(!o||!n){M.pl.days[d]=Object.assign({},o||n);return;}const x=Object.assign({},o,n);if(!n.ids&&o.ids)x.ids=o.ids;const po=(o.pt||0)>=(n.pt||0)?o:n;if(po.pos!=null){x.pos=po.pos;x.pt=po.pt;}M.pl.days[d]=x;});}
  if(older.rvq||newer.rvq){M.rvq=Object.assign({},older.rvq||{});for(const k in (newer.rvq||{}))M.rvq[k]=Math.max(M.rvq[k]||0,newer.rvq[k]);}
  M.bibseen={};[older.bibseen||{},newer.bibseen||{}].forEach(o=>{for(const d in o){M.bibseen[d]=Object.assign(M.bibseen[d]||{},o[d]);}});
  M.study=Object.assign({},older.study||{});for(const k in (newer.study||{}))M.study[k]=Math.max(M.study[k]||0,newer.study[k]);
  if(older.pl&&older.pl.days&&M.pl){M.pl=Object.assign({},M.pl);M.pl.days=Object.assign({},older.pl.days,(newer.pl&&newer.pl.days)||{});for(const k in older.pl.days){const o=older.pl.days[k],n=M.pl.days[k];if(o&&o.ids&&n&&!n.ids)M.pl.days[k]=Object.assign({},n,{ids:o.ids});}}
  M._ts=Math.max(L._ts||0,R._ts||0);return M;}
async function pullState(){if(!sb||!sbUser)return;pulling=true;try{const {data}=await sb.from("user_state").select("state").eq("user_id",sbUser.id).maybeSingle();
  if(data&&data.state&&data.state.user){const localNewer=S.user&&(S._ts||0)>(data.state._ts||0);S=mergeState(S,data.state);try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}try{await syStart();}catch(e){}if(!localNewer){try{if(S.qf)Object.assign(qf,S.qf);if(qf.listName==="Treino do dia"){const D=(S.pl&&S.pl.days||{})[dayKey()];if(D&&D.pos!=null&&qf.list&&D.pos<qf.list.length)qf.idx=+D.pos;}}catch(e){}run=null;restoreRun();}pulling=false;await pushState();}
  else if(S.user){try{await syStart();}catch(e){}await pushState();}}catch(e){}pulling=false;try{await restoreAns();}catch(e){}}
/* Respostas gravadas uma a uma na tabela answers: se alguma sumiu do estado (outro aparelho, falha de sync), volta daqui */
async function restoreAns(){if(!sb||!sbUser||!S||!S.user)return 0;let n=0;try{S.ans=S.ans||{};S.sent=S.sent||{};
  for(let from=0;;from+=1000){const {data,error}=await sb.from("answers").select("qid,choice,ok,created_at").eq("user_id",sbUser.id).order("created_at",{ascending:true}).range(from,from+999);if(error)break;
    (data||[]).forEach(r=>{S.sent[r.qid]=1;if(!S.ans[r.qid]){S.ans[r.qid]={ok:!!r.ok,ch:r.choice,ts:Date.parse(r.created_at)||Date.now()};n++;}});if(!data||data.length<1000)break;}
  if(n){save();try{const rr=route()[0];if(rr!=="questoes"&&rr!=="sim")render();}catch(e){}}}catch(e){}return n;}
async function pushState(){if(!sb||!sbUser||pulling)return;try{try{const {data}=await sb.from("user_state").select("state").eq("user_id",sbUser.id).maybeSingle();if(data&&data.state&&data.state.user){const m=mergeState(S,data.state);const ra=Object.keys(data.state.ans||{}).filter(k=>!(S.ans||{})[k]).length;if(ra){S.ans=m.ans;}S.sims=m.sims;S.saved=m.saved;S.bibseen=m.bibseen;S.study=m.study;if(m.pl&&m.pl.days)tabMerge({user:S.user,pl:m.pl});try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}}catch(e){}await sb.from("user_state").upsert({user_id:sbUser.id,state:S,updated_at:new Date().toISOString()});
  if(S.user)await sb.from("profiles").update({nome:S.user.nome,tipo:S.user.tipo,esp:S.user.esp,bancas:S.user.bancas,data_prova:S.user.data||null,horas:S.user.horas,fase:S.user.fase}).eq("id",sbUser.id);}catch(e){}}
function schedulePush(){if(!sbUser)return;clearTimeout(syncT);syncT=setTimeout(pushState,1500);}
/* ===== Progresso item a item no servidor (tabela progress_items) =====
   Cada resposta, conceito do caderno, dia do plano etc. vira uma linha com data/hora.
   O servidor só aceita a versão mais nova de cada linha, então nada sobrescreve nada. */
const SY={timer:null,busy:false,tok:"",pulling:false};
function syH(str){let h=2166136261;for(let i=0;i<str.length;i++){h^=str.charCodeAt(i);h=Math.imul(h,16777619);}return (h>>>0).toString(36)+"."+str.length.toString(36);}
function syC(v){if(v===null||typeof v!=="object")return JSON.stringify(v);if(Array.isArray(v))return "["+v.map(syC).join(",")+"]";return "{"+Object.keys(v).filter(k=>v[k]!==undefined).sort().map(k=>JSON.stringify(k)+":"+syC(v[k])).join(",")+"}";}  /* JSON com as chaves em ordem: o banco reordena os campos */
const SY_MAP=["ans","cx","cxq","rvq","cards","hl","qhl","qnote","bibck","bibseen","rvLog","study","stA","stT"];
const SY_SET=["saved","read"];
const SY_ARR=["sims","notes"];
const SY_MISC=["user","qf","run","stPause","rvCur","rvMore","cxMig","plan"];
const syKey=()=>"medrise_sync_"+(sbUser?sbUser.id:"");
function syLoad(){let o=null;try{o=JSON.parse(localStorage.getItem(syKey())||"null");}catch(e){}return o&&o.uid===sbUser.id?o:{uid:sbUser.id,h:{},its:{},pend:{},last:"",init:false};}
function sySave(st){try{localStorage.setItem(syKey(),JSON.stringify(st));}catch(e){}}
function syKK(key){const i=key.indexOf("|");return {kind:key.slice(0,i),k:key.slice(i+1)};}
function syFlat(){const F={};if(!S||!S.user)return F;
  SY_MAP.forEach(kind=>{const o=S[kind];if(o&&typeof o==="object"&&!Array.isArray(o))for(const k in o){if(o[k]!==undefined)F[kind+"|"+k]=o[k];}});
  SY_SET.forEach(kind=>{(Array.isArray(S[kind])?S[kind]:[]).forEach(id=>{F[kind+"|"+id]=1;});});
  SY_ARR.forEach(kind=>{(Array.isArray(S[kind])?S[kind]:[]).forEach(x=>{F[kind+"|"+syH(syC(x))]=x;});});
  if(S.pl){if(S.pl.start)F["misc|pl.start"]=S.pl.start;const D=S.pl.days||{};for(const d in D)F["day|"+d]=D[d];}
  SY_MISC.forEach(f=>{if(S[f]!==undefined&&S[f]!==null)F["misc|"+f]=S[f];});
  return F;}
function syApply(it,full){const kind=it.kind,k=it.k,v=it.val,del=it.del;
  if(SY_MAP.includes(kind)){if(!S[kind]||typeof S[kind]!=="object")S[kind]={};if(kind==="ans"){if(del||!v)return true;const b=S.ans[k];if(!b||(v.ts||0)>=(b.ts||0))S.ans[k]=v;return true;}if(del)delete S[kind][k];else S[kind][k]=v;return true;}
  if(SY_SET.includes(kind)){if(!Array.isArray(S[kind]))S[kind]=[];const i=S[kind].indexOf(k);if(del){if(i>=0)S[kind].splice(i,1);}else if(i<0)S[kind].push(k);return true;}
  if(SY_ARR.includes(kind)){if(!Array.isArray(S[kind]))S[kind]=[];const vk=del?k:syH(syC(v));const i=S[kind].findIndex(x=>{const h=syH(syC(x));return h===k||h===vk;});if(del){if(i>=0&&syH(syC(S[kind][i]))===k)S[kind].splice(i,1);}else if(i<0)S[kind].push(v);return true;}
  if(kind==="day"){S.pl=S.pl||{start:dayKey(),days:{}};S.pl.days=S.pl.days||{};if(del||!v)return true;const m=S.pl.days[k];if(!m){S.pl.days[k]=v;return true;}const x=Object.assign({},m,v);if(!v.ids&&m.ids)x.ids=m.ids;if((m.pt||0)>(v.pt||0)){x.pos=m.pos;x.pt=m.pt;}S.pl.days[k]=x;return true;}
  if(kind==="misc"){if(k==="pl.start"){if(!del&&v){S.pl=S.pl||{days:{}};S.pl.start=v;}return true;}
    if(!SY_MISC.includes(k))return false;
    if(k==="user"&&(del||!v))return false;              /* o sync nunca apaga a conta */
    if((k==="qf"||k==="run")&&!full)return "skip";       /* posição/simulado só ao abrir o site, pra não pular a tela no meio do uso */
    S[k]=del?null:v;
    if(k==="qf"&&v){try{Object.assign(qf,v);}catch(e){}}
    if(k==="run"){run=null;try{restoreRun();}catch(e){}}
    return true;}
  return false;}
function syDedupe(){SY_ARR.forEach(kind=>{if(!Array.isArray(S[kind]))return;const seen=new Set();S[kind]=S[kind].filter(x=>{const h=syC(x);if(seen.has(h))return false;seen.add(h);return true;});});}
function syQueue(){if(!sb||!sbUser||!S||!S.user)return;const st=syLoad();if(!st.init)return;
  syDedupe();const F=syFlat(),now=Date.now();let n=0;
  for(const key in F){const h=syH(syC(F[key]));if(st.h[key]!==h){st.h[key]=h;st.its[key]=now;st.pend[key]=Object.assign(syKK(key),{val:F[key],ts:now});n++;}}
  for(const key in st.h){if(!(key in F)){if(key.startsWith("ans|")||key.startsWith("day|"))continue;delete st.h[key];st.its[key]=now;st.pend[key]=Object.assign(syKK(key),{val:null,ts:now,del:true});n++;}}
  if(n){sySave(st);clearTimeout(SY.timer);SY.timer=setTimeout(()=>syFlush(false),400);}}
async function syTok(){try{const {data}=await sb.auth.getSession();SY.tok=data&&data.session?data.session.access_token:"";}catch(e){}return SY.tok;}
function syPost(items,tok,keep){const body=JSON.stringify({items});return fetch(SB_URL+"/rest/v1/rpc/save_items",{method:"POST",keepalive:!!keep&&body.length<60000,headers:{"apikey":SB_KEY,"Authorization":"Bearer "+tok,"Content-Type":"application/json"},body});}
async function syFlush(closing){if(!sb||!sbUser)return;const st=syLoad();const keys=Object.keys(st.pend);if(!keys.length)return;
  if(closing){if(!SY.tok)return;for(let i=0;i<keys.length;i+=40){try{syPost(keys.slice(i,i+40).map(k=>st.pend[k]),SY.tok,true);}catch(e){}}return;}   /* ao fechar: dispara sem esperar; reenviado na próxima abertura se não chegar */
  if(SY.busy)return;SY.busy=true;let fail=false;
  try{const tok=await syTok();if(!tok){fail=true;return;}
    for(let i=0;i<keys.length;i+=400){const ch=keys.slice(i,i+400);const sent={};const items=ch.map(k=>{sent[k]=st.pend[k].ts;return st.pend[k];});
      const r=await syPost(items,tok,false);if(!r.ok){fail=true;break;}
      const cur=syLoad();ch.forEach(k=>{if(cur.pend[k]&&cur.pend[k].ts===sent[k])delete cur.pend[k];});sySave(cur);}
  }catch(e){fail=true;}finally{SY.busy=false;}
  const left=Object.keys(syLoad().pend).length;if(left){clearTimeout(SY.timer);SY.timer=setTimeout(()=>syFlush(false),fail?20000:300);}}
async function syPull(full){if(!sb||!sbUser||!S||!S.user||SY.pulling)return false;SY.pulling=true;let changed=false,skipped=false;
  try{const st=syLoad();const PG=1000;let from=0,maxU=st.last||"";
    for(;;){let q=sb.from("progress_items").select("kind,k,val,ts,del,updated_at").eq("user_id",sbUser.id).order("updated_at",{ascending:true}).range(from,from+PG-1);
      if(st.init&&st.last)q=q.gt("updated_at",st.last);
      const {data,error}=await q;if(error)throw error;
      (data||[]).forEach(it=>{const key=it.kind+"|"+it.k;if(it.updated_at>maxU)maxU=it.updated_at;
        if((+it.ts||0)>(st.its[key]||0)){const ok=syApply(it,full);if(ok==="skip"){skipped=true;return;}if(ok)changed=true;st.its[key]=+it.ts;if(it.del)delete st.h[key];else st.h[key]=syH(syC(it.val));delete st.pend[key];}});
      if(!data||data.length<PG)break;from+=PG;}
    if(!skipped)st.last=maxU;st.init=true;sySave(st);
  }catch(e){SY.pulling=false;return false;}
  SY.pulling=false;
  if(changed){try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}
  syQueue();return changed;}
async function syStart(){if(!sb||!sbUser)return;await syTok();const ch=await syPull(true);syQueue();syFlush(false);return ch;}
addEventListener("pagehide",()=>{try{syQueue();syFlush(true);}catch(e){}});
document.addEventListener("visibilitychange",()=>{try{if(document.hidden){syQueue();syFlush(true);}else{syPull(false).then(ch=>{if(ch){const r=(location.hash||"").slice(1).split("/")[0];if(r!=="questoes"&&r!=="sim")render();}});}}catch(e){}});
setInterval(()=>{if(sbUser&&!document.hidden)syTok();},10*60e3);

function flushPush(){if(!sbUser||!syncT)return;clearTimeout(syncT);syncT=null;pushState();}
addEventListener("pagehide",flushPush);document.addEventListener("visibilitychange",()=>{if(document.hidden)flushPush();});
async function aiCall(body){if(!sb||!sbUser)throw new Error("login");const {data}=await sb.auth.getSession();const tk=data&&data.session?data.session.access_token:"";
  const r=await fetch(SB_URL+"/functions/v1/tutor",{method:"POST",headers:{"Authorization":"Bearer "+tk,"apikey":SB_KEY,"Content-Type":"application/json"},body:JSON.stringify(body)});
  const j=await r.json().catch(()=>({erro:"Resposta inválida do tutor."}));if(!r.ok||j.erro)throw new Error(j.erro||"Erro no tutor");return j;}
const qPayload=q=>({banca:q.banca,ano:q.ano,area:q.area,tema:q.tema,e:q.e,a:q.a||[],gab:q.tipo==="aberta"?"":(corrL(q)+") "+(q.a&&q.a[q.c]||"")),resp:q.resp||"",com:q.com});
let tutorChat={qid:null,hist:[],loading:false,err:""};
async function tutorAsk(q,msg){if(tutorChat.qid!==q.id)tutorChat={qid:q.id,hist:[],loading:false,err:""};tutorChat.hist.push({role:"user",content:msg});tutorChat.loading=true;tutorChat.err="";render();
  try{const j=await aiCall({modo:"tutor",q:(route()[0]==="sim"&&run?Object.assign(qPayload(q),{gab:"(o aluno está fazendo um simulado e ainda não respondeu: NÃO revele, não confirme e não insinue qual alternativa é a correta; ajude só a entender o enunciado e os conceitos)",com:""}):qPayload(q)),hist:tutorChat.hist});tutorChat.hist.push({role:"assistant",content:j.texto});}catch(e){tutorChat.err=e.message==="login"?"Entre na sua conta pra conversar com o tutor.":e.message;tutorChat.hist.pop();}
  tutorChat.loading=false;render();}
function tutorBox(q){const sm=route()[0]==="sim"&&!!run;if(!qview.tutor||(qview.tutorId&&qview.tutorId!==q.id))return '<button class="btn ghost" style="margin-top:12px" data-act="tutor" data-id="'+q.id+'">'+ic("bot").replace('<svg','<svg width="18" height="18"')+''+(sm?'Tirar dúvida com o Tutor':'Não entendi, me explica de outro jeito')+'</button>';
  const chat=tutorChat.qid===q.id?tutorChat:{hist:[],loading:false,err:""};
  const msgs=chat.hist.map(m=>m.role==="user"?'<div style="margin:8px 0;text-align:right"><span style="display:inline-block;background:var(--ink);color:#fff;border-radius:14px 14px 4px 14px;padding:8px 12px;max-width:85%;text-align:left">'+esc(m.content)+'</span></div>':'<div style="margin:8px 0"><div style="background:#fff;border:1px solid var(--line);border-radius:14px 14px 14px 4px;padding:10px 12px;white-space:pre-wrap">'+esc(m.content)+'</div></div>').join("");
  return '<div class="tutor"><b style="display:flex;gap:8px;align-items:center">'+ic("bot").replace('aria-hidden="true"','aria-hidden="true" width="18" height="18"')+'Tutor MedRise'+(sbUser?' <span class="tag" style="font-size:11px">com IA</span>':'')+'</b>'+
   (sm?(chat.hist.length?'':'<p class="sub" style="margin:8px 0 0;font-size:13px">No simulado, o Tutor tira suas dúvidas sem revelar a resposta. O gabarito comentado aparece quando você entregar a prova.</p>'):(chat.hist.length?'':'<p style="margin:8px 0 0">'+esc(q.tut)+'</p>'))+msgs+(chat.loading?'<p class="sub" style="margin:8px 0">Tutor pensando…</p>':'')+(chat.err?'<p style="color:var(--bad);margin:8px 0;font-size:14px">'+esc(chat.err)+(sbUser?'':' <a href="#entrar">Entrar</a>')+'</p>':'')+
   (sbUser?'<div class="row" style="gap:8px;margin-top:10px;flex-wrap:nowrap"><input id="tutor-in" type="text" placeholder="'+(sm?'Pergunte sua dúvida (sem revelar a resposta)…':'Pergunte qualquer dúvida sobre esta questão…')+'" style="flex:1;min-width:0;border:1px solid var(--line);border-radius:12px;padding:10px 12px;font:inherit" '+(chat.loading?"disabled":"")+'><button class="btn" data-act="tutor-send" '+(chat.loading?"disabled":"")+'>Perguntar</button></div>'+(chat.hist.length||sm?'':'<button class="btn ghost sm" style="margin-top:8px" data-act="tutor-auto">Explica essa questão pra mim</button>'):'<p class="sub" style="margin:10px 0 0;font-size:13px"><a href="#entrar">Entre na sua conta</a> pra tirar dúvidas com o tutor de IA.</p>')+'</div>';}
let rk={data:null,loading:false,err:""};
async function loadRanking(){if(!sb||!sbUser||rk.loading)return;rk.loading=true;try{const {data,error}=await sb.rpc("ranking",{p_sid:null,p_lim:50});if(error)throw error;rk.data=data||[];}catch(e){rk.err="Não foi possível carregar o ranking.";}rk.loading=false;if(route()[0]==="ranking")render();}
let auth={modo:"entrar",msg:"",busy:false,recovery:false};
/* ===== Checkout Mercado Pago dentro do site (assinatura no cartão) ===== */
const MP_PUBLIC_KEY="APP_USR-bd6c3711-d0e6-4800-9e2b-11d0b7d3b8a2";            /* Public Key de produção da aplicação "MedRise Assinaturas" */
const PAYWALL=true;               /* true = só quem tem assinatura ativa (ou cortesia) usa a área do aluno */
const MP_PLANOS={mensal:{nome:"Plano Mensal",valor:159,txt:"R$ 159 por mês"},
  semestral:{nome:"Plano Semestral",valor:699,txt:"R$ 699 a cada 6 meses (sai por R$ 116,50/mês)"}};
let acc={ok:null},ck={st:"",err:"",brick:null};
async function checkAcc(){if(!sb||!sbUser)return;try{const {data,error}=await sb.rpc("tem_acesso");if(!error){const was=acc.ok;acc.ok=!!data;if(was!==acc.ok)render();}}catch(e){}}
function vSemAcesso(){return '<div class="ob"><div style="margin-bottom:26px">'+LOGO_FULL(46)+'</div><div class="card" style="padding:28px;max-width:520px;margin:0 auto;text-align:center"><h1>Falta só ativar seu plano</h1><p class="sub">Sua conta <b>'+esc(sbUser&&sbUser.email||"")+'</b> ainda não tem um plano ativo. Escolha um plano pra liberar a plataforma. Use este mesmo e-mail no pagamento.</p><div class="row" style="gap:10px;justify-content:center;margin-top:16px;flex-wrap:wrap"><a class="btn" href="#assinar/semestral">Plano Semestral</a><a class="btn ghost" href="#assinar/mensal">Plano Mensal</a></div><p class="sub" style="font-size:13px;margin-top:14px">Já pagou? <a href="javascript:void(0)" data-act="acc-recheck">Verificar de novo</a> · <a href="javascript:void(0)" data-act="logout">Sair</a></p></div></div>';}
function vAssinar(k){const P=MP_PLANOS[k]||MP_PLANOS.semestral;k=MP_PLANOS[k]?k:"semestral";const m=ck.m||"cartao";if(ck.poll)clearInterval(ck.poll);ck={st:"",err:"",brick:null,m,k};
  return '<div class="ob"><div style="margin-bottom:22px"><a href="#home" style="display:inline-block">'+LOGO_FULL(42)+'</a></div><div class="card" style="padding:24px;max-width:560px;margin:0 auto">'+
  '<div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap"><div><span class="tag">Pagamento seguro</span><h1 style="margin-top:8px">'+P.nome+'</h1><p class="sub" style="margin:4px 0 0">'+(m==="pix"?"R$ "+P.valor+" · "+(k==="mensal"?"30 dias":"6 meses")+" de acesso":P.txt)+'</p></div>'+
  '<div class="row" style="gap:6px">'+Object.keys(MP_PLANOS).map(x=>'<a class="chip'+(x===k?' on':'')+'" style="text-decoration:none" href="#assinar/'+x+'">'+(x==="mensal"?"Mensal":"Semestral")+'</a>').join("")+'</div></div>'+
  '<div class="chips" style="margin-top:16px;gap:8px"><button class="chip'+(m==="cartao"?' on':'')+'" data-act="ck-m" data-v="cartao">Cartão</button><button class="chip'+(m==="pix"?' on':'')+'" data-act="ck-m" data-v="pix">PIX</button></div>'+
  '<div class="ck-trust"><div class="ck-tr-h">'+ic("shield")+'<b>7 dias pra testar sem risco</b></div><p>Entre, use tudo e, se não gostar, peça o reembolso em até 7 dias: devolvemos 100% do valor, sem perguntas.'+'</p><ul><li>✓ Acesso na hora, no celular e no computador</li><li>✓ Plano do dia pela sua banca, questões comentadas e Tutor IA</li><li>✓ Não passou na prova? Devolvemos 100%</li>'+(k==="mensal"?'<li>✓ Cancele quando quiser, sem multa</li>':'')+'</ul></div>'+
  '<div id="ck-box" style="margin-top:14px">'+(!MP_PUBLIC_KEY?'<p class="sub">Pagamento indisponível no momento.</p>':m==="pix"?pixForm(k):'<label class="f">'+(sbUser?'E-mail (o mesmo da sua conta)':'Seu melhor e-mail <span style="font-weight:400">(você vai entrar na plataforma com ele)</span>')+'<input type="email" id="ck-email-c" autocomplete="email" value="'+esc((sbUser&&sbUser.email)||CKMAIL||"")+'" placeholder="voce@email.com"></label><div id="ck-brick" style="margin-top:12px"><p class="sub">Carregando pagamento…</p></div>')+'</div>'+
  '<p class="sub" style="font-size:12px;margin:14px 0 0;text-align:center"><span style="display:inline-block;width:14px;height:14px;vertical-align:-2px">'+ic("shield")+'</span> Os dados do cartão vão direto pro Mercado Pago, a MedRise não vê nem guarda o número do cartão. Não passou? Devolvemos 100%. Veja os <a href="#termos">Termos de Uso</a>.</p></div></div>';}
document.addEventListener("input",e=>{if(e.target&&e.target.id==="doss-q"){const v=e.target.value.normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase().trim();let n=0;document.querySelectorAll("#doss-grid>a").forEach(a=>{const ok=!v||a.dataset.q.includes(v);a.style.display=ok?"":"none";if(ok)n++;});const z=document.getElementById("doss-none");if(z)z.style.display=n?"none":"";}});
document.addEventListener("toggle",e=>{const d=e.target;if(!d||!d.open||!d.dataset||!d.dataset.bk||!d.dataset.did)return;const did=d.dataset.did,k=d.dataset.bk;S.bibseen=S.bibseen||{};const o=S.bibseen[did]=S.bibseen[did]||{};if(o[k])return;o[k]=Date.now();save();const c=d.querySelector(':scope>summary .bib-ok');if(c)c.classList.add("on");const pr=document.getElementById("bib-prog-t");const B=BIB[did];if(pr&&B)pr.innerHTML=bibProg(did,Math.min(30,B.temas.length));},true);
let CKB=null,CKT=0,CKE=null,CKMAIL="";document.addEventListener("input",e=>{if(e.target&&e.target.id==="ck-email-c")CKMAIL=e.target.value.trim();if(e.target&&e.target.id==="ck-email-c"&&!CKB){clearTimeout(CKE);CKE=setTimeout(()=>{if(!CKB&&/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e.target.value.trim()))mountCheckout(ck.k);},700);}});async function mountCheckout(k){if(!MP_PUBLIC_KEY||ck.m==="pix")return;k=MP_PLANOS[k]?k:"semestral";const P=MP_PLANOS[k];
  try{if(!window.MercadoPago)await loadJS("https://sdk.mercadopago.com/js/v2");
    const tok=++CKT;
    if(CKB){const ob=CKB;CKB=null;try{await ob.unmount();}catch(e){}}
    if(tok!==CKT)return;
    const mp=new window.MercadoPago(MP_PUBLIC_KEY,{locale:"pt-BR"});
    const el=document.getElementById("ck-brick");if(!el)return;
    const em0=String((($("#ck-email-c")||{}).value)||"").trim().toLowerCase();
    if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(em0)){el.innerHTML='<div style="border:1px dashed var(--line);border-radius:12px;padding:18px;text-align:center"><p class="sub" style="margin:0">Digite seu e-mail acima pra liberar o pagamento com cartão.</p></div>';return;}
    const bid="ck-brick-"+tok;el.innerHTML='<div id="'+bid+'"></div>';
    let ready=false;setTimeout(()=>{if(!ready&&tok===CKT){const e2=document.getElementById(bid);if(e2&&e2.parentNode)e2.parentNode.insertAdjacentHTML("beforeend",'<p class="sub" style="text-align:center;font-size:14px">Demorando pra carregar? <a href="#" data-act="ck-retry">Tentar de novo</a></p>');}},12000);
    const br=await mp.bricks().create("cardPayment",bid,{
      initialization:{amount:P.valor,payer:{email:em0}},
      customization:{paymentMethods:{maxInstallments:1,types:{included:["credit_card"]}},visual:{style:{theme:"default",customVariables:{baseColor:"#0F766E"}},texts:{formSubmit:"Assinar "+P.nome}}},
      callbacks:{onReady:()=>{ready=true;},onError:e=>{console.log("brick",e);},
        onSubmit:async fd=>{const email=String((($("#ck-email-c")||{}).value)||(fd.payer&&fd.payer.email)||(sbUser&&sbUser.email)||"").trim().toLowerCase();
          if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ckErr("Digite seu e-mail antes de pagar.");const ei=$("#ck-email-c");if(ei)ei.focus();throw new Error("email");}
          const r=await fetch(SB_URL+"/functions/v1/mp-assinar",{method:"POST",headers:{"apikey":SB_KEY,"Content-Type":"application/json"},body:JSON.stringify({plano:k,token:fd.token,email})});
          const j=await r.json().catch(()=>({erro:"Erro de conexão. Tente de novo."}));
          if(!r.ok||j.erro){ckErr(j.erro||"Não foi possível concluir o pagamento.");throw new Error(j.erro||"erro");}
          ckOk(email,j.status);}}});
    if(tok!==CKT){try{br.unmount();}catch(e){}return;}CKB=br;ck.brick=br;
  }catch(e){const el=document.getElementById("ck-brick");if(el&&!el.children.length)el.innerHTML='<p class="sub" style="color:var(--bad)">Não foi possível carregar o pagamento. Atualize a página e tente de novo.</p>';}}
function pixForm(k){const P=MP_PLANOS[k];return '<p class="sub" style="margin:0 0 10px">Pagamento único de <b>R$ '+P.valor+'</b>, libera '+(k==="mensal"?"30 dias":"6 meses")+' de acesso. Quando acabar, é só pagar de novo (os dias somam).</p><label class="f">'+(sbUser?'E-mail (o mesmo da sua conta)':'Seu melhor e-mail <span style="font-weight:400">(você vai entrar na plataforma com ele)</span>')+'<input type="email" id="ck-email" autocomplete="email" value="'+esc((sbUser&&sbUser.email)||"")+'" placeholder="voce@email.com"></label><button class="btn" data-act="ck-pix" style="margin-top:12px;width:100%">Gerar PIX de R$ '+P.valor+'</button>';}
async function pixCriar(){const email=(($("#ck-email")||{}).value||"").trim().toLowerCase();if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)){ckErr("Digite um e-mail válido.");return;}
  const btn=document.querySelector('[data-act="ck-pix"]');if(btn){btn.disabled=true;btn.textContent="Gerando PIX…";}
  try{const r=await fetch(SB_URL+"/functions/v1/mp-pix",{method:"POST",headers:{"apikey":SB_KEY,"Content-Type":"application/json"},body:JSON.stringify({acao:"criar",plano:ck.k,email})});const j=await r.json().catch(()=>({erro:"Erro de conexão."}));
    if(!r.ok||j.erro){ckErr(j.erro||"Não foi possível gerar o PIX.");if(btn){btn.disabled=false;btn.textContent="Tentar de novo";}return;}
    ck.pix={id:j.id,email};const box=$("#ck-box");const t0=Date.now();
    box.innerHTML='<div style="text-align:center"><p class="sub" style="margin:0 0 8px">Abra o app do seu banco, escolha <b>PIX → Ler QR code</b> ou <b>Copia e cola</b>.</p><img src="data:image/png;base64,'+j.qr64+'" alt="QR code do PIX" style="width:220px;max-width:100%;border-radius:12px;border:1px solid var(--line)"><textarea id="ck-qr" readonly style="width:100%;margin-top:10px;font-size:12px;min-height:70px">'+esc(j.qr)+'</textarea><button class="btn" data-act="ck-copy" style="margin-top:8px;width:100%">Copiar código PIX</button><div style="display:flex;align-items:center;justify-content:center;gap:10px;margin-top:14px"><div class="ck-spin" style="width:22px;height:22px;border-width:3px;margin:0"></div><b id="ck-pst">Aguardando pagamento…</b></div><p class="sub" style="font-size:13px;margin:6px 0 0">Assim que o pagamento cair, você vai direto pro cadastro. O código expira em <b id="ck-clock" style="font-variant-numeric:tabular-nums">30:00</b>.</p></div>';
    const tc=setInterval(()=>{const c=$("#ck-clock");if(!c||!ck.pix){clearInterval(tc);return;}c.textContent=mmss(30*60e3-(Date.now()-t0));},1000);
    ck.poll=setInterval(async()=>{if(!ck.pix||Date.now()-t0>31*60e3){clearInterval(ck.poll);const e=$("#ck-pst");if(e)e.textContent="O código expirou. Gere um novo PIX.";ck.pix=null;return;}
      try{const r2=await fetch(SB_URL+"/functions/v1/mp-pix",{method:"POST",headers:{"apikey":SB_KEY,"Content-Type":"application/json"},body:JSON.stringify({acao:"status",id:ck.pix.id})});const j2=await r2.json();
        if(j2.status==="approved"){clearInterval(ck.poll);ckOk(ck.pix.email,"authorized");}}catch(e){}},5000);
  }catch(e){ckErr("Erro de conexão. Tente de novo.");if(btn){btn.disabled=false;btn.textContent="Tentar de novo";}}}
function ckErr(m){let b=document.getElementById("ck-err");if(!b){b=document.createElement("p");b.id="ck-err";b.style.cssText="color:var(--bad);font-size:14px;margin:10px 0 0";const box=document.getElementById("ck-box");if(box)box.prepend(b);}b.textContent=m;}
function ckHideOpts(){document.querySelectorAll("#root .card .chip").forEach(x=>x.style.display="none");}
function ckOk(email,st){if(ck.wait){clearInterval(ck.wait);ck.wait=null;}ckHideOpts();ck.email=email;const box=document.getElementById("ck-box");
  try{localStorage.setItem("medrise_buy_email",email);}catch(e){}
  if(st&&st!=="authorized"){ckWait(email);return;}
  if(!ck.bought){ck.bought=1;try{const P=MP_PLANOS[ck.k]||{};fbq("track","Purchase",{value:P.valor||0,currency:"BRL",content_name:P.nome||""})}catch(e){}}
  if(!box)return;
  const head='<div style="text-align:center;padding:6px 0 0"><span class="ic-c xl" style="margin:0 auto">'+ic("check")+'</span><h2 style="margin-top:12px">Pagamento aprovado!</h2>';
  if(sbUser){box.innerHTML=head+'<p class="sub">Seu plano está ativo. Entrando na plataforma…</p></div>';acc.ok=true;checkAcc();setTimeout(()=>{location.hash=S.user?"#inicio":"#cadastro";},1500);return;}
  box.innerHTML=head+'<p class="sub" style="margin-bottom:0">Agora crie sua conta pra entrar na plataforma.</p></div>'+
  '<div style="margin-top:16px;padding-top:16px;border-top:1px solid var(--line)"><label class="f">Seu nome<input type="text" id="ck-nome" autocomplete="name" placeholder="Como quer ser chamado(a)"></label>'+
  '<label class="f" style="margin-top:10px">E-mail (o mesmo do pagamento)<input type="email" value="'+esc(email)+'" readonly style="background:var(--soft,#f3f4f6);color:var(--mut,#6b7280)"></label>'+
  '<label class="f" style="margin-top:10px">Crie uma senha (mín. 6 caracteres)<input type="password" id="ck-pass" autocomplete="new-password" placeholder="Sua senha"></label>'+
  '<p id="ck-serr" style="color:var(--bad);font-size:14px;margin:8px 0 0"></p>'+
  '<button class="btn" data-act="ck-signup" style="width:100%;margin-top:12px">Criar minha conta</button>'+
  '<p class="sub" style="font-size:13px;margin:10px 0 0;text-align:center">Já tem conta com esse e-mail? <a href="#entrar">Entrar</a></p>'+
  '<p class="sub" style="font-size:12px;margin:6px 0 0;text-align:center">Ao criar a conta você concorda com os <a href="#termos">Termos de Uso</a> e a <a href="#privacidade">Política de Privacidade</a>.</p></div>';
  setTimeout(()=>{const n=$("#ck-nome");if(n)n.focus();},50);}
function mmss(ms){ms=Math.max(0,Math.round(ms/1000));return String(Math.floor(ms/60)).padStart(2,"0")+":"+String(ms%60).padStart(2,"0");}
function ckWait(email){const box=document.getElementById("ck-box");if(!box)return;ckHideOpts();const t0=Date.now();
  box.innerHTML='<div style="text-align:center;padding:14px 0"><div class="ck-spin"></div><h2 style="margin-top:14px">Confirmando seu pagamento…</h2><p class="sub">O Mercado Pago está analisando. Não feche esta tela: assim que confirmar, você vai direto pro cadastro.</p><p style="font-size:28px;font-weight:700;margin:10px 0 0;font-variant-numeric:tabular-nums" id="ck-clock">00:00</p><p class="sub" style="font-size:12px;margin:4px 0 0">Costuma levar menos de 1 minuto.</p></div>';
  let busy=false;ck.wait=setInterval(async()=>{const c=$("#ck-clock");if(!c){clearInterval(ck.wait);ck.wait=null;return;}c.textContent=mmss(Date.now()-t0);
    if(Date.now()-t0>20*60e3){clearInterval(ck.wait);ck.wait=null;box.innerHTML='<div style="text-align:center;padding:10px 0"><h2>Ainda em análise</h2><p class="sub">O Mercado Pago está demorando pra confirmar. Quando aprovar, o acesso é liberado no e-mail <b>'+esc(email)+'</b>. Você pode <a href="#cadastro">criar sua conta</a> agora com esse e-mail.</p></div>';return;}
    if(busy||(Date.now()-t0)%5000>1000)return;busy=true;
    try{const {data}=await sb.rpc("pagamento_ok",{p_email:email});if(data===true){ckOk(email,"authorized");return;}}catch(e){}busy=false;},1000);}
async function finishPending(){if(!sbUser||S.user)return;try{const p=JSON.parse(localStorage.getItem("medrise_ob")||"null");if(p){S.user=p;save();await pushState();localStorage.removeItem("medrise_ob");}}catch(e){}}
let pend=null;
function startConfirmWatch(em,pw){pend={em,pw,t0:Date.now(),busy:false};const tick=async()=>{if(!pend||pend.busy)return;if(Date.now()-pend.t0>30*60e3){clearInterval(pend.iv);pend=null;return;}pend.busy=true;
    try{const {data,error}=await sb.auth.signInWithPassword({email:pend.em,password:pend.pw});if(!error&&data&&data.user){clearInterval(pend.iv);pend=null;sbUser=data.user;await pullState();await finishPending();ob.ok="";toast("E-mail confirmado! Bem-vindo(a) à MedRise.");location.hash=S.user?"#inicio":"#cadastro";render();return;}}catch(e){}
    if(pend)pend.busy=false;};
  pend.iv=setInterval(tick,4000);window.addEventListener("focus",tick);}
function vNovaSenha(){return '<div class="ob"><div style="margin-bottom:26px">'+LOGO_FULL(46)+'</div><div class="card" style="padding:28px;max-width:440px;margin:0 auto"><h1>Crie sua nova senha</h1>'+(sbUser?'<label class="f" style="margin-top:16px">Nova senha (mín. 6 caracteres)<input type="password" id="ns-pass" autocomplete="new-password"></label>'+(auth.msg?'<p style="margin:12px 0 0;font-size:14px;color:'+(/pronto/i.test(auth.msg)?"var(--ok)":"var(--bad)")+'">'+esc(auth.msg)+'</p>':'')+'<button class="btn" style="width:100%;margin-top:18px" data-act="ns-save" '+(auth.busy?"disabled":"")+'>Salvar nova senha</button>':'<p class="sub">Abra esta página pelo link que enviamos ao seu e-mail.</p><a class="btn ghost" href="#entrar">Voltar pro login</a>')+'</div></div>';}
function vEntrar(){return '<div class="ob"><div style="margin-bottom:26px">'+LOGO_FULL(46)+'</div><div class="card" style="padding:28px;max-width:440px;margin:0 auto">'+
  '<h1>'+(auth.modo==="entrar"?"Entrar na sua conta":"Recuperar senha")+'</h1><p class="sub">'+(auth.modo==="entrar"?"Seu progresso fica salvo e acompanha você no celular e no computador.":"Digite seu e-mail e enviamos um link pra criar uma senha nova.")+'</p>'+
  '<label class="f" style="margin-top:16px">E-mail<input type="email" id="au-email" autocomplete="email" placeholder="voce@email.com"></label>'+
  (auth.modo==="entrar"?'<label class="f" style="margin-top:12px">Senha<input type="password" id="au-pass" autocomplete="current-password" placeholder="Sua senha"></label>':'')+
  (auth.msg?'<p style="margin:12px 0 0;font-size:14px;color:'+(/enviad|pronto/i.test(auth.msg)?"var(--ok)":"var(--bad)")+'">'+esc(auth.msg)+'</p>':'')+
  '<button class="btn" style="width:100%;margin-top:18px" data-act="'+(auth.modo==="entrar"?"au-login":"au-reset")+'" '+(auth.busy||!sb?"disabled":"")+'>'+(auth.busy?"Aguarde…":auth.modo==="entrar"?"Entrar":"Enviar link")+'</button>'+
  (!sb&&sbReady?'<p class="sub" style="font-size:13px;margin-top:10px">Login indisponível neste endereço. Acesse pelo site medrisebr.com.</p>':'')+
  '<div class="row" style="justify-content:space-between;margin-top:16px;font-size:14px">'+(auth.modo==="entrar"?'<a href="javascript:void(0)" data-act="au-modo" data-v="reset">Esqueci a senha</a>':'<a href="javascript:void(0)" data-act="au-modo" data-v="entrar">Voltar pro login</a>')+'<a href="#cadastro">Criar conta</a></div></div></div>';}
try{if("serviceWorker" in navigator&&location.protocol==="https:"&&!/claude\.ai|claudeusercontent|anthropic/.test(location.host)){navigator.serviceWorker.register("sw.js",{updateViaCache:"none"}).then(r=>{try{r.update()}catch(e){}}).catch(()=>{});navigator.serviceWorker.addEventListener("message",e=>{if(e.data&&e.data.type==="offline-done")toast("Pronto: questões e imagens disponíveis offline");});}}catch(e){}
/* Supabase (~220 KB): já entra se houver sessão/rota de conta; visitante da landing só carrega ao interagir ou após alguns segundos */
(function(){let go=false;const run=()=>{if(go)return;go=true;sbInit();};
  let has=false;try{for(let i=0;i<localStorage.length;i++){if(/^sb-.*-auth-token$/.test(localStorage.key(i))){has=true;break;}}}catch(e){}
  if(has||S.user||/access_token|type=recovery|^#(entrar|cadastro|assinar|nova-senha|perfil)/.test(location.hash+location.search)){setTimeout(run,0);return;}
  ["pointerdown","keydown","touchstart","hashchange"].forEach(ev=>window.addEventListener(ev,run,{once:true,passive:true}));
  setTimeout(run,6000);})();
window.addEventListener("beforeinstallprompt",e=>{e.preventDefault();window._bip=e;});
const STUDY_R=["questoes","simulados","sim","dossie","erros","flashcards","salvos"];
let stLastAct=Date.now(),stN=0;
const dayKey=(d)=>{d=d||new Date(Date.now()-4*3600e3);/* o dia de estudo vira às 4h: quem estuda de madrugada continua no dia anterior */return d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0")+"-"+String(d.getDate()).padStart(2,"0");};
const hms=s=>{s=Math.floor(s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60),x=s%60;return h+":"+String(m).padStart(2,"0")+":"+String(x).padStart(2,"0");};
const hm=s=>{s=Math.floor(s||0);const h=Math.floor(s/3600),m=Math.floor(s%3600/60);return h?h+"h"+String(m).padStart(2,"0"):m+"min";};
const stToday=()=>(S.study||{})[dayKey()]||0;
const stLastDays=n=>Array.from({length:n},(_,i)=>{const d=new Date();d.setDate(d.getDate()-(n-1-i));return {d,s:(S.study||{})[dayKey(d)]||0};});
const stWeek=()=>stLastDays(7).reduce((a,x)=>a+x.s,0);
const stTotal=()=>Object.values(S.study||{}).reduce((a,x)=>a+x,0);
function stState(){if(!S.user)return "off";if(S.stPause)return "pause";if(!STUDY_R.includes((location.hash||"#inicio").slice(1).split("/")[0]))return "away";if(document.hidden||Date.now()-stLastAct>5*60e3)return "idle";return "on";}
const ST_MSG={on:"Contando seu tempo de estudo",pause:"Pausado por você",away:"Abra questões, simulados ou dossiês pra contar",idle:"Parado: sem atividade há 5 min",off:""};
function stPaint(){const st=stState(),t=hms(stToday());
  document.querySelectorAll(".st-clk").forEach(e=>e.textContent=t);
  document.querySelectorAll(".st-dot").forEach(e=>e.classList.toggle("on",st==="on"));
  document.querySelectorAll(".st-msg").forEach(e=>e.textContent=ST_MSG[st]);
  document.querySelectorAll(".st-btn").forEach(e=>e.textContent=S.stPause?"Retomar cronômetro":"Pausar cronômetro");}
["mousemove","keydown","click","scroll","touchstart"].forEach(ev=>document.addEventListener(ev,()=>{stLastAct=Date.now();},{passive:true}));
const ST_OTHER="Dossiês e revisão";
function stCtx(){try{const r=(location.hash||"#inicio").slice(1).split("/")[0];
  if(r==="questoes"){return filteredQ()[qf.idx]||null;}
  if(r==="sim"&&run){return qById(run.qs[run.i])||null;}
  if(r==="flashcards"){const d=dueCards();return d[flash.i]||null;}
}catch(e){}return null;}
setInterval(()=>{if(stState()==="on"){const k=dayKey();S.study=S.study||{};S.study[k]=(S.study[k]||0)+1;
  S.stA=S.stA||{};S.stT=S.stT||{};const q=stCtx();if(q){S.stA[q.area]=(S.stA[q.area]||0)+1;const o=S.stT[q.tema]||(S.stT[q.tema]={a:q.area,s:0});o.s++;}else S.stA[ST_OTHER]=(S.stA[ST_OTHER]||0)+1;if(++stN%15===0)save();}stPaint();},1000);
window.addEventListener("pagehide",save);document.addEventListener("visibilitychange",()=>{if(document.hidden)save();});
const stWidget=()=>'<div class="stw" aria-label="Cronômetro de estudo"><div class="lbl">Estudo hoje</div><div class="clk st-clk">'+hms(stToday())+'</div><div class="st"><span class="st-dot"></span><span class="st-msg">'+ST_MSG[stState()]+'</span></div><button class="st-btn" data-act="st-toggle">'+(S.stPause?"Retomar cronômetro":"Pausar cronômetro")+'</button></div>';
function stCard(){const u=S.user||{};const meta=(u.horas||20)*3600;const wk=stWeek();const pct=Math.min(100,Math.round(wk/meta*100));
  const days=stLastDays(7);const nm=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  return '<div class="card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center"><div><h2>Tempo de estudo</h2><p class="sub" style="margin:4px 0 0">O cronômetro conta sozinho enquanto você está em questões, simulados, dossiês, erros, salvos ou flashcards. Pausa se você sair da aba ou ficar 5 min parado.</p></div><button class="btn ghost sm st-btn" data-act="st-toggle">'+(S.stPause?"Retomar cronômetro":"Pausar cronômetro")+'</button></div>'+
  '<div class="st-kpis"><div><b class="st-clk">'+hms(stToday())+'</b><span>Hoje</span></div><div><b>'+hm(wk)+'</b><span>Últimos 7 dias</span></div><div><b>'+hm(stTotal())+'</b><span>Total estudado</span></div><div><b>'+pct+'%</b><span>Meta da semana ('+(u.horas||20)+'h)</span></div></div>'+
  '<div class="bar-h" style="margin:6px 0 4px"><i style="width:'+pct+'%"></i></div>'+
  '<div class="chart" style="max-width:620px;margin-top:10px"><p class="sub" style="margin:0 0 4px;font-size:13px">Minutos estudados por dia</p>'+barChart(days.map(x=>({label:dayKey(x.d),short:nm[x.d.getDay()],value:Math.round(x.s/60),color:"#0FA3A3"})),{unit:"m",label:"Minutos estudados por dia",h:220})+'</div></div>';}
function corteFor(b){const e=espOf()||"Clínica Médica";const r=refCorte(b,e);if(r&&r.pct!=null)return {corte:r.pct,nc:{ref:(r.esp!==e?"ref.: ":"")+r.esp+" "+r.ano,fonte:"Nota de corte publicada"+(r.esp!==e?" (sem dado de "+e+" nesta banca)":"")}};const nc=NC[b]||NC[bancaQ(b)];if(nc)return {corte:nc.corte,nc:{ref:"ref.: "+nc.ref,fonte:nc.fonte}};return {corte:65,nc:null};}
const MIN_CHANCE=100;
function chanceApr(b){const bq=bancaQ(b);const L=Object.entries(S.ans).map(([id,r])=>[qById(id),r]).filter(([q])=>q&&q.banca===bq);
  const n=L.length;const cf=corteFor(b);const nc=cf.nc;const corte=cf.corte;
  if(n<MIN_CHANCE)return {b,n,acc:null,corte,p:null,nc,falta:MIN_CHANCE-n};
  const acc=L.filter(([,r])=>r.ok).length/n;
  const conf=Math.min(1,n/250);const z=(acc*100-corte)/7;const p0=1/(1+Math.exp(-z));const p=Math.round((0.5+(p0-0.5)*(0.4+0.6*conf))*100);
  return {b,n,acc:Math.round(acc*100),corte,p:Math.max(1,Math.min(99,p)),nc};}
function vChance(){const u=S.user||{};const bs=(u.bancas&&u.bancas.length?u.bancas:["ENARE"]);const s=stats();
  const all=[...new Set(Q.filter(isOf).map(q=>q.banca))].map(b=>{const L=Object.entries(S.ans).map(([id,r])=>[qById(id),r]).filter(([q])=>q&&q.banca===b);return {b,n:L.length,pct:L.length?Math.round(L.filter(([,r])=>r.ok).length/L.length*100):0};}).filter(x=>x.n);
  return '<div class="card" style="margin-bottom:16px"><h2>Chance de aprovação</h2><p class="sub" style="margin:4px 0 12px">Compara o seu acerto nas questões de cada banca com a nota de corte de referência. Quanto mais questões você faz, mais confiável fica a previsão.</p>'+
  '<div class="grid g3">'+bs.map(b=>{const c=chanceApr(b);const col=c.p==null?"var(--ink2)":c.p>=60?"var(--ok)":c.p>=35?"var(--warn)":"var(--bad)";
    return '<div class="card pad-s" style="background:#F6FBFA;box-shadow:none"><div class="row" style="justify-content:space-between;align-items:center"><b>'+esc(b)+'</b>'+(c.n<MIN_CHANCE?'<span class="tag gray">'+(c.n?c.n+' questões':'sem questões')+'</span>':'')+'</div><div class="chance" style="color:'+col+';margin-top:6px">'+(c.p==null?'—':c.p+'%')+'</div><p class="sub" style="margin:2px 0 0;font-size:13px">'+(c.acc==null?'<b>Questões respondidas insuficientes</b> pra dar nota ainda. Responda pelo menos '+MIN_CHANCE+' questões da '+esc(b)+(c.n?' (faltam '+c.falta+')':'')+'.<div class="bar-h" style="margin-top:8px"><i style="width:'+Math.round(c.n/MIN_CHANCE*100)+'%;background:var(--ink2)"></i></div><span style="font-size:12px">'+c.n+' de '+MIN_CHANCE+'</span>':'Seu acerto: <b>'+c.acc+'%</b> em '+c.n+' questões'+' · nota de corte: <b>'+c.corte+'%</b>'+(c.nc?' <span title="'+esc(c.nc.fonte||"")+'">('+esc(c.nc.ref||"")+')</span>':' (referência média)'))+'</p>'+(c.acc!=null?'<div class="bar-h" style="margin-top:8px;position:relative"><i style="width:'+c.acc+'%;background:'+col+'"></i><span style="position:absolute;top:-3px;left:'+c.corte+'%;width:2px;height:16px;background:var(--ink)"></span></div>':'')+'<a class="btn ghost sm" style="margin-top:10px" href="#questoes" data-act="qf-banca" data-v="'+esc(bancaQ(b))+'">Treinar esta banca</a></div>';}).join("")+'</div>'+
  '<p class="sub" style="font-size:12px;margin:10px 0 0">Estimativa estatística a partir das suas respostas, não é garantia de resultado.</p></div>'+
  (all.length?'<div class="card" style="margin-bottom:16px"><h2>Acerto por banca</h2>'+'<div class="chart" style="max-width:720px">'+barChart(all.map(x=>({label:x.b,short:x.b.replace("ENAMED/ENARE","ENARE"),value:x.pct,color:"#0FA3A3"})),{max:100,unit:"%",label:"Acerto por banca"})+'</div></div>':'');}
let vesp={b:"",m:15};
function espCard(){const e=espOf();if(!e)return "";const m=ESP_MAP[e];const nT=m.kw?Q.filter(q=>espKw(e,q)).length:0;const nF=espPool(e,"foco").length;
  return '<div class="card" style="margin-bottom:16px;border:2px solid #CDEFEA"><div class="row" style="justify-content:space-between;align-items:center;gap:12px"><div><span class="tag">Sua trilha</span><h2 style="margin-top:6px">'+esc(e)+'</h2><p class="sub" style="margin:2px 0 0">'+(m.kw?nT+' questões com temas de '+esc(e)+' + '+m.base.join(" e ")+' como base. ':'Foco em '+m.base.join(" e ")+'. ')+'Tudo no site já está filtrado pra sua área.</p></div>'+
  '<div class="row" style="gap:8px;flex-wrap:wrap"><a class="btn" href="#questoes" data-act="qf-foco" data-v="foco">Questões da minha área ('+nF+')</a><a class="btn ghost" href="#trilha">Resumo da especialidade</a><button class="btn ghost" data-act="sim-esp">Simulado de '+esc(e)+'</button></div></div></div>';}
function vTrilha(){const e=espOf();if(!e)return '<div class="empty">Escolha sua especialidade no <a href="#perfil">perfil</a> pra montar sua trilha.</div>';const m=ESP_MAP[e];
  const L=Q.filter(q=>m.kw?espKw(e,q):(!q.ined&&m.base.includes(q.area)));const by={};L.forEach(q=>{(by[q.tema]=by[q.tema]||[]).push(q);});const s=stats();
  const temas=Object.entries(by).sort((a,b)=>b[1].length-a[1].length);const areas=[...new Set(temas.map(([,v])=>v[0].area))].sort((x,y)=>(m.base.includes(y)?1:0)-(m.base.includes(x)?1:0));
  return '<div class="head"><div><h1>Trilha: '+esc(e)+'</h1><p class="sub">Resumo montado a partir de <b>'+L.filter(isOf).length+' questões oficiais</b> de '+new Set(L.filter(isOf).map(q=>q.banca)).size+' bancas'+(L.some(q=>q.ined)?' + <b>'+L.filter(q=>q.ined).length+' inéditas MedRise</b>':'')+', só com o que é da sua área. Clique em um tema pra treinar.</p></div><div class="row" style="gap:8px"><button class="btn ghost" data-act="speak" data-src="trilha">'+ic("play").replace('<svg','<svg width="16" height="16"')+' Ouvir</button><button class="btn" data-act="sim-esp">Simulado de '+esc(e)+'</button></div></div>'+
  (m.kw?'<div class="note" style="margin-bottom:14px">Além desses temas, o seu foco inclui <b>'+m.base.join(" e ")+'</b>, que é a base cobrada nas provas de '+esc(e)+'.</div>':'')+
  '<div class="card" id="trilha-txt">'+areas.map(a=>'<h2 style="margin-top:8px;color:'+(AREA_COLOR[a]||"var(--ink)")+'">'+esc(a)+'</h2>'+temas.filter(([,v])=>v[0].area===a).map(([t,v])=>{const q=v.find(x=>!x.anul)||v[0];const st=s.byTema[t];const pct=st&&st.t?Math.round(st.o/st.t*100):null;
    return '<div class="vesp-it" style="border-color:'+(AREA_COLOR[a]||"#0FA3A3")+'"><b>'+esc(t)+' <span class="tag gray" style="font-size:11px">'+v.length+(v.length>1?' questões':' questão')+'</span>'+(pct!=null?' <span class="tag '+(pct>=60?"ok":"bad")+'" style="font-size:11px">seu acerto: '+pct+'%</span>':'')+'</b><span>'+esc(q.tut||"")+'</span><p class="sub" style="margin:6px 0 0;font-size:14px">'+esc((q.com||"").split(/(?<=\.)\s/)[0])+'</p><a href="javascript:void(0)" data-act="trilha-tema" data-v="'+esc(t)+'" style="font-size:13px">Treinar este tema →</a></div>';}).join("")).join("")+'</div>';}
let _GF=null;const globalFreq=()=>_GF||(_GF=temaFreq(null));
function vespItems(b,m){let F;if(b==="__esp"){const e=espOf();F={};Q.filter(q=>e&&(ESP_MAP[e].kw?espKw(e,q):(!q.ined&&ESP_MAP[e].base.includes(q.area)))).forEach(q=>{F[q.tema]=F[q.tema]||{n:0,area:q.area,qs:[]};F[q.tema].n++;F[q.tema].qs.push(q);});}else F=temaFreq([bancaQ(b)]);const G=globalFreq();const top=Object.entries(F).map(([t,v])=>[t,Object.assign({},v,{g:(G[t]?G[t].n:v.n)})]).sort((x,y)=>(y[1].n*3+y[1].g)-(x[1].n*3+x[1].g));const n=m===15?10:30;
  return top.slice(0,n).map(([t,v])=>{const q=v.qs.find(x=>!x.anul)||v.qs[0];const extra=m===60?(q.tab||[]).slice(1,3).map(r=>r.join(": ")).join(" · "):"";return {t,area:v.area,n:v.n,g:v.g,tut:q.tut,extra,com:m===60?(q.com||"").split(/(?<=\.)\s/)[0]:""};});}
function vVespera(){const u=S.user||{};const opts=[...new Set((u.bancas||[]).concat(["ENARE","USP-SP","UNIFESP","UERJ","SUS-SP","SCMSP","PSU-MG","UNICAMP","SUS-BA","AMRIGS","SES-DF"]))].filter(b=>Q.some(q=>q.banca===bancaQ(b)));
  if(espOf())opts.unshift("__esp");if(!vesp.b||!opts.includes(vesp.b))vesp.b=opts[0];const it=vespItems(vesp.b,vesp.m);
  return '<div class="head"><div><h1>Modo Véspera</h1><p class="sub">Só o que mais cai na banca, no formato pra revisar na última hora. Dá pra ouvir em áudio no trânsito ou no plantão.</p></div><button class="btn" data-act="speak" data-src="vesp">'+ic("play").replace('<svg','<svg width="18" height="18"')+' Ouvir em áudio</button></div>'+
  '<div class="card pad-s" style="margin-bottom:16px;display:flex;gap:14px;flex-wrap:wrap;align-items:end"><label class="f" style="min-width:200px">Banca<select data-vesp="b">'+opts.map(b=>'<option value="'+esc(b)+'" '+(vesp.b===b?"selected":"")+'>'+(b==="__esp"?"Minha especialidade: "+esc(espOf()):esc(b))+'</option>').join("")+'</select></label><div><div class="f" style="font-size:13px;font-weight:600;color:var(--ink2);margin-bottom:6px">Tempo</div><div class="seg"><button class="'+(vesp.m===15?"on":"")+'" data-act="vesp-m" data-v="15">15 minutos</button><button class="'+(vesp.m===60?"on":"")+'" data-act="vesp-m" data-v="60">1 hora</button></div></div></div>'+
  '<div class="card" id="vesp-txt"><h2>'+(vesp.b==="__esp"?esc(espOf()):esc(vesp.b))+': '+(vesp.m===15?'os 10 temas que mais caem':'os 30 temas que mais caem, com detalhes')+'</h2>'+it.map((x,i)=>'<div class="vesp-it" style="border-color:'+(AREA_COLOR[x.area]||"#0FA3A3")+'"><b>'+(i+1)+'. '+esc(x.t)+' <span class="tag gray" style="font-size:11px">'+esc(x.area)+' · '+(x.n>1?'caiu '+x.n+'x nesta banca · ':'')+x.g+'x em todas as provas</span></b><span>'+esc(x.tut)+'</span>'+(x.com?'<p class="sub" style="margin:6px 0 0;font-size:14px">'+esc(x.com)+'</p>':'')+(x.extra?'<p class="sub" style="margin:4px 0 0;font-size:13px">'+esc(x.extra)+'</p>':'')+'</div>').join("")+
  '<p class="sub" style="margin-top:14px">Depois de ler, faça o <a href="#simulados">simulado adaptativo</a> pra fixar.</p></div>';}
let spk=null;
function speakText(txt){try{if(!("speechSynthesis" in window)){toast("Seu navegador não tem leitura em voz");return;}
  if(speechSynthesis.speaking){speechSynthesis.cancel();spk=null;document.querySelectorAll('[data-act="speak"]').forEach(b=>b.classList.remove("on"));return;}
  const parts=txt.replace(/\s+/g," ").match(/[^.!?]{1,220}[.!?]?/g)||[];const vs=speechSynthesis.getVoices();const voice=vs.find(v=>/pt[-_]BR/i.test(v.lang))||vs.find(v=>/^pt/i.test(v.lang));
  parts.forEach(p=>{const u=new SpeechSynthesisUtterance(p);u.lang="pt-BR";if(voice)u.voice=voice;u.rate=1.05;speechSynthesis.speak(u);});spk=1;toast("Tocando o áudio. Toque de novo pra parar.");}catch(e){toast("Não foi possível tocar o áudio");}}
function stMaterias(){
  const s=stats();const A=S.stA||{},T=S.stT||{};const tot=Object.values(A).reduce((a,x)=>a+x,0);
  const big=Math.max(0,...Object.values(A))>=18000;const val=x=>big?Math.round(x/360)/10:Math.round(x/60);const un=big?"h":"m";
  const areas=AREAS.concat([ST_OTHER]).map(a=>({label:a,short:a===ST_OTHER?"Dossiês":a.split(" ")[0].replace("Ginecologia","GO").replace("Medicina","Preventiva"),value:val(A[a]||0),color:AREA_COLOR[a]||"#9DB3B0"}));
  const temas={};Object.entries(T).forEach(([t,o])=>{temas[t]={a:o.a,s:o.s,t:0,o:0};});
  Object.entries(s.byTema).forEach(([t,v])=>{temas[t]=temas[t]||{a:v.area,s:0,t:0,o:0};temas[t].t=v.t;temas[t].o=v.o;});
  const rows=Object.entries(temas).map(([t,v])=>({t,a:v.a,s:v.s,n:v.t,pct:v.t?Math.round(v.o/v.t*100):null}));
  const weak=r=>r.pct!=null&&r.pct<60;
  rows.sort((x,y)=>(weak(y)-weak(x))||(weak(x)?x.s-y.s:y.s-x.s));
  const maxS=Math.max(60,...rows.map(r=>r.s));
  const alerta=rows.filter(r=>weak(r)&&r.s<1800).slice(0,3);
  const tag=r=>weak(r)?(r.s<1800?'<span class="tag bad">Precisa de mais horas</span>':'<span class="tag warn">Fraco, continue</span>'):(r.pct==null?'<span class="tag gray">Sem questões</span>':'<span class="tag ok">Bom</span>');
  return '<div class="card" style="margin-bottom:16px"><h2>Horas por matéria e por tema</h2><p class="sub" style="margin:4px 0 10px">Onde seu tempo está indo, comparado com o seu acerto nas questões e simulados. O tempo entra no tema da questão que está aberta na tela.</p>'+
  (alerta.length?'<div style="background:var(--bad-bg);color:var(--bad);border-radius:12px;padding:12px 14px;margin-bottom:12px;font-size:14px"><b>Atenção:</b> você está errando muito em '+alerta.map(r=>'<b>'+esc(r.t)+'</b> ('+r.pct+'% de acerto, '+hm(r.s)+' de estudo)').join(", ")+'. Vale reservar mais horas pra esses temas.</div>':'')+
  (tot?'<div class="chart" style="max-width:620px"><p class="sub" style="margin:0 0 4px;font-size:13px">Tempo por grande área ('+(big?"horas":"minutos")+')</p>'+barChart(areas,{unit:un,label:"Tempo por grande área",h:220})+'</div>':'<div class="empty">Estude pelo banco de questões ou pelos simulados pra ver suas horas por matéria.</div>')+
  (rows.length?'<div style="overflow-x:auto;margin-top:14px"><table class="tt"><thead><tr><th>Tema</th><th>Área</th><th style="width:30%">Tempo de estudo</th><th>Acerto</th><th></th></tr></thead><tbody>'+
   rows.slice(0,15).map(r=>'<tr><td><b>'+esc(r.t)+'</b></td><td class="sub" style="font-size:13px">'+esc(r.a||"")+'</td><td><div class="row" style="gap:8px;align-items:center;flex-wrap:nowrap"><div class="tbar" style="flex:1"><i style="width:'+Math.max(2,Math.round(r.s/maxS*100))+'%;background:'+(AREA_COLOR[r.a]||"#0FA3A3")+'"></i></div><span style="font-size:13px;white-space:nowrap">'+hm(r.s)+'</span></div></td><td>'+(r.pct==null?'—':r.pct+'% <span class="sub" style="font-size:12px">('+r.n+')</span>')+'</td><td>'+tag(r)+'</td></tr>').join("")+'</tbody></table></div>':'')+'</div>';}
let ob={ok:"",step:0,nome:"",tipo:"R1",esp:"",bancas:[],data:"",horas:20,fase:"Internato"};
let qf={area:"",tema:"",status:"",banca:"",ano:"",dif:"",foco:"auto",idx:0};
let qview={txt:"",sel:null,show:false,tutor:false,cut:{}};
let run=null; // simulado em andamento
function restoreRun(){try{if(!run&&S.run&&S.run.qs&&S.run.qs.length){const x=S.run;run=Object.assign({},x,{start:Date.now()-(x.el||0),end:Date.now()+(x.left||0)});delete run.left;delete run.el;}}catch(e){}}
restoreRun();try{if(S.qf)Object.assign(qf,S.qf);}catch(e){}
document.addEventListener("visibilitychange",()=>{if(!run)return;if(document.hidden){run._h=Date.now();}else if(run._h){const d=Date.now()-run._h;run.end+=d;run.start+=d;run._h=0;}});
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest("[data-act]");if(!t||!run||t.dataset.force)return;const a=t.dataset.act;if(!["sim-start","sim-esp","sim-nivel","sim-adapt","qf-20"].includes(a))return;
  const v=t.dataset.v||"";const sid=a==="sim-start"?t.dataset.id:a==="sim-esp"?"esp":a==="sim-nivel"?"nivel"+v:a==="sim-adapt"?"adapt":"sorteio";
  e.preventDefault();e.stopImmediatePropagation();
  if(run.sid===sid&&sid!=="sorteio"){location.hash="#sim";render();return;}
  const n=Object.keys(run.ans||{}).length;
  openModal('<h2 style="margin:0 0 6px">Você tem um simulado em andamento</h2><p class="sub" style="margin:0 0 14px"><b>'+esc(run.nome)+'</b> · '+n+' de '+run.qs.length+' respondidas. Se começar outro, esse é descartado.</p><div class="row" style="gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn ghost" id="sim-new-go">Descartar e começar novo</button><button class="btn" data-act="sim-resume">Continuar o que parei</button></div>');
  setTimeout(()=>{const b=document.getElementById("sim-new-go");if(b)b.onclick=()=>{closeModal();run=null;S.run=null;save();t.dataset.force="1";t.click();delete t.dataset.force;};},30);},true);
function qfResume(){try{const L=filteredQ();const i=L.findIndex(q=>!S.ans[q.id]);qf.idx=i<0?0:i;}catch(e){}}
function qfLabel(){if(qf.listName)return qf.listName;const f=[qf.banca,qf.ano,qf.area,qf.tema].filter(Boolean);return f.length?f.join(" · "):"Banco de questões";}
function bankBanner(){try{const L=filteredQ();if(!L.length||qf.done)return "";const n=L.filter(q=>S.ans[q.id]).length;if(!n||n>=L.length)return "";if(!qf.list&&!qf.banca&&!qf.area&&!qf.tema&&!qf.ano)return "";
  return '<div class="card" style="margin-bottom:18px;border:2px solid var(--brand,#0e7c86)"><div class="row" style="justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><span class="tag">Questões em andamento</span><h2 style="margin-top:8px">'+esc(qfLabel())+'</h2><p class="sub" style="margin:4px 0 0">'+n+' de '+L.length+' respondidas · você parou na questão '+(qf.idx+1)+'</p></div><a class="btn" href="#questoes">Continuar de onde parei</a></div></div>';}catch(e){return "";}}
function simBanner(){if(!run)return "";const n=Object.keys(run.ans||{}).length;const left=Math.max(0,run._h?run.end-run._h:run.end-Date.now());return '<div class="card" style="margin-bottom:18px;border:2px solid var(--brand,#0e7c86)"><div class="row" style="justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap"><div><span class="tag">Simulado em andamento</span><h2 style="margin-top:8px">'+esc(run.nome)+'</h2><p class="sub" style="margin:4px 0 0">'+n+' de '+run.qs.length+' respondidas · '+Math.ceil(left/60000)+' min restantes · questão '+(run.i+1)+'</p></div><div class="row" style="gap:8px"><button class="btn ghost" data-act="sim-discard">Descartar</button><button class="btn" data-act="sim-resume">Continuar de onde parei</button></div></div></div>';}
let flash={i:0,flip:false};

/* ================= HELPERS ================= */
const $=s=>document.querySelector(s);
const esc=s=>String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const L="ABCDE";
function toast(m){const t=$("#toast");t.textContent=m;t.style.display="block";clearTimeout(toast._t);toast._t=setTimeout(()=>t.style.display="none",2200);}
let _QM=null;function qById(id){if(!_QM){_QM=new Map();Q.forEach(q=>_QM.set(q.id,q));}return _QM.get(id);}
/* ---- dificuldade estimada (até termos o % de acerto real dos alunos) ---- */
const DIFF=(()=>{const sc=q=>{const w=(q.e||"").split(/\s+/).length;const aw=q.a&&q.a.length?q.a.join(" ").split(/\s+/).length/q.a.length:0;return w+aw*1.5+(q.img?45:0)+(q.tipo==="aberta"?35:0)+(q.ok?25:0)+(/EXCETO|INCORRETA|NÃO|INADEQUAD/.test(q.e||"")?20:0);};
  const v=Q.map(q=>[q.id,sc(q)]).sort((a,b)=>a[1]-b[1]);const m={};v.forEach(([id],i)=>{m[id]=i<v.length/3?"Fácil":(i<v.length*2/3?"Média":"Difícil");});return m;})();
const ANOS=[...new Set(Q.map(q=>String(q.ano)))].sort((a,b)=>b-a);
function temaFreq(bancas){const L=Q.filter(q=>isOf(q)).filter(q=>!bancas||!bancas.length||bancas.includes(q.banca)||(q.banca==="ISCMSP"&&bancas.includes("SCMSP"))||(q.banca==="ENAMED/ENARE"&&bancas.includes("ENARE")));const f={};(L.length?L:Q.filter(isOf)).forEach(q=>{const k=q.tema;f[k]=f[k]||{n:0,area:q.area,qs:[]};f[k].n++;f[k].qs.push(q);});return f;}
const bancaQ=b=>b==="SCMSP"?"ISCMSP":(b==="ENARE"?"ENAMED/ENARE":b);
/* nota de corte de referência (% de acertos) por banca: preenchida a partir dos resultados oficiais; null = sem dado */
const NC={"ENARE":{corte:83,ref:"Clínica Médica 2026: cerca de 830/1000 em vários hospitais",fonte:"Estratégia MED"},"USP-SP":{corte:83,ref:"Clínica Médica 2026, 1ª fase",fonte:"Estratégia MED / Fuvest"},"SUS-SP":{corte:61,ref:"Clínica Médica 2026, ampla concorrência",fonte:"usebip / Vunesp"},"SCMSP":{corte:78.7,ref:"Clínica Médica 2026, aprovação 1ª chamada",fonte:"usebip"},"UNICAMP":{corte:73.2,ref:"Clínica Médica 2026: 7,32 de 10",fonte:"usebip"}};
/* raio-x da concorrência, ciclo 2026 (fontes públicas: Estratégia MED, Medway, MedCof, usebip) */
const NCE={"UERJ":{"Anestesiologia":["86","86"],"Angiologia":["","70"],"Cardiologia":["71,5","82"],"Cirurgia Cardiovascular":["76","76"],"Cirurgia Geral":["88","91"],"Cirurgia Pediátrica":["86",""],"Cirurgia Plástica":["90,2","94"],"Cirurgia Torácica":["80","72"],"Cirurgia Vascular":["88","86"],"Clínica Médica":["84","86"],"Coloproctologia":["88","82"],"Dermatologia":["86,9","88"],"Endocrinologia":["64","82"],"Gastroenterologia":["67","86"],"Geriatria":["64","80"],"Ginecologia e Obstetrícia":["84","86"],"Hematologia":["62","82"],"Infectologia":["73","72"],"Medicina de Família e Comunidade":["71","72"],"Medicina Intensiva":["71","73"],"Medicina Intensiva Pediátrica":["87","70"],"Neonatologia":["","67,5"],"Nefrologia":["55,5","66"],"Neurocirurgia":["90","91"],"Neurologia":["83","87"],"Oftalmologia":["90","86"],"Ortopedia e Traumatologia":["76","81"],"Otorrinolaringologia":["83","88"],"Pediatria":["81","79"],"Pneumologia":["68","80"],"Psiquiatria":["89","87"],"Radiologia":["85","81"],"Reumatologia":["73","78"],"Urologia":["","86"],"Medicina Física e Reabilitação (Fisiatria)":["70","67"],"Medicina do Trabalho":["69","70"]},"UFRJ":{"Anestesiologia":["120","890"],"Cardiologia":["7,4",""],"Cirurgia Cardiovascular":["97","890"],"Cirurgia Geral":["117","900"],"Cirurgia Plástica":["8,8",""],"Cirurgia Vascular":["8,4",""],"Clínica Médica":["111","900"],"Coloproctologia":["7,6",""],"Dermatologia":["121","960"],"Endocrinologia":["7,4",""],"Gastroenterologia":["8",""],"Hematologia":["7",""],"Infectologia":["106","870"],"Medicina de Família e Comunidade":["85","830"],"Medicina Intensiva":["96","810"],"Medicina Nuclear":["85","780"],"Neurocirurgia":["118","920"],"Neurologia":["111","900–910"],"Ginecologia e Obstetrícia":["113","870–880"],"Oftalmologia":["782","880"],"Oncologia Clínica":["6,8",""],"Ortopedia e Traumatologia":["719","840"],"Otorrinolaringologia":["118","930"],"Patologia":["104","850"],"Pediatria":["102","850"],"Neonatologia":["5",""],"Medicina Intensiva Pediátrica":["6,8",""],"Psiquiatria":["117","920–940"],"Radiologia":["108","860"]},"SUS-SP":{"Anestesiologia":["7,04","67,1"],"Cardiologia":["6,6","50"],"Cirurgia Geral":["6,7","66"],"Cirurgia Plástica":["6,6","82"],"Cirurgia Vascular":["5","68"],"Clínica Médica":["6,3","61"],"Coloproctologia":["6","76"],"Dermatologia":["7,7","77"],"Endocrinologia":["8,2","54"],"Gastroenterologia":["8,4",""],"Ginecologia e Obstetrícia":["6,5","64"],"Hematologia":["6,8","50"],"Infectologia":["6,3","61"],"Mastologia":["5","56"],"Medicina de Emergência":["5,5","52"],"Medicina de Família e Comunidade":["5","53"],"Medicina Intensiva Pediátrica":["5,4","72"],"Nefrologia":["5,4",""],"Neonatologia":["5","74"],"Neurocirurgia":["7,8","78"],"Neurologia":["7,6","72"],"Oftalmologia":["7,6","75"],"Oncologia Clínica":["7","50"],"Ortopedia e Traumatologia":["5,5","57"],"Otorrinolaringologia":["7,5","74"],"Pediatria":["5,7","56"],"Pneumologia":["7,6",""],"Psiquiatria":["7,1","71"],"Radiologia":["7","69"],"Reumatologia":["6,4",""],"Urologia":["5,4","74"],"Cirurgia Cardiovascular":["7,2","73"],"Medicina Física e Reabilitação (Fisiatria)":["7,2","59"],"Medicina Intensiva":["5,6","52"],"Medicina Nuclear":["6,3","50"],"Patologia":["6,4","67"],"Radioterapia":["5,1","51"]},"USP-SP":{"Clínica Médica":["83","83"],"Medicina de Família e Comunidade":["63","68"],"Ginecologia e Obstetrícia":["81","83"],"Pediatria":["73","75"],"Anestesiologia":["84","83"],"Cirurgia Geral":["83","85"],"Dermatologia":["85","84"],"Infectologia":["80","69"],"Medicina de Emergência":["67","61"],"Neurocirurgia":["87","86"],"Neurologia":["86","82"],"Oftalmologia":["86","85"],"Ortopedia e Traumatologia":["69","75"],"Otorrinolaringologia":["85","86"],"Psiquiatria":["85","85"],"Radiologia":["78","80"],"Medicina Intensiva Pediátrica":["73","67"],"Neonatologia":["62","71"],"Mastologia":["65","76"],"Cirurgia Plástica":["97","101"],"Cirurgia Vascular":["98","89"],"Coloproctologia":["95","94"],"Urologia":["101","101"],"Cardiologia":["77","75"],"Endocrinologia":["86","84"],"Gastroenterologia":["78","75"],"Hematologia":["77","82"],"Nefrologia":["66","68"],"Pneumologia":["70","73"],"Reumatologia":["77","78"],"Oncologia Clínica":["80","78"],"Acupuntura":["60","60"],"Genética Médica":["60","62"],"Medicina do Trabalho":["60","69"],"Medicina Esportiva":["77","77"],"Medicina Física e Reabilitação (Fisiatria)":["61","64"],"Medicina Intensiva":["76","75"],"Medicina Legal e Perícia Médica":["61","65"],"Medicina Nuclear":["60","62"],"Patologia":["65","69"],"Patologia Clínica / Medicina Laboratorial":["67","62"],"Radioterapia":["61","60"],"Cirurgia Cardiovascular":["88","74"],"Medicina Preventiva e Social":["72","69"]},"SCMSP":{"Anestesiologia":["84,5","81,8"],"Cirurgia Geral":["84,5","82"],"Clínica Médica":["82,3","78,7"],"Dermatologia":["84,8","84,1"],"Ginecologia e Obstetrícia":["83,3","80,2"],"Infectologia":["76,45","76,55"],"Medicina de Emergência":["70,5","66,3"],"Neurocirurgia":["88,6","86,5"],"Neurologia":["84,6","83,8"],"Oftalmologia":["84,9","83,8"],"Ortopedia e Traumatologia":["79,9","76,8"],"Otorrinolaringologia":["86,5","82,9"],"Pediatria":["77,3","75,7"],"Psiquiatria":["86,3","83,8"],"Radiologia":["82,2","79,9"],"Cirurgia Plástica":["85,1","78,4"],"Cirurgia Vascular":["79,8","71,1"],"Coloproctologia":["85,2","74,7"],"Endocrinologia":["87,05","91,9"],"Gastroenterologia":["77,3","86,2"],"Hematologia":["75,8","80,3"],"Mastologia":["64,1","80,2"],"Medicina Intensiva Pediátrica":["73,1","69,35"],"Neonatologia":["76,2","77,7"],"Oncologia Clínica":["66,75","64,65"],"Pneumologia":["68,5","83,7"],"Reumatologia":["79,05","88"],"Urologia":["83,45","75,4"],"Medicina Física e Reabilitação (Fisiatria)":["77,3","72,2"],"Medicina do Trabalho":["70,8","76,01"],"Medicina Esportiva":["82,6","79,2"],"Medicina Intensiva":["75","72,6"],"Patologia":["86,4","75,8"],"Cirurgia Cardiovascular":["80,4","82"]},"UNICAMP":{"Anestesiologia":["6,63","7,43"],"Cardiologia":["7,47","7,36"],"Cirurgia Geral":["6,77","7,58"],"Cirurgia Plástica":["8,65","9,42"],"Cirurgia Vascular":["8,1","8,57"],"Clínica Médica":["6,52","7,32"],"Coloproctologia":["8,32","7,58"],"Dermatologia":["7,01","7,61"],"Endocrinologia":["8,26","8,29"],"Gastroenterologia":["7,99","7,49"],"Hematologia":["8,06","7,72"],"Infectologia":["5,45","6,35"],"Mastologia":["8,7","8,67"],"Medicina de Emergência":["5,4","5,76"],"Medicina de Família e Comunidade":["5,24","6,32"],"Medicina Intensiva Pediátrica":["6,95","7,54"],"Nefrologia":["6,73","6,92"],"Neonatologia":["7","7,02"],"Neurocirurgia":["6,95","7,92"],"Neurologia":["7,03","7,85"],"Ginecologia e Obstetrícia":["6,75","7,49"],"Oftalmologia":["6,76","7,63"],"Oncologia Clínica":["7,16","7,29"],"Ortopedia e Traumatologia":["5,64","7"],"Otorrinolaringologia":["6,74","7,75"],"Pediatria":["6,29","6,41"],"Pneumologia":["6,47","6,92"],"Psiquiatria":["6,7","7,71"],"Radiologia":["6,41","7,17"],"Reumatologia":["7,71","7,73"],"Urologia":["8,27","9,09"],"Genética Médica":["5,63","5,75"],"Medicina do Trabalho":["5,3","5,46"],"Medicina Intensiva":["5,43","5,79"],"Medicina Nuclear":["4,95","6,02"],"Medicina Preventiva e Social":["4,8","4,72"],"Patologia":["5,75","6,58"],"Radioterapia":["5","6,19"],"Patologia Clínica / Medicina Laboratorial":["5,39",""],"Cirurgia Cardiovascular":["7,52",""]},"SUS-BA":{"Anestesiologia":["22,15","24,9"],"Cirurgia Geral":["19,1","23,4"],"Clínica Médica":["17,65","22,05"],"Dermatologia":["22,4","26,85"],"Ginecologia e Obstetrícia":["19,855","24,25"],"Infectologia":["15,45","21,56"],"Medicina de Emergência":["15,75","17,1"],"Medicina de Família e Comunidade":["16,15","20,4"],"Neurocirurgia":["22,05",""],"Neurologia":["21,2","25,55"],"Oftalmologia":["19,55","23,15"],"Ortopedia e Traumatologia":["15,85","21,2"],"Otorrinolaringologia":["20,85","24,75"],"Pediatria":["16,05","20,55"],"Psiquiatria":["21,85","25,465"],"Radiologia":["19,45","23,6"],"Cardiologia":["7,7","11"],"Cirurgia Plástica":["11","14,4"],"Cirurgia Vascular":["7,4","8,7"],"Coloproctologia":["7,3",""],"Endocrinologia":["11",""],"Gastroenterologia":["9,8","12,4"],"Hematologia":["9,9","12,1"],"Mastologia":["8,1","10,2"],"Medicina Intensiva Pediátrica":["10,9","11,5"],"Nefrologia":["9,1","10,7"],"Neonatologia":["9,8","8,6"],"Oncologia Clínica":["8,6","8,6"],"Pneumologia":["9,1","10,4"],"Reumatologia":["11,7",""],"Urologia":["8,2","14"],"Genética Médica":["15,5",""],"Medicina do Trabalho":["20,45",""],"Medicina Física e Reabilitação (Fisiatria)":["15,7",""],"Medicina Intensiva":["15","17,2"],"Patologia":["18,9",""],"Radioterapia":["17,2",""],"Cirurgia Cardiovascular":["20,1","18,5"]},"ENARE":{"Anestesiologia":["683–857,2","820–968"],"Cirurgia Geral":["674,3–829,3","800–920"],"Clínica Médica":["607–823","760–930"],"Ginecologia e Obstetrícia":["660–810,5","800–930"],"Medicina de Família e Comunidade":["495,5–718,4","660–890"],"Ortopedia e Traumatologia":["570,9–786,1","730–910"],"Pediatria":["589–765","700–880"],"Patologia":["567–768,5","770–940"],"Medicina de Emergência":["489–753","600–850"],"Cirurgia Cardiovascular":["661–855,5","810–940"],"Medicina Física e Reabilitação (Fisiatria)":["602–636","730–790"],"Neurologia":["712,2–827,4","860–946"],"Medicina Intensiva":["505,5–748,5","660–910"],"Dermatologia":["778–842","891–990"],"Infectologia":["586,5–761,3","710–870"],"Psiquiatria":["702,3–823,46","870–968"],"Oftalmologia":["715,8–822,3","860–946"],"Neurocirurgia":["725–868,9","891–950"],"Radiologia":["620,5–800,25","820–930"],"Genética Médica":["602,5–641","740–810"],"Medicina do Trabalho":["642,9–681,1","800–830"],"Otorrinolaringologia":["742,8–818,5","880–990"],"Medicina Esportiva":["752–754,5","850–920"],"Radioterapia":["509,5–651,5","620–870"],"Acupuntura":["468–542,1","650"],"Homeopatia":["522","550"],"Medicina Nuclear":["567,5–789,4","750–810"],"Medicina Preventiva e Social":["","640"]},"SES-DF":{"Acupuntura":["67,11","90,75"],"Anestesiologia":["90,01–94,19","103,25–107,25"],"Cirurgia Geral":["85,7–91,94","101,7–105,05"],"Clínica Médica":["80,22–90,53","97,8–102"],"Infectologia":["70,79","93,2–97,05"],"Neurocirurgia":["92,64","106,04"],"Neurologia":["83,31","101,15"],"Oftalmologia":["89,25–89,33","106,43–107,53"],"Ortopedia e Traumatologia":["71,06–82,42","96,9–100,35"],"Otorrinolaringologia":["91,96","104,12"],"Patologia":["74,17","96,95"],"Psiquiatria":["88,01–92,02","106,92–111,38"],"Radiologia":["86,46–90,71","102,41–106,7"],"Cardiologia":["84,18","97,25–99,95"],"Cirurgia Vascular":["71,8","90,2"],"Coloproctologia":["79","96,75"],"Endocrinologia":["85,28–88,5","102,8–106,95"],"Gastroenterologia":["88,28","101,75"],"Mastologia":["68,75","84,65"],"Nefrologia":["77,82–81,08","91,35–99,8"],"Pneumologia":["88,73–90,78","96,25–101,25"],"Reumatologia":["85,18","94,95"],"Urologia":["74,1–82,75","97,8–98,1"],"Oncologia Clínica":["84,2–91,79","98–100,55"],"Medicina Intensiva Pediátrica":["66,83–86,77","80,9–86,9"],"Ginecologia e Obstetrícia":["82,12–90,21","99,75–102,75"],"Pediatria":["77,8–87,51","97,5–101,48"],"Neonatologia":["62,74–76,62","70,33–82,69"],"Medicina de Família e Comunidade":["74,14–74,38","96,95–98,1"],"Genética Médica":["76,04","90,35"],"Medicina do Trabalho":["69,03","102,08"],"Medicina Física e Reabilitação (Fisiatria)":["71,29","91,2"],"Medicina Preventiva e Social":["76,17","93,5"],"Medicina Intensiva":["64,47","94"],"Dermatologia":["92,03","110"],"Cirurgia Plástica":["87,75","100,9"],"Hematologia":["85,75","98,25"],"Medicina de Emergência":["69,97","85"]},"PSU-MG":{"Cirurgia Geral":["","69,4–85,6"],"Clínica Médica":["","59,5–86,2"],"Ginecologia e Obstetrícia":["","72,1–84,3"],"Pediatria":["","66,1–83,2"],"Mastologia":["","62–85"],"Anestesiologia":["","70,8–89,2"],"Cardiologia":["","50–71,2"],"Medicina Intensiva":["","45,7–76"],"Nefrologia":["","48,7–57"],"Neurocirurgia":["","82,4–92,1"],"Oftalmologia":["","81,62–87,7"],"Ortopedia e Traumatologia":["","66,2–84"],"Urologia":["","67–85,2"],"Medicina de Emergência":["","51,7–74,1"],"Neonatologia":["","57–78"],"Oncologia Clínica":["","47,7–62,5"],"Otorrinolaringologia":["","84,4–89,3"],"Medicina de Família e Comunidade":["","51,1–78,9"],"Radiologia":["","76,8–90"],"Radioterapia":["","60,6–87,4"],"Neurologia":["","76,4–89,2"],"Cirurgia Plástica":["","81–92"],"Psiquiatria":["","83,1–86,02"],"Cirurgia Cardiovascular":["","71,2–83,2"],"Cirurgia Vascular":["","54,5–90"],"Coloproctologia":["","79–80,2"],"Dermatologia":["","83,8–86,7"],"Endocrinologia":["","63,5–72"],"Gastroenterologia":["","67,2–78,5"],"Hematologia":["","52,5–71,7"],"Infectologia":["","75,2–75,46"],"Medicina do Trabalho":["","77,6"],"Medicina Esportiva":["","83,1"],"Homeopatia":["","51,3"],"Medicina Intensiva Pediátrica":["","56"],"Patologia":["","75"],"Reumatologia":["","67,5"]},"AMRIGS":{"Psiquiatria":["42–79","36–75"],"Clínica Médica":["39–72","35–65"],"Pediatria":["32–65","40–64"],"Cirurgia Geral":["39–74","28–70"],"Ginecologia e Obstetrícia":["31–73","40–67"],"Radiologia":["38–73","50–70"],"Medicina Intensiva":["43–65","45–60"],"Medicina de Família e Comunidade":["38–71","41–56"],"Oftalmologia":["50–79","50–74"],"Dermatologia":["50–82","50–78"],"Medicina Física e Reabilitação (Fisiatria)":["50–58","50"],"Neurocirurgia":["46–78","50–74"],"Ortopedia e Traumatologia":["37–73","50–67"],"Anestesiologia":["50–81","50–74"],"Neurologia":["50–72","50–67"],"Medicina de Emergência":["46–56","45–55"],"Infectologia":["45–51","51–54"],"Medicina Esportiva":["50",""],"Cirurgia Cardiovascular":["50–62","51"],"Otorrinolaringologia":["51–80","67–73"],"Patologia":["50","52"]},"UNIFESP":{"Dermatologia":["7,0","7,0"],"Neurologia":["7,0","7,0"],"Oftalmologia":["7,0","7,0"],"Neurocirurgia":["7,0","7,0"],"Ortopedia e Traumatologia":["6,5","6,5"],"Anestesiologia":["6,0","6,0"],"Cirurgia Geral":["6,0","6,0"],"Clínica Médica":["6,0","6,0"],"Ginecologia e Obstetrícia":["6,0","6,0"],"Pediatria":["6,0","6,0"],"Psiquiatria":["6,0","6,0"],"Radiologia":["6,0","6,0"]}};
const NCE_SC={"UERJ":"0–100","UFRJ":"2025: prova própria · 2026: ENARE (0–1000)","SUS-SP":"2025: 0–10 · 2026: 0–100","USP-SP":"nota da 1ª etapa (Fuvest)","SCMSP":"nota de aprovação, 0–100","UNICAMP":"0–10","SUS-BA":"pontos na prova","ENARE":"0–1000 · varia por hospital","SES-DF":"escala própria · varia por hospital","PSU-MG":"0–100 · varia por hospital · 2025 não divulgada","AMRIGS":"0–100 · varia por instituição (só acesso direto divulgado)","UNIFESP":"nota mínima exigida no edital (0–10)"};
const CONC={
 "ENARE":{vagas:"6.894",cand:"87.040",cv:"12,6",corte:"≈830/1000 (Clínica Médica, varia por hospital)"},
 "USP-SP":{vagas:"834",cand:"11.082",cv:"13,3",corte:"83 (Clínica Médica, 1ª fase)"},
 "SUS-SP":{vagas:"1.423",cand:"26.441",cv:"18,6",corte:"61,00 (Clínica Médica)"},
 "SCMSP":{vagas:"212",cand:"8.933",cv:"42,1",corte:"78,70 (Clínica Médica)"},
 "UNICAMP":{vagas:"354",cand:"5.259",cv:"14,9",corte:"7,32 de 10 (Clínica Médica)"},
 "UERJ":{vagas:"221",cand:"4.652",cv:"21,0",corte:"—"},
 "PSU-MG":{vagas:"1.249",cand:"44.590",cv:"35,7",corte:"varia por hospital"},
 "SES-DF":{vagas:"574",cand:"6.570",cv:"11,4",corte:"≈100 (Clínica Médica, escala própria)"},
 "SUS-BA":{vagas:"450",cand:"4.000+",cv:"≈9",corte:"—"},
 "AMRIGS":{vagas:"1.920",cand:"44.000+",cv:"≈23",corte:"varia por hospital (ex.: 59 na FSNH, Clínica Médica)"},
 "UNIFESP":{vagas:"596",cand:"7.553",cv:"12,7",corte:"—"},
 "UFRJ":{vagas:"via ENARE",cand:"—",cv:"—",corte:"ver ENARE"}};
const ESP_MAP={
"Medicina Intensiva":{base:["Clínica Médica"],kw:/sepse|choque|ventila|SDRA|desconforto respiratório agudo|UTI|intensiv|parada|PCR|morte encefálica|ácido-bás|acidose|distúrbio hidroeletrol|hiperpotass|hipercalem|hiponatrem|coma|delirium|droga vasoativa/i},
"Medicina Física e Reabilitação (Fisiatria)":{base:["Clínica Médica"],kw:/reabilit|AVC|acidente vascular|lesão medular|raquimedular|paralisia|amputa|lombalgia|espastic|dor crônica|osteoartr|artrose|fibromialgia/i},
"Acupuntura":{base:["Clínica Médica"],kw:/dor|lombalgia|cefaleia|enxaqueca|fibromialgia|osteoartr|artrose|náusea/i},
"Cirurgia Cardiovascular":{base:["Cirurgia","Clínica Médica"],kw:/aort|valv|coronar|infarto|IAM|endocardite|cardíac|cardiopatia|aneurisma|dissecção|tamponamento/i},
"Genética Médica":{base:["Pediatria"],kw:/genétic|cromoss|síndrome de Down|trissomia|Turner|Klinefelter|triagem neonatal|teste do pezinho|fibrose cística|erro inato|fenilceton|malforma/i},
"Homeopatia":{base:["Clínica Médica"],kw:null},
"Medicina do Trabalho":{base:["Medicina Preventiva"],kw:/trabalh|ocupacional|LER|DORT|acidente de trabalho|pneumoconiose|silicose|exposição/i},
"Medicina Esportiva":{base:["Clínica Médica"],kw:/esport|exercício|atividade física|ombro|joelho|lesão muscular|entorse|morte súbita|rabdomi/i},
"Medicina Legal e Perícia Médica":{base:["Medicina Preventiva"],kw:/óbito|ética|Código de Ética|legal|perícia|IML|violência|sigilo|notificação|maus-tratos|abuso/i},
"Medicina Nuclear":{base:["Clínica Médica"],kw:/tireoide|tireoid|hipertireoid|cintilografia|nuclear|PET|iodo|nódulo de tireoide/i},
"Medicina Preventiva e Social":{base:["Medicina Preventiva"],kw:null},
"Patologia":{base:["Clínica Médica","Cirurgia"],kw:/neoplasia|câncer|carcinoma|linfoma|biópsia|tumor|adenocarcinoma|melanoma|sarcoma|histopatol/i},
"Patologia Clínica / Medicina Laboratorial":{base:["Clínica Médica"],kw:/laborat|hemograma|anemia|coagul|sorolog|gasometria|ácido-bás|líquor|LCR|urina|marcador/i},
"Radioterapia":{base:["Clínica Médica"],kw:/câncer|carcinoma|neoplasia|tumor|linfoma|metástase|oncol|radioterapia/i},
"Clínica Médica":{base:["Clínica Médica"],kw:null},
"Cirurgia Geral":{base:["Cirurgia"],kw:null},
"Pediatria":{base:["Pediatria"],kw:null},
"Ginecologia e Obstetrícia":{base:["Ginecologia e Obstetrícia"],kw:null},
"Medicina de Família e Comunidade":{base:["Medicina Preventiva","Clínica Médica"],kw:/APS|atenção primária|atenção domiciliar|acolhimento|longitudinal|integralidade|genograma|ecomapa|centrado na pessoa|abordagem familiar|prevenção|rastream|rastreio|vacina|imuniza|tabagismo|saúde mental na APS|depressão na APS|DPOC na atenção|pré-natal|puericultura|eMulti|prática colaborativa|consultório na rua|cuidados paliativos|hipertensão (crônica|controlada|no idoso|na adolescente|\(HEARTS\))|diabetes tipo 2|HEARTS|risco cardiovascular|educação em saúde|promoção da saúde/i},
"Ortopedia e Traumatologia":{base:["Cirurgia"],kw:/fratur|luxa|ortop|osteo(?!ide)|artrit|artros|lombalg|hérnia de disco|manguito|coluna|joelho|pelve|fratura pélvica|Morel|geno valgo|dor de crescimento|compartimental(?! abdominal)|LER\/DORT|gota|espondil|controle de danos ortopédico|trauma vascular de extremidade/i},
"Anestesiologia":{base:["Cirurgia","Clínica Médica"],kw:/anest|via aérea|ventila|choque|sepse|reanima|hipercalem|ácido-básic|eletrolít|transfus|pré-operat|perioperat|operatório|SDRA|vasoativ|parada|insuficiência respiratória|anafilax|hipertermia|bloqueio|metformina no perioperatório|risco cardiovascular pré|cirurgia segura|antibioticoprofilaxia/i},
"Dermatologia":{base:["Clínica Médica"],kw:/derm|pele|(?<!ero)cutâne|hansen|hansê|esporotric|melanoma|basocel|ceratose|urticár|angioedema|impetigo|escabiose|molusco|zóster|herpes|eritema|psorí|acne|hidradenite|DRESS|Stevens|pênfig|vitiligo|condiloma|sífilis|cancroide|úlceras genitais|lesões anais|pelagra|acantose|escaldada|varicela|sarampo|escarlatina|Kawasaki|fotossens|queimadura(?! química)|lúpus|esclerodérm|Fournier|leishmaniose(?! visceral)|Marjolin|fasciite|Henoch|vasculite por IgA|exantema|roséola/i},
"Oftalmologia":{base:["Clínica Médica"],kw:/oftal|olho|ocular|conjuntiv|visual|órbita|lacrimal|uveí|retin|glaucom|Horner|arterite de células gigantes|Graves|complicações do diabetes|retinopat|toxoplasm|queimadura química/i},
"Psiquiatria":{base:["Clínica Médica","Medicina Preventiva"],kw:/psiq|depress|ansied|bipolar|suicíd|delirium|demência|TDAH|autis|psicose|antipsic|antidepress|dependência|álcool|alcoól|cocaína|burnout|anorexia|luto|saúde mental|oposição|disfórico|psicopatolog|extrapiram|distonia|Wernicke|psicossocial|residências terapêuticas|benzodiaz|aprendizagem|comportamento alimentar|psicofármac|violência|maus-tratos|declínio cognitivo/i},
"Neurologia":{base:["Clínica Médica"],kw:/neuro|\bAVC\b|cefale|epileps|convuls|crise convulsiva|mal epiléptico|demência|Parkinson|Lewy|meningit|líquor|trigêm|Lambert|Horner|hematoma|cranioencef|craniano|coma|vertigem|VPPB|hipertensão intracraniana|West|rolândica|ausência|neurocutâne|Wernicke|hérnia de disco|delirium|declínio cognitivo|negligência|Guillain|miastenia|edema cerebral|reflexos primitivos|desenvolvimento/i},
"Radiologia":{base:["Clínica Médica","Cirurgia"],kw:/ultrassom|ressonância|tomograf|radiograf|imagem|BI-RADS|mamograf|densitometr|POCUS|calcificaç|nódulo|estadiamento|colangiografia|pneumoperitônio|derrame pleural/i},
"Otorrinolaringologia":{base:["Clínica Médica","Pediatria"],kw:/otite|rinossinus|mastoid|orofaringe|crupe|laringo|apneia obstrutiva|VPPB|vertigem|faring|amigdal|epistax|surdez|câncer de orofaringe|corpo estranho/i},
"Infectologia":{base:["Clínica Médica"],kw:/infec|\bHIV\b|tuberc|sífilis|dengue|malária|leishman|leptosp|febre amarela|maculosa|Oropouche|hepatite|meningit|sepse|pneumon|influenza|sarampo|coqueluche|toxoplasm|HTLV|\bPEP\b|PrEP|vacin|raiva|esporotric|hansen|Clostridio|antibio|endocard|\bITU\b|cistite|osteomiel|artrite séptica|artrite gonoc|gonoc|candid|vaginose|cervicite|inflamatória pélvica|escarlatina|impetigo|mononucle|varicela|zóster|herpes|Helicobacter|geo-helm|teníase|Mycoplasma|escabiose|abscesso|febre sem sinais|febre no recém|surto|notificação|condiloma|cancroide|úlceras genitais|reconstituição imune|Listeria|DRESS|sarcoid/i},
"Medicina de Emergência":{base:["Clínica Médica","Cirurgia"],kw:/choque|sepse|trauma|parada|reanima|\bIAM\b|\bAVC\b|intoxica|anafilax|crise|cetoacid|hipercalem|pneumotórax|tamponamento|hemorragia|queimad|afogamento|escorpion|taquiarritm|taquicardia|edema agudo|insuficiência respiratória|estado de mal|dissecção|embolia|abdome agudo|via aérea|transfusão maciça|organofosf|benzodiaz|cocaína|nitroprussiato|síndrome coronariana|pericardite|isquemia|eclâmpsia|cólica renal|rabdomi|hiponatrem|hipoglicem|delirium tremens|atendimento pré-hospitalar/i},
"Neurocirurgia":{base:["Cirurgia","Clínica Médica"],kw:/hematoma|cranioencef|craniano|hipertensão intracraniana|hérnia de disco|coluna|AVC com oclusão|epidural|subdural|postura em coma|edema cerebral|neurocutâne|ressonância de coluna/i},
"Cardiologia":{base:["Clínica Médica"],kw:/cardi(?!otoco)|\bIAM\b|coronar|insuficiência cardíaca|fibrilação|arritm|taquiarrit|taquicard|valv|mitral|aórtica|pericard|miocard|endocard|hipertensão(?! (portal|intracraniana|arterial pulmonar))|hipertensiv[ao] (?!pneumo)|dislipid|risco cardiovascular|\bECG\b|febre reumática|Marfan|dissecção|tamponamento|MINOCA|ressincroniza|ergométrico|prevenção cardiovascular|Kawasaki|canal-dependente|edema agudo|estenose aórtica|insuficiência mitral|síncope/i},
"Gastroenterologia":{base:["Clínica Médica"],kw:/gastr|hepát|hepat|cirrose|esôfag|pancrea|colang|biliar|intestin|cólon|Crohn|retocolite|celíaca|diarreia|Helicobacter|Barrett|varic|hemorragia digest|Wilson|Mallory|supercrescimento|constipação|hemorroid|fígado|portal|ascite|hepatorrenal|lactose|disenteria|Clostridio|colestát|icterícia obstrutiva|Klatskin|Lynch|Sengstaken|Forrest|Los Angeles|hiato|fecaloma/i},
"Pneumologia":{base:["Clínica Médica"],kw:/pneum|pulmon|DPOC|asma|bronq|derrame pleural|tubercul|apneia|sarcoid|fibrose|SDRA|ventila|nódulo pulmonar|silicose|empiema|tórax|torác|Pancoast|carcinoide|hipersensibilidade|tabagismo|abscesso pulmonar|insuficiência respiratória/i},
"Nefrologia":{base:["Clínica Médica"],kw:/renal|nefr|rim |glomerul|hipercalem|hiponatrem|ácido-bás|eletrolít|diálise|dialítico|\bITU\b|litíase renal|cálculo coraliforme|hematúria|Fanconi|hemolítico-urêmica|SIADH|hipocalcem|hipercalcem|magnes|rabdomi|alcalose|aldosterona|insípido|osteodistrofia|biópsia renal|\bDRC\b|iSGLT2/i},
"Endocrinologia":{base:["Clínica Médica"],kw:/diabet|tireo|insulin|adrenal|Cushing|hiperaldost|feocromo|hipófis|prolact|puberdade|baixa estatura|atraso constitucional|obesidade|osteopor|densitom|vitamina D|calcem|Graves|Plummer|insípido|hiperplasia adrenal|GLP-1|iSGLT2|\bSOP\b|ovários policísticos|adrenarca|cetoacid|climatério|menopausa|hipoglicem|acantose|desreguladores/i},
"Reumatologia":{base:["Clínica Médica"],kw:/artrit|lúpus|no LES|reumat|espondil|gota|polimialgia|arterite|vasculit|Kawasaki|esclerodérm|esclerose sistêmica|Sjögren|\bSAF\b|antifosfol|crioglob|osteoartrite|sarcoid|nefrite lúpica|febre reumática|dor de crescimento/i},
"Hematologia":{base:["Clínica Médica"],kw:/anemia|talassem|falciforme|\bPTI\b|trombocit|transfus|coagul|trombofilia|trombose|linfo|leucemia|mieloma|gamopatia|G6PD|B12|hemolític|varfarina|sequestro|púrpura|torácica aguda|reações transfusionais|tromboprofilaxia|aloimuniza/i},
"Oncologia Clínica":{base:["Clínica Médica"],kw:/câncer|carcinoma|tumor|neoplas|melanoma|linfoma|metást|onco|Lynch|Pancoast|Klatskin|carcinoide|hipercalcemia maligna|mola|massa retroperitoneal|gamopatia|nódulo|enterocolite neutropênica|cuidados paliativos|más notícias/i},
"Cirurgia Plástica":{base:["Cirurgia"],kw:/queimad|cicatriz|melanoma|basocelular|seroma|Morel|hérnia incisional|parede abdominal|pele|hidradenite|Fournier/i},
"Urologia":{base:["Cirurgia"],kw:/urolog|próstat|litíase renal|cálculo|cólica renal|escroto|testicular|torção|fimose|parafimose|incontinência|bexig|\bITU\b|hematúria|Fournier|retenção urinária|refluxo vesicoureteral|cálculo|\bcistite|massa retroperitoneal/i},
"Cirurgia Vascular":{base:["Cirurgia"],kw:/vascular|aorta|isquemia|claudicação|arterial|trombose|varizes|dissecção|aneurisma|carótida|Marfan|acesso venoso|fratura com lesão vascular|Morel/i},
"Coloproctologia":{base:["Cirurgia"],kw:/colorretal|cólon|\breto\b|\banal|hemorroid|pilonidal|diverticul|Crohn|retocolite|fecaloma|volvo|Lynch|fissura anal|anorret|corpo estranho retal|pseudo-obstrução|sangramento retal|hábito intestinal|condiloma anogenital/i},
"Neonatologia":{base:["Pediatria"],kw:/neonat|recém-nascido|prematuridade|do prematuro|nutrição do prematuro|icterícia (neonatal|fisiológica|do aleitamento)|reanimação neonatal|taquipneia transitória|apneia da prematuridade|sepse neonatal|aleitamento|coto umbilical|eritema tóxico|perímetro cefálico|asfixia|desconforto respiratório neonatal|sífilis congênita|toxoplasmose congênita|HIV na exposição|canal-dependente|hérnia diafragmática|onfalocele|Hirschsprung|febre no recém|reflexos primitivos|triagem|pega correta/i},
"Medicina Intensiva Pediátrica":{base:["Pediatria"],kw:/choque|sepse|ventila|reanima|cetoacid|crise de asma|asma grave|estado de mal|trauma pediátrico|edema cerebral|insuficiência respiratória|afogamento|intoxica|desidratação|bronquiolite|crupe|hipertensão intracraniana|síndrome inflamatória multissistêmica/i},
"Mastologia":{base:["Ginecologia e Obstetrícia","Cirurgia"],kw:/mama|BI-RADS|mamograf|fibroadenoma|ductal|HER-2|mamilar|lactação|aleitamento|climatério após câncer/i}
};


const espOf=()=>S&&S.user&&S.user.esp&&ESP_MAP[S.user.esp]?S.user.esp:null;
const espKw=(e,q)=>{if(q.esp)return q.esp===e;const m=ESP_MAP[e];return !!(m&&m.kw&&m.kw.test(q.tema));};
function inEspFocus(e,q,mode){const m=ESP_MAP[e];if(!m||!mode)return true;if(q.esp)return q.esp===e;if(mode==="temas")return m.kw?m.kw.test(q.tema):(!q.ined&&m.base.includes(q.area));return (!q.ined&&m.base.includes(q.area))||(!!m.kw&&m.kw.test(q.tema));}
const focoMode=()=>{const e=espOf();if(!e)return "";return qf.foco==="auto"?"foco":qf.foco;};
function espPool(e,mode){return Q.filter(q=>inEspFocus(e,q,mode||"foco"));}
function stats(filterArea){
  let tot=0,ok=0;const by={};AREAS.forEach(a=>by[a]={t:0,o:0});const byTema={};
  Object.entries(S.ans).forEach(([id,r])=>{const q=qById(id);if(!q)return;if(filterArea&&q.area!==filterArea)return;
    tot++;if(r.ok)ok++;by[q.area].t++;if(r.ok)by[q.area].o++;
    byTema[q.tema]=byTema[q.tema]||{t:0,o:0,area:q.area};byTema[q.tema].t++;if(r.ok)byTema[q.tema].o++;});
  return {tot,ok,err:tot-ok,pct:tot?Math.round(ok/tot*100):0,by,byTema};
}
/* data da prova: a do perfil; se não tiver, a próxima prova das bancas do aluno no calendário */
function provaInfo(u){u=u||S.user||{};const h=new Date().toISOString().slice(0,10);if(u.data&&u.data>=h)return {d:u.data,src:"perfil"};
  let best=null;(u.bancas||[]).forEach(b=>{const c=(typeof CALEND!=="undefined")&&(CALEND[b]||CALEND[bancaQ(b)]);if(c&&c[3]&&c[3]>=h&&(!best||c[3]<best.d))best={d:c[3],src:"calendario",b};});
  return best||(u.data?{d:u.data,src:"perfil"}:{d:"",src:""});}
function provaData(u){return provaInfo(u).d;}
function daysTo(d){if(!d)return null;const t=new Date(d+"T00:00:00");const n=new Date();n.setHours(0,0,0,0);return Math.round((t-n)/864e5);}
function fmtDate(d){if(!d)return"";const [y,m,dd]=d.split("-");return dd+"/"+m+"/"+y;}
function rankPos(){const s=stats();const base=1240;const p=Math.max(1,Math.round(base*(1-(s.pct/100)*0.92)-s.tot*3));return s.tot?p:null;}

/* ================= CHARTS ================= */
function barChart(items,opt){ // items [{label,value,max?,color}]
  opt=opt||{};const W=640,H=opt.h||220,pl=48,pb=40,pt=18,pr=10;const n=items.length||1;
  const max=opt.max||Math.max(1,...items.map(i=>i.value));const bw=Math.min(46,(W-pl-pr)/n*0.6);
  let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(opt.label||"Gráfico de barras")+'">';
  for(let k=0;k<=4;k++){const y=pt+(H-pt-pb)*(1-k/4);const v=Math.round(max*k/4);s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="#E3EEEC"/><text x="'+(pl-6)+'" y="'+(y+4)+'" text-anchor="end">'+v+(opt.unit||"")+'</text>';}
  items.forEach((it,i)=>{const cx=pl+(W-pl-pr)*(i+0.5)/n;const h=(H-pt-pb)*(it.value/max);const y=H-pb-h;
    s+='<rect x="'+(cx-bw/2)+'" y="'+y+'" width="'+bw+'" height="'+Math.max(h,1)+'" rx="5" fill="'+(it.color||"#0FA3A3")+'"><title>'+esc(it.label)+': '+it.value+(opt.unit||"")+'</title></rect>';
    s+='<text x="'+cx+'" y="'+(y-5)+'" text-anchor="middle" style="fill:#06343F;font-weight:600">'+it.value+(opt.unit||"")+'</text>';
    s+='<text x="'+cx+'" y="'+(H-pb+16)+'" text-anchor="middle">'+esc(it.short||it.label)+'</text>';});
  return s+'</svg>';
}
function lineChart(pts,opt){ // pts [{label,value}]
  opt=opt||{};const W=640,H=opt.h||220,pl=48,pb=36,pt=18,pr=16;const max=opt.max||100;
  let s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="'+esc(opt.label||"Gráfico de linha")+'">';
  for(let k=0;k<=4;k++){const y=pt+(H-pt-pb)*(1-k/4);s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="#E3EEEC"/><text x="'+(pl-6)+'" y="'+(y+4)+'" text-anchor="end">'+Math.round(max*k/4)+(opt.unit||"")+'</text>';}
  if(opt.goal!=null){const y=pt+(H-pt-pb)*(1-opt.goal/max);s+='<line x1="'+pl+'" x2="'+(W-pr)+'" y1="'+y+'" y2="'+y+'" stroke="#C08A1E" stroke-dasharray="5 4"/><text x="'+(pl+6)+'" y="'+(y-6)+'" text-anchor="start" style="fill:#8A5A00;font-weight:600">'+esc(opt.goalLabel||"meta")+'</text>';}
  const n=pts.length;if(!n)return s+'</svg>';
  const xy=pts.map((p,i)=>[pl+(W-pl-pr)*(n===1?0.5:i/(n-1)),pt+(H-pt-pb)*(1-p.value/max)]);
  s+='<path d="M'+xy.map(p=>p[0].toFixed(1)+' '+p[1].toFixed(1)).join(' L')+'" fill="none" stroke="#0FA3A3" stroke-width="3" stroke-linejoin="round"/>';
  xy.forEach((p,i)=>{s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="5" fill="#fff" stroke="#06343F" stroke-width="2.5"><title>'+esc(pts[i].label)+': '+pts[i].value+(opt.unit||"")+'</title></circle><text x="'+p[0]+'" y="'+(H-pb+16)+'" text-anchor="middle">'+esc(pts[i].label)+'</text>';});
  return s+'</svg>';
}
function donut(pct,color,size){size=size||120;const r=size/2-10,c=2*Math.PI*r;return '<svg width="'+size+'" height="'+size+'" viewBox="0 0 '+size+' '+size+'" role="img" aria-label="'+pct+'%"><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="#E5EFEE" stroke-width="12"/><circle cx="'+size/2+'" cy="'+size/2+'" r="'+r+'" fill="none" stroke="'+(color||"#0FA3A3")+'" stroke-width="12" stroke-linecap="round" stroke-dasharray="'+(c*pct/100)+' '+c+'" transform="rotate(-90 '+size/2+' '+size/2+')"/><text x="50%" y="54%" text-anchor="middle" style="font-family:Sora;font-weight:800;font-size:'+(size/5)+'px;fill:#06343F">'+pct+'%</text></svg>';}

/* ================= LAYOUT ================= */
const NAV=[
 ["Estudo",[["inicio","Início","home"],["especialidade","Minha Especialidade","target"],["trilha","Trilha da Especialidade","layers"],["dossies","Dossiês da Banca","book"],["questoes","Banco de Questões","quiz"],["simulados","Simulados","timer"]]],
 ["Planejamento",[["cronograma","Seu plano","plan"],["calendario","Calendário de Provas","cal"],["desempenho","Desempenho","chart"]]],
 ["Revisão",[["erros","Caderno de Erros","x"],["salvos","Salvos e Grifos","star"],["vespera","Modo Véspera","zap"]]],
 ["Comunidade",[["ranking","Ranking","trophy"],["avisos","Avisos","bell"],["perfil","Meu Perfil","user"],["home","Página inicial","home"]]]
];
function route(){return (location.hash||"#inicio").slice(1).split("/");}
function shell(content){
  const r=route()[0];const unread=AVISOS.filter(a=>!S.read.includes(a.id)).length;const errN=(()=>{try{return cxDue().length;}catch(e){return 0;}})();
  let nav='';NAV.forEach(([sec,items])=>{nav+='<div class="nav-sec">'+sec+'</div><nav class="nav">';items.forEach(([id,lab,icn])=>{
    let pill='';if(id==="avisos"&&unread)pill='<span class="pill">'+unread+'</span>';if(id==="erros"&&errN)pill='<span class="pill">'+errN+'</span>';
    nav+='<a href="#'+id+'" class="'+((r===id||(r==="dossie"&&id==="dossies")||(r==="sim"&&id==="simulados")||(r==="res"&&id==="simulados"))?"on":"")+'">'+ic(icn)+lab+pill+'</a>';});nav+='</nav>';});
  return '<div class="topbar">'+LOGO_FULL(34,true)+'<div class="row" style="gap:8px;align-items:center"><button class="tb-clk" data-act="goto-inicio" aria-label="Tempo de estudo hoje"><span class="st-dot"></span><span class="st-clk">'+hms(stToday())+'</span></button>'+dkIcon("tb")+'<button data-act="menu" aria-label="Abrir menu">'+ic("menu")+'</button></div></div>'+
   '<div class="app"><aside class="side'+(document.body.classList.contains("menu-open")?" open":"")+'" id="side"><div class="brand">'+LOGO_FULL(40,true)+dkIcon("sd")+'</div>'+stWidget()+nav+'<div style="padding:14px 12px 22px"><button data-act="sug-open" style="width:100%;display:flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;border:1px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font:inherit;font-weight:600;cursor:pointer">💡 Dar sugestão</button></div></aside><main class="main" id="main">'+content+'</main></div>';
}

/* ================= ONBOARDING ================= */
function vOnboard(){
  const st=ob.step;const bars='<div class="steps">'+[0,1,2,3].map(i=>'<i class="'+(i<=st?"on":"")+'"></i>').join("")+'</div>';
  let body='';
  if(st===0){body='<h1>Vamos montar seu plano</h1><p class="sub">4 perguntas rápidas e a MedRise se organiza pra sua prova.</p>'+
    '<label class="f" style="margin-top:18px">Como você quer ser chamado(a)?<input type="text" id="ob-nome" value="'+esc(ob.nome)+'" placeholder="Seu nome"></label>'+
    '<div style="margin-top:18px"><div class="f" style="font-size:13px;font-weight:600;color:var(--ink2);margin-bottom:8px">Em que fase você está?</div><div class="chips">'+
    ["Internato","Recém-formado(a)","Já sou residente"].map(x=>'<button class="chip '+(ob.fase===x?"on":"")+'" data-act="ob-fase" data-v="'+x+'">'+x+'</button>').join("")+'</div></div>';}
  if(st===1){const qn=(ob.q||"").toLowerCase();const list=ESP_ALL.filter(x=>!qn||x==="Outra"||x.toLowerCase().includes(qn));const pq=ob.esp&&!ob.outra?PREQ(ob.esp):null;
    body='<h1>Qual residência você quer?</h1><p class="sub">Escolha a especialidade dos seus sonhos. Isso define quais provas, temas e instituições aparecem pra você.</p>'+
    '<label class="f" style="margin:16px 0 10px"><input type="text" id="ob-espq" placeholder="Buscar especialidade (ex.: Cardiologia, Dermato...)" value="'+esc(ob.q||"")+'"></label>'+
    '<div class="chips" id="ob-esplist">'+list.map(x=>'<button class="chip '+((x==="Outra"?ob.outra:(ob.esp===x&&!ob.outra))?"on":"")+'" data-act="ob-esp" data-v="'+esc(x)+'">'+esc(x)+'</button>').join("")+'</div>'+(ob.outra?'<label class="f" style="margin-top:14px">Qual especialidade?<input type="text" id="ob-espx" placeholder="Escreva aqui" value="'+esc(ob.espx||"")+'"></label>':'')+
    (pq?'<div class="note" style="margin-top:16px"><b>'+esc(ob.esp)+'</b> exige residência em '+esc(PREQ_TXT(pq))+' antes. Em qual momento você está?</div><div class="chips" style="margin-top:10px"><button class="chip '+(ob.tipo==="R1"?"on":"")+'" data-act="ob-tipo" data-v="R1">Vou prestar agora o acesso direto de '+esc(PREQ_TXT(pq))+'</button><button class="chip '+(ob.tipo==="R+"?"on":"")+'" data-act="ob-tipo" data-v="R+">Já fiz '+esc(PREQ_TXT(pq))+' e vou prestar '+esc(ob.esp)+'</button></div>':'');}
  if(st===2){body='<h1>Quais provas você vai fazer?</h1><p class="sub">Escolha quantas quiser. Dá pra mudar depois.</p><div class="chips" style="margin-top:18px">'+
    BANCAS.map(b=>'<button class="chip '+(ob.bancas.includes(b)?"on":"")+'" data-act="ob-banca" data-v="'+b+'">'+b+'</button>').join("")+'</div>';}
  if(st===3){body='<h1>Data e ritmo</h1><p class="sub">A gente usa isso pra montar seu cronograma automático.</p>'+
    '<div class="grid g2" style="margin-top:18px"><label class="f">Data da sua primeira prova<input type="date" id="ob-data" value="'+ob.data+'"></label>'+
    '<label class="f">Horas de estudo por semana<input type="number" id="ob-horas" min="2" max="80" value="'+ob.horas+'"></label></div>'+
    '<div style="margin-top:14px"><div class="f" style="font-size:13px;font-weight:600;color:var(--ink2)">Em quais dias da semana você vai estudar?</div>'+diasChips(Array.isArray(ob.dias)?ob.dias:[1,2,3,4,5,6],"ob-dia")+'<p class="sub" style="font-size:12px;margin:6px 0 0">O plano divide suas horas só nesses dias. Nos outros, é descanso.</p></div>'+
    (sb&&!sbUser?'<div style="margin-top:18px;padding-top:16px;border-top:1px solid var(--line)"><b>Crie seu acesso</b><p class="sub" style="margin:2px 0 10px;font-size:14px">Pra salvar seu progresso e usar o tutor de IA.</p><div class="grid g2"><label class="f">E-mail<input type="email" id="ob-email" autocomplete="email" value="'+esc(ob.email||(()=>{try{return localStorage.getItem("medrise_buy_email")||"";}catch(e){return "";}})())+'" placeholder="voce@email.com"></label><label class="f">Senha (mín. 6 caracteres)<input type="password" id="ob-pass" autocomplete="new-password" placeholder="Crie uma senha"></label></div>'+(ob.err?'<p style="color:var(--bad);font-size:14px;margin:8px 0 0">'+esc(ob.err)+'</p>':'')+'<p class="sub" style="font-size:13px;margin:8px 0 0">Já tem conta? <a href="#entrar">Entrar</a></p><p class="sub" style="font-size:12px;margin:6px 0 0">Ao criar a conta você concorda com os <a href="#termos">Termos de Uso</a> e a <a href="#privacidade">Política de Privacidade</a>.</p></div>':'');}
  const can=(st===0&&ob.nome.trim())||(st===1&&ob.esp&&(ob.tipo==="R1"||ob.tipo==="R+"))||(st===2&&ob.bancas.length)||st===3;
  return '<div class="ob"><div style="margin-bottom:26px">'+LOGO_FULL(46)+'</div><div class="card" style="padding:28px">'+bars+body+
   '<div style="display:flex;justify-content:space-between;margin-top:26px">'+(st?'<button class="btn ghost" data-act="ob-back">Voltar</button>':'<span></span>')+
   '<button class="btn" data-act="ob-next" '+(can?"":"disabled")+'>'+(st===3?"Começar a estudar":"Continuar")+'</button></div></div></div>';
}

/* ================= VIEWS ================= */
function vInicio(){
  const u=S.user;const s=stats();const d=daysTo(provaData(u));if(sbUser&&!rk.data&&!rk.loading)loadRanking();const rp=(sbUser&&rk.data)?((rk.data.find(x=>x.eu)||{}).pos||null):null;
  const kp=[["quiz","Questões resolvidas",s.tot],["check","Acertos",s.ok],["chart","Aproveitamento",s.pct+"%"],["x","Questões erradas",s.err],["timer","Simulados feitos",S.sims.length],["trophy","Posição no ranking",rp?rp+"º":"—"]];
  const areaItems=AREAS.map(a=>({label:a,short:a.split(" ")[0].replace("Ginecologia","GO").replace("Medicina","Preventiva"),value:s.by[a].t?Math.round(s.by[a].o/s.by[a].t*100):0,color:AREA_COLOR[a]}));
  const fracos=Object.entries(s.byTema).filter(([,v])=>v.t&&v.o/v.t<0.6).slice(0,4);
  const simPts=S.sims.slice(-8).map((x,i)=>({label:"S"+(S.sims.length-Math.min(8,S.sims.length)+i+1),value:Math.round(x.ok/x.total*100)}));
  const unread=AVISOS.filter(a=>!S.read.includes(a.id));
  return simBanner()+bankBanner()+'<div class="head"><div><h1>Olá, '+esc(u.nome)+'</h1><p class="sub">'+(u.tipo!=="R+"&&PREQ(u.esp)?"Rumo a "+esc(u.esp)+" · agora: acesso direto de "+esc(PREQ_TXT(PREQ(u.esp))):"Rumo a "+esc(u.esp))+' · '+u.bancas.map(esc).join(", ")+'</p></div><button class="btn" data-act="plan-go">'+(treinoFeito()?'Fazer mais questões':'Começar o treino do dia')+'</button></div>'+
  '<div class="grid g3" style="margin-bottom:16px"><div class="card hero" style="grid-column:span 2"><div class="row" style="justify-content:space-between;align-items:center"><div><div class="sub" style="font-weight:600;letter-spacing:.1em;text-transform:uppercase;font-size:12px">Sua prova</div><div style="font-size:18px;font-weight:600;margin-top:4px">'+(u.data?fmtDate(u.data):"Defina a data no perfil")+'</div><p class="sub" style="margin:6px 0 0">Meta da semana: '+Math.round(u.horas*60/5)+' questões · '+u.horas+'h de estudo</p></div><div style="text-align:right">'+(d!=null?'<div class="count">'+Math.max(d,0)+'</div><div class="sub">dias restantes</div>':"")+'</div></div></div>'+
  '<div class="card" style="display:flex;align-items:center;gap:16px">'+donut(s.pct)+'<div><h3>Aproveitamento</h3><p class="sub" style="margin:4px 0 0">'+(s.tot?"Nas "+s.tot+" questões que você fez.":"Resolva questões pra ver seu índice.")+'</p></div></div></div>'+
  planCard()+espCard()+stCard()+'<div class="grid g6" style="margin-bottom:16px">'+kp.map(k=>'<div class="card pad-s kpi"><div class="ic">'+ic(k[0])+'</div><div class="v">'+k[2]+'</div><div class="l">'+k[1]+'</div></div>').join("")+'</div>'+
  '<div class="grid g2" style="margin-bottom:16px"><div class="card chart"><h2>Acerto por grande área</h2><p class="sub" style="margin:4px 0 10px">Onde você está forte e onde precisa reforçar.</p>'+(s.tot?barChart(areaItems,{max:100,unit:"%",label:"Acerto por área"}):'<div class="empty">Resolva questões pra liberar este gráfico.</div>')+'</div>'+
  '<div class="card chart"><h2>Evolução nos simulados</h2><p class="sub" style="margin:4px 0 10px">Nota de cada simulado, em %. A linha tracejada é uma referência de 70%.</p>'+(simPts.length?lineChart(simPts,{goal:70,goalLabel:"referência 70%",unit:"%",label:"Evolução"}):'<div class="empty">Faça seu primeiro simulado pra ver sua evolução. <br><a href="#simulados">Ir para simulados</a></div>')+'</div></div>'+
  '<div class="grid g3"><div class="card"><h2>Temas pra reforçar</h2>'+(fracos.length?'<ul style="padding-left:18px;margin:10px 0 0">'+fracos.map(([t,v])=>'<li style="margin-bottom:6px"><b>'+esc(t)+'</b> <span class="sub">('+Math.round(v.o/v.t*100)+'% de acerto)</span></li>').join("")+'</ul><a class="btn sm ghost" style="margin-top:10px" href="#erros">Refazer erros</a>':'<p class="sub">Nenhum tema fraco ainda. Continue resolvendo questões.</p>')+'</div>'+
  '<div class="card"><h2>Central MedRise</h2><div style="display:flex;flex-direction:column;gap:10px;margin-top:12px">'+
   [["dossies","Dossiês da Banca","book","O que cada banca mais cobra"],["simulados","Simulados","timer","Prova completa com cronômetro"],["cronograma","Meu Cronograma","plan","Plano semanal automático"]].map(t=>'<a class="tile" href="#'+t[0]+'"><span class="ic">'+ic(t[2])+'</span><span><b>'+t[1]+'</b><br><span class="sub">'+t[3]+'</span></span></a>').join("")+'</div></div>'+
  '<div class="card"><h2>Avisos</h2>'+(unread.length?unread.slice(0,2).map(a=>'<div style="margin-top:12px"><b>'+esc(a.t)+'</b><p class="sub" style="margin:2px 0 0">'+esc(a.d)+'</p></div>').join(""):'<p class="sub">Nenhum aviso novo.</p>')+'<a class="btn sm ghost" style="margin-top:12px" href="#avisos">Ver todos</a></div></div>';
}

function vEspecialidade(){
  const u=S.user;const pq=PREQ(u.esp);const isR1=u.tipo!=="R+"||!pq;const via=isR1&&pq;const pre=pq;
  const rows=u.bancas.concat(BANCAS.filter(b=>!u.bancas.includes(b)));
  const ncOf=b=>{const t=NCE[b]||{};if(via){const bn=PREQ_BASE(pq);const w=t[bn];return {v:w||["",""],ref:w?"acesso direto de "+bn:""};}let v=t[u.esp],ref="";if(!v||(!v[0]&&!v[1])){v=t["Clínica Médica"];ref=v?"ref. Clínica Médica":"";}return {v:v||["",""],ref};};
  return '<div class="head"><div><h1>Minha Especialidade</h1><p class="sub">'+esc(u.esp)+' · '+(via?"agora: acesso direto de "+esc(PREQ_TXT(pq)):isR1?"acesso direto":"com pré-requisito")+'</p></div><a class="btn ghost" href="#perfil">Trocar especialidade</a></div>'+
  '<div class="grid g3" style="margin-bottom:16px"><div class="card"><div class="l sub" style="font-weight:600;font-size:12px;letter-spacing:.06em;text-transform:uppercase">Tipo de acesso</div><h2 style="margin-top:6px">'+(isR1?"Acesso direto":"Com pré-requisito")+'</h2><p class="sub">'+(via?esc(u.esp)+" exige "+esc(PREQ_TXT(pq))+" antes. Agora você presta o acesso direto, que qualquer médico formado pode fazer; o site dá destaque aos temas de "+esc(u.esp)+".":isR1?"Qualquer médico formado pode prestar. A prova cobra as 5 grandes áreas.":"Exige ter concluído a residência pré-requisito.")+'</p></div>'+
  '<div class="card"><div class="sub" style="font-weight:600;font-size:12px;letter-spacing:.06em;text-transform:uppercase">'+(isR1?"O que a prova cobra":"Pré-requisito")+'</div><h2 style="margin-top:6px">'+(isR1?"Clínica, Cirurgia, Pediatria, GO e Preventiva":esc(pre))+'</h2><p class="sub">'+(isR1?"Em geral, com peso parecido entre as áreas. Cada banca tem sua cara: veja no dossiê.":"A prova cobra a fundo a área do pré-requisito.")+'</p></div>'+
  '<div class="card"><div class="sub" style="font-weight:600;font-size:12px;letter-spacing:.06em;text-transform:uppercase">Suas provas</div><h2 style="margin-top:6px">'+u.bancas.length+' instituição(ões)</h2><p class="sub">'+u.bancas.map(esc).join(", ")+'</p></div></div>'+
  '<div class="card" style="margin-bottom:16px"><div class="head" style="margin-bottom:10px"><div><h2>Melhores instituições para '+(via?esc(PREQ_BASE(pq))+' (caminho para '+esc(u.esp)+')':esc(u.esp))+'</h2><p class="sub">Vagas, concorrência e nota de corte dos últimos anos.</p></div></div>'+
  '<div class="note" style="margin-bottom:12px">Nota de corte de '+esc(via?PREQ_BASE(pq):u.esp)+' em 2026 e 2025 (ingresso no ano), nota do último aprovado em 1ª chamada, ampla concorrência. Cada banca usa uma escala diferente (indicada abaixo do nome). Nas provas unificadas com vários hospitais, mostramos a menor e a maior nota. Onde a banca não oferece a especialidade, mostramos Clínica Médica como referência. "—" = dado não divulgado.</div>'+
  '<div class="tbl-wrap"><table class="t"><thead><tr><th>Instituição</th><th>Vagas (total)</th><th>Candidatos/vaga</th><th>Nota de corte 2026</th><th>Nota de corte 2025</th><th>Prova</th><th></th></tr></thead><tbody>'+
  rows.map(b=>'<tr><td><b>'+esc(b)+'</b>'+(u.bancas.includes(b)?' <span class="tag">sua prova</span>':'')+(NCE_SC[b]?'<br><span class="sub" style="font-size:11px">'+esc(NCE_SC[b])+'</span>':'')+'</td><td>'+((CONC[b]||{}).vagas||"—")+'</td><td>'+((CONC[b]||{}).cv||"—")+((CONC[b]||{}).cand&&(CONC[b]||{}).cand!=="—"?'<br><span class="sub" style="font-size:12px">'+CONC[b].cand+' inscritos</span>':'')+'</td>'+(()=>{const n=ncOf(b);const r=n.ref?'<br><span class="sub" style="font-size:12px">'+n.ref+'</span>':'';return '<td><b>'+esc(n.v[1]||"—")+'</b>'+r+'</td><td>'+esc(n.v[0]||"—")+r+'</td>';})()+'<td>'+(b==="UFRJ"?"ENARE":b==="UNICAMP"?"Respostas curtas":b==="SUS-BA"?"Objetiva + discursiva":"Objetiva")+'</td><td><a href="#dossie/'+b.toLowerCase()+'">Ver dossiê</a></td></tr>').join("")+'</tbody></table></div></div>'+
  '<div class="card"><h2>Outras especialidades</h2><div class="grid g2" style="margin-top:12px"><div><h3>Acesso direto</h3><p class="sub">'+ESPEC_R1.filter(e=>e!=="Ainda não sei"&&e!=="Outra").map(esc).join(" · ")+'</p></div><div><h3>Com pré-requisito</h3><div class="tbl-wrap"><table class="t"><tbody>'+ESPEC_RMAIS.filter(e=>e[1]).map(e=>'<tr><td>'+esc(e[0])+'</td><td class="sub">pré-req.: '+esc(e[1])+'</td></tr>').join("")+'</tbody></table></div></div></div></div>';
}

function vDossies(){
  const mine=S.user.bancas;const list=DOSSIES.slice().sort((a,b)=>(mine.includes(b.inst)?1:0)-(mine.includes(a.inst)?1:0));
  return '<div class="head"><div><h1>Dossiês da Banca</h1><p class="sub">Tudo que cada instituição já cobrou: temas mais frequentes, resumo de alto rendimento e checklist da véspera.</p></div></div>'+
  '<div style="position:relative;margin-bottom:14px"><input type="search" id="doss-q" placeholder="🔍 Buscar banca (ex.: UERJ, USP, ENARE, IDOR…)" autocomplete="off" style="width:100%;padding:14px 16px;font-size:16px;border:1px solid var(--line);border-radius:12px;background:var(--card,#fff);color:inherit"></div><p class="sub" id="doss-none" style="display:none">Nenhuma banca encontrada com esse nome.</p>'+
  '<div class="grid g3" id="doss-grid">'+list.map(d=>'<a class="card tile" href="#dossie/'+d.id+'" data-q="'+esc((d.nome+" "+d.inst+" "+d.banca).normalize("NFD").replace(/[\u0300-\u036f]/g,"").toLowerCase())+'" style="flex-direction:column;gap:10px"><div class="row" style="justify-content:space-between;width:100%;align-items:center"><span class="ic">'+ic("book")+'</span>'+(d.status==="ok"?'<span class="tag ok">Disponível</span>':'<span class="tag warn">Em produção</span>')+'</div><div><h3>'+esc(d.nome)+'</h3><p class="sub" style="margin:4px 0 0">'+esc(d.inst)+(mine.includes(d.inst)?' · <b style="color:var(--teal-d)">sua prova</b>':'')+'</p></div><span class="sub" style="font-size:13px">Provas analisadas: '+d.anos+'</span></a>').join("")+'</div>';
}

function dossHTML(d){
  const qs=Q.filter(q=>q.banca===d.banca&&!q.dup);const n=qs.length;
  const byA={};AREAS.forEach(a=>byA[a]=qs.filter(q=>q.area===a));
  let h='<h2 id="d-raio">1. Raio-X da banca</h2><p>Análise de <b>'+n+' questões válidas</b> da prova '+esc(d.banca)+' '+d.anos+' (anuladas e excluídas ficaram de fora). A prova cobra as cinco grandes áreas, com peso maior em <b>'+AREAS.slice().sort((x,y)=>byA[y].length-byA[x].length)[0]+'</b>.</p><div class="chart card" id="d-chart"></div>';
  h+='<h2 id="d-top">2. Temas cobrados</h2>';
  AREAS.forEach(a=>{const t={};byA[a].forEach(q=>t[q.tema]=(t[q.tema]||0)+1);h+='<h3>'+a+' ('+byA[a].length+')</h3><p>'+Object.entries(t).sort((x,y)=>y[1]-x[1]).map(([k,v])=>esc(k)+(v>1?' <b>('+v+')</b>':'')).join(' · ')+'</p>';});
  h+='<h2 id="d-resumo">3. Resumo de alto rendimento</h2><p>O essencial de cada tema que caiu, direto ao ponto.</p>';
  AREAS.forEach(a=>{if(!byA[a].length)return;h+='<h3 style="margin-top:22px;color:'+AREA_COLOR[a]+'">'+a+'</h3>';
    byA[a].forEach(q=>{h+='<p><b>'+esc(q.tema)+'.</b> '+esc(q.com)+'</p><div class="resumo"><table><thead><tr>'+q.tab[0].map(x=>'<th>'+esc(x)+'</th>').join("")+'</tr></thead><tbody>'+q.tab.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';});});
  const rel=qs.filter((q,i)=>i%9===0).slice(0,8);
  h+='<h2 id="d-relampago">4. Questões relâmpago</h2>'+rel.map(q=>'<div class="box"><b>'+esc(q.tema)+':</b> '+esc(q.tut)+'</div>').join("");
  h+='<h2 id="d-nao">5. O que a banca não costuma cobrar</h2><p>Essa seção fica mais precisa a cada ano de prova analisado. Por enquanto, com '+d.anos+' analisado, o padrão é de questões clínicas práticas, com casos de atenção primária e urgência, e pouca cobrança de detalhes de fisiopatologia ou doses exatas.</p>';
  h+='<h2 id="d-vespera">6. Checklist da véspera</h2><ul>'+qs.filter((q,i)=>i%6===2).slice(0,14).map(q=>'<li><b>'+esc(q.tema)+':</b> '+esc(q.tut)+'</li>').join("")+'</ul>';
  return h;
}

const BIB_V="2";let BIB={};
function bibLoad(id){if(BIB[id]&&BIB[id]!=="loading")return BIB[id];if(BIB[id]==="loading")return null;BIB[id]="loading";
  fetch("biblia/"+id.replace(/\//g,"_")+".json?v="+BIB_V).then(r=>r.json()).then(j=>{BIB[id]=j;if(["dossie","desempenho","inicio","cronograma"].includes(route()[0]))render();}).catch(()=>{BIB[id]={err:1};if(route()[0]==="dossie")render();});return null;}
const AREA_CODE={CM:"Clínica Médica",CIR:"Cirurgia",PED:"Pediatria",GO:"Ginecologia e Obstetrícia",PREV:"Medicina Preventiva"};
function bibTab(t){if(!t||!t.r||!t.r.length)return "";return '<div class="resumo" style="margin:10px 0">'+(t.t?'<b style="display:block;margin-bottom:6px">'+esc(t.t)+'</b>':'')+'<div class="tbl-wrap"><table><thead><tr>'+t.r[0].map(h=>'<th>'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+t.r.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div></div>';}
function bibYears(a,all){return '<span class="bib-yrs">'+all.map(y=>'<i class="'+(a.includes(y)?"on":"")+'">'+String(y).slice(2)+'</i>').join("")+'</span>';}
function bibSeen(did,k){return !!(((S.bibseen||{})[did]||{})[k]);}
const bibChk=(did,k)=>'<span class="bib-ok'+(bibSeen(did,k)?' on':'')+'" data-bk="'+k+'" title="Você já viu este resumo">✓</span>';
function bibProg(did,n){const o=(S.bibseen||{})[did]||{};let c=0;for(let i=0;i<n;i++)if(o['t'+i])c++;return 'Você já viu <b>'+c+' de '+n+'</b> temas';}
function bibStatsCard(){const u=S.user||{};const ids=[];(u.bancas||[]).forEach(b=>{const d=DOSSIES.find(x=>x.status==="ok"&&(x.inst===b||x.banca===bancaQ(b)));if(d&&!ids.includes(d.id))ids.push(d.id);});Object.keys(S.bibseen||{}).forEach(k=>{if(!ids.includes(k)&&DOSSIES.find(x=>x.id===k))ids.push(k);});
  if(!ids.length)return "";
  const rows=ids.map(id=>{const d=DOSSIES.find(x=>x.id===id);const B=bibLoad(id);const o=(S.bibseen||{})[id]||{};
    if(!B||B.err)return '<div class="bib-st"><b>'+esc(d.nome)+'</b><p class="sub" style="margin:4px 0 0">Carregando…</p></div>';
    const nt=Math.min(30,B.temas.length),nr=Math.min(30,B.rep.length);let vt=0,vr=0;const falta=[];
    for(let i=0;i<nt;i++){if(o['t'+i])vt++;else if(falta.length<3)falta.push([i,B.temas[i].t]);}
    for(let i=0;i<nr;i++)if(o['r'+i])vr++;
    const pt=Math.round(vt/Math.max(1,nt)*100),pr=Math.round(vr/Math.max(1,nr)*100);
    return '<div class="bib-st"><div class="row" style="justify-content:space-between;align-items:center;gap:8px"><b>'+esc(d.nome)+'</b><a class="btn ghost sm" href="#dossie/'+id+'">Abrir</a></div>'+
      '<div class="bib-bar"><span>Resumão por tema</span><div class="bar-h"><i style="width:'+pt+'%;background:#16A34A"></i></div><b>'+vt+'/'+nt+'</b></div>'+
      '<div class="bib-bar"><span>Cai todo ano</span><div class="bar-h"><i style="width:'+pr+'%;background:#16A34A"></i></div><b>'+vr+'/'+nr+'</b></div>'+
      (falta.length?'<p class="sub" style="font-size:13px;margin:8px 0 0"><b>Próximos a ver:</b> '+falta.map(f=>'<a href="#dossie/'+id+'" data-act="bib-open" data-id="'+id+'" data-i="'+f[0]+'">'+esc(f[1])+'</a>').join(" · ")+'</p>':'<p class="sub" style="font-size:13px;margin:8px 0 0;color:#16A34A"><b>✓ Você viu todos os temas deste dossiê.</b></p>')+'</div>';}).join("");
  return '<div class="card" style="margin-bottom:16px"><h2>Dossiês: o que você já viu</h2><p class="sub" style="margin:4px 0 10px">Resumos dos dossiês das suas bancas que você já abriu e o que ainda falta.</p>'+rows+'</div>';}
function vDossie(id){
  const d=DOSSIES.find(x=>x.id===id)||DOSSIES[0];
  const back='<a href="#dossies" class="sub">← Dossiês</a>';
  if(d.status!=="ok")return back+'<div class="card" style="margin-top:10px"><span class="tag warn">Em produção</span><h2 style="margin-top:10px">Este dossiê está sendo montado</h2></div>';
  const B=bibLoad(d.id);
  if(!B)return back+'<div class="card" style="margin-top:10px;text-align:center;padding:30px"><div class="ck-spin"></div><p class="sub" style="margin-top:12px">Carregando o dossiê completo de '+esc(d.inst)+'…</p></div>';
  if(B.err)return back+'<div class="card" style="margin-top:10px"><p>Não foi possível carregar o dossiê agora. Verifique a internet e tente de novo.</p><button class="btn" data-act="bib-retry" data-id="'+d.id+'">Tentar de novo</button></div>';
  const Y=B.years;const top=B.temas.slice(0,30);const ck=(S.bibck||{})[d.id]||{};
  const toc=[["b-perfil","Perfil"],["b-top","O que mais cai"],["b-sempre","Cai todo ano"],["b-resumo","Resumão por tema"],["b-nao","O que não cai"],["b-peg","Pegadinhas"]];
  let h=back+'<div class="head" style="margin-top:8px"><div><h1>'+esc(d.nome)+'</h1><p class="sub">O resumão da banca: perfil da prova, o que mais cai, o que não cai, resumo de cada tema com dicas e pegadinhas, e checklist da véspera. Feito a partir de '+B.n+' questões oficiais ('+esc(B.anos)+').</p></div><a class="btn sm" href="#questoes" data-act="qf-banca-go" data-v="'+esc(d.banca)+'">Fazer as questões desta banca</a></div>';
  h+='<div class="bib-toc">'+toc.map(x=>'<a href="javascript:void(0)" data-act="goto" data-v="'+x[0]+'">'+x[1]+'</a>').join("")+'</div>';
  h+='<article class="bib">';
  // 1 perfil
  h+='<section class="card bib-sec" id="b-perfil"><h2>1. Perfil da prova</h2><div class="bib-kpis"><div><b>'+B.n+'</b><span>questões analisadas</span></div><div><b>'+Y.length+'</b><span>provas ('+Y[0]+'–'+Y[Y.length-1]+')</span></div><div><b>'+B.est.caso+'%</b><span>casos clínicos</span></div><div><b>'+B.est.alt+'</b><span>alternativas por questão</span></div><div><b>'+(B.est.tam>500?"Longo":B.est.tam>280?"Médio":"Curto")+'</b><span>enunciado (~'+B.est.tam+' caracteres)</span></div><div><b>'+B.est.anul+'</b><span>anuladas no período</span></div></div>';
  h+='<h3>Peso de cada grande área</h3>'+B.areas.map(a=>'<div class="bib-bar"><span>'+esc(a[0])+'</span><div class="bar-h"><i style="width:'+Math.min(100,a[2]*2.5)+'%;background:'+(AREA_COLOR[a[0]]||"var(--ink)")+'"></i></div><b>'+a[2]+'%</b></div>').join("");
  h+='<h3>Ano a ano (% de cada área)</h3><div class="tbl-wrap"><table class="t"><thead><tr><th>Ano</th><th>Questões</th><th>CM</th><th>CIR</th><th>PED</th><th>GO</th><th>PREV</th></tr></thead><tbody>'+Object.entries(B.porAno).map(([y,v])=>'<tr><td><b>'+y+'</b></td>'+v.map((x,i)=>'<td>'+x+(i?'%':'')+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';
  const lead=B.areas.slice().sort((a,b)=>b[1]-a[1])[0];
  h+='<p class="bib-note">Em resumo: '+(Math.max(...B.areas.map(a=>a[2]))-Math.min(...B.areas.map(a=>a[2]))<=8?'prova <b>equilibrada</b> entre as cinco áreas':'prova com peso maior em <b>'+esc(lead[0])+'</b> ('+lead[2]+'%)')+', '+(B.est.caso>=70?'quase toda em <b>casos clínicos</b>: treine raciocínio a partir da história, não decoreba solta':B.est.caso>=45?'com metade das questões em casos clínicos':'com muitas questões <b>diretas/conceituais</b>: vale revisar definições e números')+'.</p></section>';
  // 2 top
  h+='<section class="card bib-sec" id="b-top"><h2>2. O que mais cai</h2><p class="sub">Os temas que mais aparecem na prova, do mais cobrado pro menos. Os quadradinhos mostram em quais anos o tema caiu.</p>'+B.temas.slice(0,20).map((t,i)=>'<div class="bib-rank"><span class="n">'+(i+1)+'</span><div style="flex:1;min-width:0"><b>'+esc(t.t)+'</b><div class="sub" style="font-size:12px">'+esc(AREA_CODE[t.a]||t.a)+' · '+t.n+' questões · '+t.pct+'% da prova</div>'+bibYears(t.anos,Y)+'</div><a href="javascript:void(0)" class="btn ghost sm" data-act="goto" data-v="bt-'+i+'">Resumo</a></div>').join("")+'</section>';
  // 3 sempre
  h+='<section class="card bib-sec" id="b-sempre"><h2>3. Cai todo ano (assuntos que se repetem)</h2><p class="sub">Assuntos específicos que a banca cobrou em mais de um ano. Esses são obrigatórios. Toque em cada um pra ver o resumo e fazer as questões.</p>'+B.rep.slice(0,30).map((r,i)=>'<details class="bib-rep" data-did="'+d.id+'" data-bk="r'+i+'"><summary><span style="flex:1;min-width:0"><b>'+esc(r.k)+'</b><br><span class="sub" style="font-size:12px">'+esc(r.t)+' · '+r.n+' questões</span><br>'+bibYears(r.anos,Y)+'</span>'+bibChk(d.id,'r'+i)+'<span class="bib-chev">›</span></summary><div class="bib-repb">'+
    (r.res&&r.res.length?'<div class="bib-res"><b>Resumo: o que você precisa saber</b><ul>'+r.res.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+
    (r.ouro&&r.ouro.length?'<div class="bib-ouro"><b>💡 Dica de ouro</b><ul>'+r.ouro.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+
    (r.peg&&r.peg.length?'<div class="bib-peg"><b>⚠️ Pegadinha de prova</b><ul>'+r.peg.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+
    '<button class="btn sm" data-act="bib-rq" data-id="'+d.id+'" data-i="'+i+'">Fazer as '+r.qs.length+' questões da banca sobre isso</button></div></details>').join("")+'</section>';
  // 4 resumão
  h+='<section class="bib-sec" id="b-resumo"><h2 style="margin:6px 0 4px">4. Resumão por tema</h2><p class="sub" style="margin-bottom:12px">Os '+top.length+' temas mais cobrados, em ordem. Em cada um: o que a banca já cobrou, o resumo do que precisa saber, dica de ouro e pegadinha. Toque no tema pra abrir. O ✓ verde marca o que você já viu.</p><p class="bib-prog" id="bib-prog-t">'+bibProg(d.id,top.length)+'</p>'+
    top.map((t,i)=>'<details class="card bib-tema" id="bt-'+i+'" data-did="'+d.id+'" data-bk="t'+i+'"><summary><span class="n">'+(i+1)+'</span><span style="flex:1;min-width:0"><b>'+esc(t.t)+'</b><br><span class="sub" style="font-size:12px">'+t.n+' questões · '+t.pct+'% da prova</span></span>'+bibChk(d.id,'t'+i)+'</summary>'+
      t.subs.map(su=>'<div class="bib-sub"><h3>'+esc(su.s)+' <span class="sub" style="font-size:13px;font-weight:500">· '+su.n+' questões</span></h3>'+bibYears(su.anos,Y)+
        (su.k&&su.k.length?'<div class="bib-cob"><b>O que a banca já cobrou</b><ul>'+su.k.map(k=>'<li>'+esc(k[0])+' <span class="sub">('+k[1]+'x · '+k[2].join(", ")+')</span></li>').join("")+'</ul></div>':'')+
        ((su.conc&&su.conc.length)||(su.tema&&su.tema.length)?'<div class="bib-res"><b>Resumo: o que você precisa saber</b><ul>'+(su.conc||[]).map(x=>'<li>'+esc(x)+'</li>').join("")+(su.tema||[]).map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+
        bibTab(su.tab)+
        (su.ouro&&su.ouro.length?'<div class="bib-ouro"><b>💡 Dica de ouro</b><ul>'+su.ouro.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+
        (su.peg&&su.peg.length?'<div class="bib-peg"><b>⚠️ Pegadinha de prova</b><ul>'+su.peg.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+
        (su.qs&&su.qs.length?'<button class="btn ghost sm" data-act="bib-qs" data-id="'+d.id+'" data-t="'+i+'" data-s="'+esc(su.s)+'">Fazer as '+su.qs.length+' questões da banca sobre isso</button>':'')+'</div>').join("")+'</details>').join("")+
    (B.temas.length>30?'<div class="card bib-sec"><h3>Outros temas que já caíram (menos frequentes)</h3><p class="sub">'+B.temas.slice(30).map(t=>esc(t.t)+' ('+t.n+')').join(" · ")+'</p></div>':'')+'</section>';
  // 5 não cai
  h+='<section class="card bib-sec" id="b-nao"><h2>5. O que não cai (ou quase não cai)</h2><p class="sub">Comparado com as outras bancas do Brasil. Não é pra ignorar 100%, mas é o último lugar pra gastar tempo.</p>'+(B.nao.length?'<h3>Não caiu nenhuma vez em '+esc(B.anos)+'</h3><ul class="bib-list">'+B.nao.map(x=>'<li>'+esc(x[0])+' <span class="sub">(nas outras bancas: '+x[1]+'% das questões)</span></li>').join("")+'</ul>':'')+(B.baixo.length?'<h3>Cai bem menos que nas outras bancas</h3><ul class="bib-list">'+B.baixo.map(x=>'<li>'+esc(x[0])+' <span class="sub">('+x[1]+'% aqui vs '+x[2]+'% nas outras)</span></li>').join("")+'</ul>':'')+'</section>';
  // 6 pegadinhas
  h+='<section class="card bib-sec" id="b-peg"><h2>6. Pegadinhas e dicas de ouro da banca</h2>'+(B.pegs.length?'<div class="bib-peg"><b>⚠️ Pegadinhas que essa banca já usou</b><ul>'+B.pegs.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+(B.ouros.length?'<div class="bib-ouro"><b>💡 Dicas de ouro</b><ul>'+B.ouros.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ul></div>':'')+(!B.pegs.length&&!B.ouros.length?'<p class="sub">As pegadinhas específicas desta banca entram conforme os comentários completos das provas forem publicados. Veja as pegadinhas de cada tema no Resumão (seção 4).</p>':'')+'</section>';
  h+='<p class="sub" style="font-size:12px;margin:4px 0 20px">Dossiê montado a partir das provas oficiais e dos comentários da MedRise. Os resumos de cada tema reúnem os pontos-chave das questões comentadas desse assunto.</p>';
  h+='</article>';
  return h;
}
function afterDossie(){}

function curQ(){const r=route()[0];if(r==="sim"&&run)return qById(run.qs[run.i]);return filteredQ()[qf.idx];}
function filteredQ(){if(qf.list&&qf.list.length)return qf.list.map(qById).filter(Boolean);const _e=espOf(),_m=focoMode();return Q.filter(q=>!q.dup&&(!q.ined||q.esp===_e||qf.banca===q.banca)&&(!_m||inEspFocus(_e,q,_m))&&(!qf.banca||q.banca===qf.banca)&&(!qf.ano||String(q.ano)===String(qf.ano))&&(!qf.dif||DIFF[q.id]===qf.dif)&&(!qf.area||q.area===qf.area)&&(!qf.tema||q.tema===qf.tema)&&(!qf.status||(qf.keep&&qf.keep.includes(q.id))||(qf.status==="nao"&&!S.ans[q.id])||(qf.status==="erradas"&&S.ans[q.id]&&!S.ans[q.id].ok)||(qf.status==="revisar"&&S.ans[q.id]&&(!S.ans[q.id].ok||S.ans[q.id].chute))||(qf.status==="certas"&&S.ans[q.id]&&S.ans[q.id].ok)||(qf.status==="salvas"&&S.saved.includes(q.id))));}
const normTxt=t=>(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/[^a-z0-9%\s]/g," ");
const STOP=new Set("para pela pelo com sem que dos das nos nas uma uns umas por como mais menos entre sobre apos ate deve sera pode ser esta este essa esse isso caso ou e de da do a o os as em no na ao aos se nao sim tipo qualquer pontua pontuam sinonimia resposta apenas outros outras outro outra deve".split(" "));
function gradeOpen(q,txt){const ans=normTxt(txt);const aw=ans.split(/\s+/).filter(Boolean);if(!aw.length)return {nota:0,miss:[],ok:false,empty:true};
  let gab=(q.resp||"").split(/(?:não pontua|nao pontua|qualquer conduta|outros medicamentos)/i)[0];
  const alts=gab.split(/\s+ou\s+|;|\/|,(?=\s*[a-zà-ú])/i).map(x=>x.trim()).filter(x=>x.length>1);
  const has=k=>aw.some(w=>w===k||(k.length>=5&&w.length>=5&&(w.startsWith(k.slice(0,5))||k.startsWith(w.slice(0,5)))));
  let best={f:0,miss:[]};(alts.length?alts:[gab]).forEach(al=>{const ks=normTxt(al).split(/\s+/).filter(k=>k&&(k.length>=4||/\d/.test(k))&&!STOP.has(k));if(!ks.length)return;const hit=ks.filter(has);const f=hit.length/ks.length;if(f>best.f||!best.ks)best={f,miss:ks.filter(k=>!has(k)),ks};});
  const nota=Math.round(best.f*10);return {nota,miss:best.miss||[],ok:nota>=7};}
const openBody=(q,mode,show)=>{if(!show)return '<p class="sub" style="font-size:13px;margin:0 0 6px">Questão de resposta curta: escreva sua resposta e depois confira o gabarito oficial.</p><textarea id="open-ans" rows="3" style="width:100%;border:1px solid var(--line);border-radius:12px;padding:12px;font:inherit" placeholder="Sua resposta">'+esc(qview.txt||"")+'</textarea>';const a=S.ans[q.id];const G=qview.txt?gradeOpen(q,qview.txt):null;
  const gradeBox=G?'<div class="grade"><div class="n" style="color:'+(G.nota>=7?"var(--ok)":G.nota>=4?"var(--warn)":"var(--bad)")+'">'+G.nota+'<span style="font-size:14px">/10</span></div><div><b>Correção automática</b><p class="sub" style="margin:2px 0 0;font-size:14px">'+(G.nota>=7?"Sua resposta bate com o gabarito oficial.":G.nota>=4?"Resposta parcial."+(G.miss.length?" Faltou citar: <b>"+G.miss.slice(0,4).map(esc).join(", ")+"</b>.":""):"Sua resposta não bate com o gabarito."+(G.miss.length?" A banca esperava: <b>"+G.miss.slice(0,5).map(esc).join(", ")+"</b>.":""))+' Compare abaixo e, se discordar, corrija a marcação.</p></div></div>'+(qview.ai?(qview.ai.erro?'<p style="color:var(--bad);font-size:14px">'+esc(qview.ai.erro)+'</p>':'<div class="grade" style="background:#EEF7FF"><div class="n" style="color:'+(qview.ai.nota>=7?"var(--ok)":qview.ai.nota>=4?"var(--warn)":"var(--bad)")+'">'+(qview.ai.nota==null?"–":qview.ai.nota)+'<span style="font-size:14px">/10</span></div><div><b>Correção por IA</b><p class="sub" style="margin:2px 0 0;font-size:14px">'+esc(qview.ai.feedback||"")+'</p></div></div>'):(sbUser?'<button class="btn ghost sm" style="margin:-2px 0 10px" data-act="ai-grade" '+(qview.aiBusy?"disabled":"")+'>'+(qview.aiBusy?"Corrigindo com IA…":"Corrigir com IA (nota e feedback detalhado)")+'</button>':'<p class="sub" style="font-size:13px;margin:-2px 0 10px"><a href="#entrar">Entre na sua conta</a> pra ter correção detalhada por IA.</p>')):'<p class="sub" style="font-size:13px">Você não escreveu resposta. Confira o gabarito.</p>';
  return gradeBox+(qview.txt?'<div class="alt" style="cursor:default"><span class="lt">Você</span><span>'+esc(qview.txt)+'</span></div>':'')+'<div class="alt right" style="cursor:default"><span class="lt">✓</span><span><b>Gabarito oficial:</b> '+esc(q.resp)+'</span></div>'+(mode==="bank"?(a?'<p class="sub" style="margin:6px 0 0">Marcado como <b>'+(a.ok?'certa':'errada')+'</b>. <button class="btn ghost sm" data-act="open-grade" data-v="'+(a.ok?0:1)+'">Corrigir para '+(a.ok?'errada':'certa')+'</button></p>':'<div class="row" style="gap:8px;margin:6px 0 10px"><span class="sub" style="align-self:center">Você acertou?</span><button class="btn" data-act="open-grade" data-v="1">Acertei</button><button class="btn ghost" data-act="open-grade" data-v="0">Errei</button></div>'):'');};
const isOk=(q,i)=>i===q.c||(!!q.ok&&q.ok.includes(i));
const corrL=q=>q.ok?q.ok.map(i=>L[i]).join(' ou '):L[q.c];
const qFigs=q=>q.img&&q.img.length?'<div class="q-figs">'+q.img.map(u=>'<img src="'+u+'" alt="Imagem da questão" loading="lazy" data-act="zoom" data-src="'+u+'">').join("")+'</div>':'';
const altBody=(q,i)=>(q.aimg?'<img class="alt-img" src="'+q.aimg[i]+'" alt="Alternativa '+L[i]+'" loading="lazy"><span class="zoom-btn" data-act="zoom" data-src="'+q.aimg[i]+'">Ampliar</span>':'')+(q.a[i]?esc(q.a[i]):'');
const altTxt=(q,i)=>q.tipo==="aberta"?q.resp:q.a[i]||("Alternativa "+L[i]+" (imagem)");
const MOT=[["conteudo","Não sabia o conteúdo"],["interp","Li errado / pegadinha"],["confusao","Confundi diagnóstico ou conduta"],["desat","Desatenção"],["tempo","Faltou tempo"]];
const MOT_REC={conteudo:"Revise a teoria dos temas que você mais erra (dossiê e resumo da especialidade) antes de partir pra mais questões.",interp:"Leia primeiro o final do enunciado (o que a banca pede) e grife idade, tempo de evolução e palavras como NÃO e EXCETO.",confusao:"Compare lado a lado as doenças e condutas que você troca. Peça pro Tutor: \"qual a diferença entre X e Y?\".",desat:"Releia a alternativa marcada antes de confirmar e não responda com pressa no fim do bloco.",tempo:"Treine simulados cronometrados e não passe de 3 minutos por questão: marque pra revisar e siga."};
function motBox(q){const r=S.ans[q.id];if(!r||r.ok)return '';return '<div class="mot"><span class="sub" style="font-size:13px">Por que você errou? <span style="opacity:.75">(opcional, 1 toque)</span></span><div class="chips" style="margin-top:6px;gap:6px">'+MOT.map(([k,l])=>'<button class="chip'+(r.mot===k?' on':'')+'" data-act="mot" data-id="'+q.id+'" data-v="'+k+'">'+l+'</button>').join('')+'</div></div>';}
function motCard(compact){const c={};let n=0;const errs=Object.values(S.ans).filter(r=>!r.ok);errs.forEach(r=>{if(r.mot){c[r.mot]=(c[r.mot]||0)+1;n++;}});if(!errs.length)return '';
  if(!n)return '<div class="card" style="margin-bottom:16px"><h2>Por que você erra</h2><p class="sub" style="margin:6px 0 0">Quando errar, toque no motivo (no gabarito ou no Caderno de Erros). A MedRise junta tudo e mostra o seu padrão de erro.</p></div>';
  const items=MOT.map(([k,l])=>({label:l,short:{conteudo:"Conteúdo",interp:"Interpretação",confusao:"Confusão",desat:"Desatenção",tempo:"Tempo"}[k],value:Math.round((c[k]||0)/n*100),color:k==="conteudo"?"#0FA3A3":k==="interp"?"#3E7CB1":k==="confusao"?"#9C5BA8":k==="desat"?"#C08A1E":"#06343F"}));
  const top=MOT.slice().sort((a,b)=>(c[b[0]]||0)-(c[a[0]]||0))[0];
  return '<div class="card chart" style="margin-bottom:16px"><h2>Por que você erra</h2><p class="sub" style="margin:4px 0 0">Baseado em '+n+' erro'+(n>1?'s':'')+' com motivo marcado'+(errs.length>n?' (de '+errs.length+')':'')+'.</p>'+(compact?'':'<div style="max-width:620px">'+barChart(items,{max:100,unit:"%",label:"Motivos dos erros",h:200})+'</div>')+'<p style="margin:10px 0 0"><b>Seu principal motivo: '+top[1].toLowerCase()+' ('+Math.round((c[top[0]]||0)/n*100)+'%).</b> '+MOT_REC[top[0]]+'</p></div>';}
function safePista(q,t){const L5="ABCDE";const cl=q.ok?q.ok.map(i=>L5[i]):[L5[q.c]];const nt=normTxt(q.a&&q.a[q.c]||"").replace(/\s+/g," ").trim();
  const out=String(t||"").replace(/\*\*/g,"").split(/(?<=[.!?])\s+/).filter(x=>{const nx=normTxt(x).replace(/\s+/g," ");if(nt.length>=12&&nx.includes(nt))return false;return !cl.some(l=>new RegExp("(letra|alternativa|op[cç][aã]o|item)\\s*\\(?"+l+"\\)?(?![a-z])","i").test(x)||new RegExp("(^|\\s)\\(?"+l+"\\)\\s","").test(x));}).join(" ").trim();
  return out||"Releia o enunciado prestando atenção em idade, tempo de evolução e no que exatamente a banca está pedindo.";}
const PISTA_NIV=["Nível 1 de 3: aponte só o dado do enunciado em que eu deveria prestar mais atenção.","Nível 2 de 3: me dê o raciocínio ou o conceito que leva ao caminho certo, ainda sem dizer qual alternativa é a correta.","Nível 3 de 3: me ajude a eliminar uma ou duas alternativas ERRADAS, dizendo a letra delas e por que estão erradas. Nunca diga qual é a correta."];
async function pistaAsk(q){if(!sbUser){qview.pq=q.id;qview.pistas=qview.pistas||[];qview.pErr="login";render();return;}if(qview.pq!==q.id){qview.pq=q.id;qview.pistas=[];}const n=qview.pistas.length+1;if(n>3||qview.pLoad)return;qview.pLoad=true;qview.pErr="";render();
  const prev=qview.pistas.map((x,i)=>"Pista "+(i+1)+" que você já me deu: "+x).join("\n");
  const msg="Estou resolvendo esta questão e ainda NÃO respondi. Me dá uma PISTA curta, de no máximo 2 frases, sem revelar a resposta: não diga qual alternativa é a correta, não cite a letra correta nem o texto dela, e não termine com dica de memorização. "+PISTA_NIV[n-1]+(prev?"\n"+prev+"\nNão repita as pistas anteriores; avance um passo.":"");
  try{const j=await aiCall({modo:"pista",nivel:n,q:qPayload(q),hist:[{role:"user",content:msg}]});if(qview.pq===q.id)qview.pistas.push(safePista(q,j.texto));}catch(e){if(qview.pq===q.id)qview.pErr=e.message==="login"?"login":e.message;}
  if(qview.pq===q.id){qview.pLoad=false;render();}}
function pistaBox(q){const ps=qview.pq===q.id?(qview.pistas||[]):[];const n=ps.length;
  const btn=n<3?'<button class="btn ghost sm" data-act="pista" '+(qview.pLoad?"disabled":"")+'>'+(qview.pLoad?"Pensando na pista…":(n?"💡 Mais uma pista ("+(n+1)+"/3)":"💡 Me dá uma pista"))+'</button>':'';
  const err=qview.pq===q.id&&qview.pErr?(qview.pErr==="login"?'<p class="sub" style="font-size:13px;margin:6px 0 0"><a href="#entrar">Entre na sua conta</a> pra pedir pistas.</p>':'<p style="color:var(--bad);font-size:13px;margin:6px 0 0">'+esc(qview.pErr)+'</p>'):'';
  if(!n)return '<div style="margin-top:10px">'+btn+err+'</div>';
  return '<div class="pista"><b>💡 Pistas</b> <span class="sub" style="font-size:12px">sem entregar a resposta · acertar com pista manda o tema pra revisão</span><ol>'+ps.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol><div style="margin-top:8px">'+btn+'</div>'+err+'</div>';}
function keepOpen(id){const b=document.querySelector('[data-act][data-id="'+id+'"]');const d=b&&b.closest("details");if(d)d.open=true;}
const chuteBtn=q=>{const r=S.ans[q.id];if(!r||!r.ok)return '';return r.chute?'<span class="tag warn" title="Conta como acerto, mas o tema vai pra revisão">No chute · vai pra revisão</span><button class="btn ghost sm" data-act="chute-toggle" data-id="'+q.id+'">Desmarcar</button>':'<button class="btn ghost sm" data-act="chute-toggle" data-id="'+q.id+'" title="Marque se acertou sem ter certeza. O tema vai pra revisão.">Acertei no chute</button>';};
function qCard(q,mode){ // mode: 'bank' | 'sim'
  const ans=mode==="bank"?S.ans[q.id]:null;const show=mode==="bank"&&qview.show;
  const sel=mode==="sim"?run.ans[q.id]:qview.sel;
  let alts=q.tipo==="aberta"?openBody(q,mode,show):q.a.map((t,i)=>{let cl="alt";if(show){if(isOk(q,i))cl+=" right";else if(i===sel)cl+=" wrong";}else if(sel===i)cl+=" sel";if(!show&&qview.cut[q.id+"_"+i])cl+=" cut";
    return '<button class="'+cl+'" data-act="'+(mode==="sim"?"sim-pick":"pick")+'" data-i="'+i+'"><span class="lt">'+L[i]+'</span><span>'+altBody(q,i)+'</span>'+(!show?cutX(i):'')+'</button>';}).join("");
  let foot='';
  if(mode==="bank"){
    foot='<div class="row qfoot" style="margin-top:8px;justify-content:space-between"><div class="row qfoot-a" style="gap:8px">'+(!show?'<button class="btn" data-act="answer" '+(sel==null&&q.tipo!=="aberta"?"disabled":"")+'>'+(q.tipo==="aberta"?"Ver gabarito":"Responder")+'</button>':'')+
      (!show&&q.tipo!=="aberta"?'<button class="btn ghost'+(qview.guess?' on':'')+'" data-act="guess" aria-pressed="'+(qview.guess?'true':'false')+'" title="Opcional: marque se não tem certeza. Mesmo acertando, o tema vai pra revisão.">'+(qview.guess?'✓ Chutei':'Chutei')+'</button>':'')+
      '<button class="btn ghost" data-act="save-q" data-id="'+q.id+'" aria-label="Salvar questão">'+(show?(S.saved.includes(q.id)?"★ Salva":"☆ Salvar"):(S.saved.includes(q.id)?"★<span class=\"hide-m\"> Salva</span>":"☆<span class=\"hide-m\"> Salvar</span>"))+'</button></div><div class="row qfoot-n" style="gap:8px"><button class="btn ghost" data-act="q-prev" '+(qf.idx===0?"disabled":"")+'>‹ Anterior</button><button class="btn dark" data-act="q-next">'+(qf.idx>=filteredQ().length-1?"Finalizar lista":"Próxima ›")+'</button></div></div>';
    if(show){foot+='<div class="coment"><div class="row" style="align-items:center;gap:10px">'+(q.anul?'<span class="tag warn">Questão anulada · resposta mais aceita: '+L[q.c]+'</span>':isOk(q,sel)?'<span class="tag ok">Você acertou</span>'+chuteBtn(q):'<span class="tag bad">Resposta correta: '+L[q.c]+'</span>')+'<b>Comentário</b></div>'+(S.ans[q.id]&&S.ans[q.id].pista?'<p class="sub" style="font-size:13px;margin:6px 0 0">Você usou '+S.ans[q.id].pista+' pista'+(S.ans[q.id].pista>1?'s':'')+(S.ans[q.id].ok?', então o tema vai pra revisão mesmo com o acerto.':'.')+'</p>':'')+motBox(q)+conceptBox(q)+statsBox(q)+comFull(q,(q.tab&&q.tab.length?'<div class="resumo"><table><thead><tr>'+q.tab[0].map(h=>'<th>'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+q.tab.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>':''))+
      tutorBox(q)+noteBox(q)+'</div>';}
  }
  return '<div class="card"><div class="row" style="gap:8px;align-items:center">'+(mode==="sim"||!show?'':'<span class="tag" style="background:'+AREA_COLOR[q.area]+'1A;color:'+AREA_COLOR[q.area]+'">'+esc(q.esp||q.area)+'</span>')+''+(show?'<span class="tag gray">'+esc(q.tema)+'</span>':'')+(q.ined?'<span class="tag" style="background:#F3E8FF;color:#6B21A8" title="Questão escrita pela equipe MedRise para treino. Não é de prova oficial.">Inédita MedRise · não oficial</span>':'<span class="tag warn">'+esc(q.banca)+' '+q.ano+' · Q'+q.num+'</span>')+'<span class="tag gray">'+(DIFF[q.id]||"")+'</span><button class="btn ghost sm" style="margin-left:auto;padding:4px 10px;font-size:13px" data-act="speak" data-src="q" data-id="'+q.id+'" title="Ouvir a questão em voz alta">'+ic("play").replace('<svg','<svg width="14" height="14" style="vertical-align:-2px;margin-right:4px"')+'Ouvir</button></div>'+
   qEnun(q)+qFigs(q)+alts+(mode==="bank"&&!show?'<p class="sub" style="font-size:12px;margin:4px 0 0">Dica: toque no ✕ de uma alternativa pra riscá-la.</p>'+(q.tipo!=="aberta"?pistaBox(q):''):'')+(mode==="sim"&&q.tipo!=="aberta"?pistaBox(q)+tutorBox(q):'')+foot+'</div>';
}
function vQuestoes(){
  const list=filteredQ();if(qf.idx>=list.length)qf.idx=0;const q=list[qf.idx];
  const temas=[...new Set(Q.filter(x=>!qf.area||x.area===qf.area).map(x=>x.tema))];
  const s=stats();
  return '<div class="head"><div><h1>Banco de Questões</h1><p class="sub">'+Q.filter(isOf).length+' questões de provas oficiais'+(espOf()&&Q.some(q=>q.esp===espOf())?' + '+Q.filter(q=>q.esp===espOf()).length+' inéditas MedRise de '+esc(espOf()):'')+'. Filtre por banca, ano, área, tema, dificuldade e status.</p></div><div class="sub">'+s.tot+' respondidas · '+s.pct+'% de acerto</div></div>'+
  '<div class="note" style="margin-bottom:14px;color:var(--ink2);background:#EFFAF8">'+(qf.banca===INED?'<b>Inéditas MedRise:</b> questões escritas pela nossa equipe no estilo das provas de especialização. Não são de prova oficial; servem para treinar os temas da sua área que as provas oficiais cobram pouco.':'Questões das provas oficiais, com gabarito definitivo da banca'+(Q.some(q=>q.ined&&q.esp===espOf())?'. As marcadas como <b>Inédita MedRise</b> foram escritas pela nossa equipe para treinar a sua especialidade':'')+'. Novas provas entram conforme as bancas aplicam.')+'</div>'+
  (qf.list&&qf.list.length?listBanner():'')+(qf.banca&&!qf.list&&restantesBanca(qf.banca)<20?parecidasCard(qf.banca):'')+(espOf()?'<div class="card pad-s" style="margin-bottom:12px;background:#EFFAF8;box-shadow:none"><div class="row" style="align-items:center;gap:12px;flex-wrap:wrap"><b>'+ic("target").replace('<svg','<svg width="18" height="18" style="vertical-align:-4px;margin-right:6px"')+'Foco: '+esc(espOf())+'</b><div class="seg">'+[["foco","Minha área"+(ESP_MAP[espOf()].kw?" + base":"")],["temas","Só temas de "+esc(espOf())],["","Todas"]].map(([v,l])=>'<button class="'+(focoMode()===v?"on":"")+'" data-act="qf-foco" data-v="'+v+'">'+l+'</button>').join("")+'</div><span class="sub" style="font-size:13px">'+filteredQ().length+' questões nesse foco</span></div></div>':'')+
  '<div class="card pad-s" style="margin-bottom:16px"><div class="grid g4"><label class="f">Grande área<select data-f="area"><option value="">Todas</option>'+AREAS.map(a=>'<option '+(qf.area===a?"selected":"")+'>'+a+'</option>').join("")+'</select></label>'+
  '<label class="f">Tema<select data-f="tema"><option value="">Todos</option>'+temas.map(t=>'<option '+(qf.tema===t?"selected":"")+'>'+esc(t)+'</option>').join("")+'</select></label>'+
  '<label class="f">Status<select data-f="status">'+[["","Todas"],["nao","Não respondidas"],["erradas","Erradas"],["revisar","Erradas + no chute"],["certas","Certas"],["salvas","Salvas"]].map(([v,l])=>'<option value="'+v+'" '+(qf.status===v?"selected":"")+'>'+l+'</option>').join("")+'</select></label>'+
  '<label class="f">Banca<select data-f="banca"><option value="">Todas</option>'+[...new Set(Q.map(x=>x.banca))].map(b=>'<option '+(qf.banca===b?"selected":"")+'>'+esc(b)+'</option>').join("")+'</select></label>'+
  '<label class="f">Ano<select data-f="ano"><option value="">Todos</option>'+ANOS.map(y=>'<option '+(String(qf.ano)===String(y)?"selected":"")+'>'+y+'</option>').join("")+'</select></label>'+
  '<label class="f">Dificuldade<select data-f="dif"><option value="">Todas</option>'+["Fácil","Média","Difícil"].map(d=>'<option '+(qf.dif===d?"selected":"")+'>'+d+'</option>').join("")+'</select></label>'+
  '<div class="f" style="align-self:end"><button class="btn ghost" data-act="qf-20" style="width:100%">Sortear 20 questões</button></div></div></div>'+
  (q&&qf.done&&qf.done===listSig(list)?listDone(list):q?'<div class="sub" id="qtop" style="margin-bottom:8px;scroll-margin-top:76px">Questão '+(qf.idx+1)+' de '+list.length+'</div>'+qCard(q,"bank"):'<div class="empty">Nenhuma questão com esses filtros.</div>');
}

function qnavCenter(){const c=document.querySelector(".simmap .qnav button.cur");if(!c)return;const n=c.parentNode;if(n.scrollWidth<=n.clientWidth)return;const d=c.getBoundingClientRect().left-n.getBoundingClientRect().left;n.scrollLeft+=d-n.clientWidth/2+c.offsetWidth/2;}
function qScroll(){requestAnimationFrame(()=>{const el=(window.innerWidth<=760&&document.querySelector(".simmap"))||document.getElementById("qtop");if(el){const tb=document.querySelector(".topbar");const off=(tb&&getComputedStyle(tb).display!=="none"?tb.offsetHeight:0)+10;window.scrollTo(0,Math.max(0,el.getBoundingClientRect().top+window.scrollY-off));}qnavCenter();});}
function listFinish(L){const by={};AREAS.forEach(x=>by[x]={t:0,o:0});let ok=0;const ans={},flag={};
  L.forEach(q=>{const r=S.ans[q.id];const ch=r&&r.ch!=null&&r.ch>=0?r.ch:null;ans[q.id]=ch;if(by[q.area])by[q.area].t++;const o=ch!=null&&isOk(q,ch);if(o){ok++;if(by[q.area])by[q.area].o++;}if(r&&r.chute)flag[q.id]=1;});
  const qs=L.map(q=>q.id);const nome=qf.listName||qfLabel();const last=S.sims[S.sims.length-1];
  if(last&&last.kind==="lista"&&last.nome===nome&&JSON.stringify(last.qs)===JSON.stringify(qs)){Object.assign(last,{ok,by,ans,flag});}
  else S.sims.push({sid:"lista",kind:"lista",nome,dt:new Date().toLocaleDateString("pt-BR"),ok,total:qs.length,by,qs,ans,flag,secs:0});
  save();location.hash="#res/"+(S.sims.length-1);window.scrollTo(0,0);}
function listSig(L){return L.length+"|"+(L[0]&&L[0].id)+"|"+(L[L.length-1]&&L[L.length-1].id);}
function listDone(L){const R=L.map(q=>S.ans[q.id]);const resp=R.filter(Boolean).length,ok=R.filter(r=>r&&r.ok&&!r.chute).length,err=L.filter(q=>{const r=S.ans[q.id];return r&&(!r.ok||r.chute);}).length,pct=resp?Math.round(ok/resp*100):0;
  return '<div class="card" style="padding:26px;text-align:center"><span class="ic-c xl" style="margin:0 auto">'+ic("check")+'</span><h2 style="margin-top:12px">Lista finalizada!</h2><p class="sub">Você respondeu <b>'+resp+' de '+L.length+'</b> questões'+(resp?' e acertou <b>'+ok+'</b> ('+pct+'%)':'')+'.'+(resp<L.length?' '+(L.length-resp)+' ficaram sem resposta.':'')+'</p>'+
  '<div class="row" style="gap:10px;justify-content:center;flex-wrap:wrap;margin-top:14px">'+(/^Treino (do dia|extra)/.test(qf.listName||"")?'<button class="btn dark" data-act="plan-go">Fazer mais questões novas</button>':'')+(err?'<button class="btn" data-act="ql-err">Refazer as '+err+' erradas</button>':'')+'<button class="btn ghost" data-act="ql-restart">Ver a lista de novo</button><button class="btn ghost" data-act="ql-new">Escolher outras questões</button></div></div>';}
function adaptPick(n){const s=stats();const u=S.user||{};const F=temaFreq((u.bancas||[]).map(bancaQ));
  const pool=Q.filter(q=>!q.dup&&q.tipo!=="aberta"&&!q.anul&&!q.desat&&(!q.ined||q.esp===espOf()));
  const score=q=>{const b=s.byTema[q.tema];const acc=b&&b.t?b.o/b.t:null;const a=S.ans[q.id];let sc=0;
    if(acc!=null)sc+=(1-acc)*10;else sc+=3;if(a&&!a.ok)sc+=4;if(a&&a.ok)sc-=6;if(!a)sc+=2;sc+=Math.min(3,(F[q.tema]?F[q.tema].n:0)/2);const _e=espOf();if(_e){const m=ESP_MAP[_e];if(espKw(_e,q))sc+=4;else if((!q.ined&&m.base.includes(q.area)))sc+=2;else sc-=3;}return sc+Math.random()*2;};
  const ranked=pool.map(q=>[q,score(q)]).sort((a,b)=>b[1]-a[1]);const out=[],per={};
  for(const [q] of ranked){if(out.length>=Math.ceil(n*1.3))break;if((per[q.tema]||0)>=4)continue;per[q.tema]=(per[q.tema]||0)+1;out.push(q.id);}return dedupe(out).slice(0,n);}
function weakTemas(){const s=stats();return Object.entries(s.byTema).filter(([,v])=>v.t&&v.o/v.t<0.6).sort((a,b)=>a[1].o/a[1].t-b[1].o/b[1].t).map(([t])=>t);}
function vSimulados(){
  const wt=weakTemas();
  return simBanner()+'<div class="head"><div><h1>Simulados</h1><p class="sub">Prova com cronômetro, gabarito no final, nota por área e ranking anônimo.</p></div></div>'+
  '<div class="card hero" style="margin-bottom:18px"><div class="row" style="justify-content:space-between;align-items:center;gap:16px"><div style="flex:1;min-width:240px"><span class="tag">Novo</span><h2 style="margin-top:8px;color:#fff">Simulado adaptativo</h2><p class="sub" style="margin:6px 0 0">O sistema olha onde você erra e monta 20 questões com mais peso nos seus temas fracos e nos temas que mais caem nas suas bancas. A cada simulado ele se ajusta de novo.'+(wt.length?' Agora o foco vai ser: <b>'+wt.slice(0,4).map(esc).join(", ")+'</b>.':' Como você ainda tem poucas respostas, ele começa pelos temas mais cobrados.')+'</p></div><button class="btn" data-act="sim-adapt">Gerar simulado adaptativo</button></div></div>'+
  (espOf()?'<div class="card" style="margin-bottom:18px"><div class="row" style="justify-content:space-between;align-items:center;gap:16px"><div><span class="tag">Sua especialidade</span><h2 style="margin-top:8px">Simulado de '+esc(espOf())+'</h2><p class="sub" style="margin:4px 0 0">50 questões'+(ESP_MAP[espOf()].kw?': '+Math.min(30,Q.filter(q=>q.tipo!=="aberta"&&!q.anul&&espKw(espOf(),q)).length)+' de temas de '+esc(espOf())+' e o restante de '+ESP_MAP[espOf()].base.join(" e ")+', que é a base cobrada':' de '+ESP_MAP[espOf()].base.join(" e "))+'.</p></div><button class="btn" data-act="sim-esp">Começar</button></div></div>':'')+
  '<div class="card" style="margin-bottom:18px"><span class="tag">Novo</span><h2 style="margin-top:8px">Simulados em níveis</h2><p class="sub" style="margin:4px 0 12px">20 questões oficiais (4 de cada grande área), separadas por dificuldade estimada. Comece pelo nível 1 e vá subindo. A dificuldade é estimada pelo tipo de questão (tamanho, imagem, pegadinhas como "EXCETO"), não pela porcentagem real de acerto.</p><div class="row" style="gap:10px;flex-wrap:wrap">'+[["1","Nível 1 · Aquecimento"],["2","Nível 2 · Intermediário"],["3","Nível 3 · Nível prova"]].map(x=>{const done=S.sims.filter(y=>y.sid==="nivel"+x[0]);const best=done.length?Math.max(...done.map(y=>Math.round(y.ok/y.total*100))):null;return '<button class="btn'+(x[0]==="1"?'':' ghost')+'" data-act="sim-nivel" data-v="'+x[0]+'">'+x[1]+(best!=null?' · melhor '+best+'%':'')+'</button>';}).join("")+'</div></div>'+
  '<div class="grid g2" style="margin-bottom:22px">'+SIMULADOS.map(s=>{const done=S.sims.filter(x=>x.sid===s.id);const best=done.length?Math.max(...done.map(x=>Math.round(x.ok/x.total*100))):null;
   return '<div class="card"><div class="row" style="justify-content:space-between;align-items:center"><span class="tag">'+s.qs.length+' questões · '+s.min+' min</span>'+(best!=null?'<span class="tag ok">Melhor nota: '+best+'%</span>':'')+'</div><h2 style="margin-top:10px">'+esc(s.nome)+'</h2><p class="sub">'+esc(s.desc)+'</p><button class="btn" data-act="sim-start" data-id="'+s.id+'">'+(done.length?"Refazer":"Começar")+'</button></div>';}).join("")+'</div>'+
  '<div class="card"><h2>Histórico</h2>'+(S.sims.length?'<div class="tbl-wrap"><table class="t" style="margin-top:8px"><thead><tr><th>Simulado</th><th>Data</th><th>Acertos</th><th>Nota</th><th>Tempo</th><th></th></tr></thead><tbody>'+S.sims.map((x,i)=>'<tr><td>'+esc(x.nome)+'</td><td>'+x.dt+'</td><td>'+x.ok+'/'+x.total+'</td><td><b>'+Math.round(x.ok/x.total*100)+'%</b></td><td>'+Math.round(x.secs/60)+' min</td><td><a href="#res/'+i+'">Ver resultado</a></td></tr>').reverse().join("")+'</tbody></table></div>':'<p class="sub">Você ainda não fez nenhum simulado.</p>')+'</div>';
}
function vSim(){
  if(!run)return '<div class="empty">Nenhum simulado em andamento. <a href="#simulados">Escolher simulado</a></div>';
  const q=qById(run.qs[run.i]);const left=Math.max(0,run.end-Date.now());const mm=String(Math.floor(left/60000)).padStart(2,"0"),ss=String(Math.floor(left/1000)%60).padStart(2,"0");
  const answered=Object.keys(run.ans).length;
  return '<div class="head"><div><h1>'+esc(run.nome)+'</h1><p class="sub">'+answered+' de '+run.qs.length+' respondidas</p></div><div class="row" style="align-items:center"><span class="timer" id="timer" aria-live="off">'+mm+':'+ss+'</span><button class="btn dark" data-act="sim-finish">Entregar prova</button></div></div>'+
  '<div class="row" style="align-items:flex-start;gap:16px"><div style="flex:999 1 520px;min-width:0"><div class="sub" id="qtop" style="margin-bottom:8px;scroll-margin-top:76px">Questão '+(run.i+1)+' de '+run.qs.length+'</div>'+qCard(q,"sim")+
  '<div class="row simfoot" style="justify-content:space-between;margin-top:12px"><button class="btn ghost" data-act="sim-prev" '+(run.i===0?"disabled":"")+'>Anterior</button>'+(()=>{const fl=run.flag&&run.flag[run.qs[run.i]];return '<button class="btn ghost'+(fl?' on':'')+'" data-act="sim-flag" aria-pressed="'+(fl?'true':'false')+'" title="Marque as questões em que ficou na dúvida. Se acertar, o tema vai pra revisão.">'+(fl?'⚑ Marcada<span class="hide-m"> pra revisar</span>':'⚑ <span class="hide-m">Marcar pra </span>revisar')+'</button>';})()+'<button class="btn" data-act="sim-next" '+(run.i===run.qs.length-1?"disabled":"")+'>Próxima</button></div></div>'+
  '<div class="card pad-s simmap" style="flex:1 1 220px"><b>Mapa da prova</b><div class="qnav" style="margin-top:10px">'+run.qs.map((id,i)=>'<button class="'+(i===run.i?"cur":(run.ans[id]!=null?"done":""))+(run.flag&&run.flag[id]?" flag":"")+'" data-act="sim-go" data-i="'+i+'" aria-label="Ir para questão '+(i+1)+(run.flag&&run.flag[id]?' (marcada pra revisar)':'')+'">'+(i+1)+'</button>').join("")+'</div>'+(run.flag&&Object.keys(run.flag).length?'<p class="sub" style="font-size:12px;margin:10px 0 0">⚑ = marcada pra revisar. Se acertar, conta na nota e o tema vai pra revisão.</p>':'')+'</div></div>';
}
function refCorte(b,esp){const k=b==="ENAMED/ENARE"?"ENARE":b==="ISCMSP"?"SCMSP":b;const t=NCE[k];if(!t)return null;
  let v=t[esp],ref=esp;if(!v||(!v[0]&&!v[1])){v=t["Clínica Médica"];ref="Clínica Médica";}if(!v)return null;
  const yr=v[0]?"2025":"2026";const raw=v[0]||v[1];if(!raw)return null;const n=parseFloat(String(raw).replace(",","."));
  let p=null;if(!["USP-SP","SES-DF","SUS-BA","UFRJ","UNIFESP"].includes(k)&&!isNaN(n)){p=n<=10?n*10:(n<=100?n:n/10);p=Math.round(p);}
  return {banca:k,esp:ref,ano:yr,raw,pct:p,esc:NCE_SC[k]||""};}
function vRes(i){
  const r=S.sims[+i];if(!r)return '<div class="empty">Resultado não encontrado.</div>';
  const pct=Math.round(r.ok/r.total*100);const items=AREAS.filter(a=>r.by[a]&&r.by[a].t).map(a=>({label:a,short:a.split(" ")[0].replace("Ginecologia","GO").replace("Medicina","Preventiva"),value:Math.round(r.by[a].o/r.by[a].t*100),color:AREA_COLOR[a]}));
  const pos=Math.max(1,Math.round(320*(1-pct/100*0.95)));
  return (r.kind==="lista"?'<a href="#questoes" class="sub">← Questões</a>':'<a href="#simulados" class="sub">← Simulados</a>')+'<div class="head" style="margin-top:8px"><div><h1>Resultado: '+esc(r.nome)+'</h1><p class="sub">'+r.dt+(r.secs?' · '+Math.round(r.secs/60)+' min':'')+'</p></div>'+(r.kind==="lista"&&/^Treino (do dia|extra)/.test(r.nome||"")&&r.dt===new Date().toLocaleDateString("pt-BR")?'<button class="btn dark" data-act="plan-go">Fazer mais questões novas</button>':'')+'</div>'+
  '<div class="grid g3" style="margin-bottom:16px"><div class="card" style="display:flex;gap:16px;align-items:center">'+donut(pct)+'<div><h2>'+r.ok+' de '+r.total+'</h2><p class="sub">acertos</p></div></div>'+
  (()=>{const e=espOf()||"Clínica Médica";const bs=[...new Set(r.qs.map(id=>(qById(id)||{}).banca).filter(Boolean))];let refs=[];
     if(bs.length===1){const x=refCorte(bs[0],e);if(x)refs=[x];}else{refs=((S.user&&S.user.bancas)||[]).map(b=>refCorte(b,e)).filter(x=>x&&x.pct!=null);}
     const ps=refs.filter(x=>x.pct!=null).map(x=>x.pct).sort((a,b)=>a-b);
     if(!refs.length)return '<div class="card kpi"><div class="ic">'+ic("trophy")+'</div><div class="v">—</div><div class="l">Sem nota de corte publicada para comparar</div></div>';
     if(!ps.length){const x=refs[0];return '<div class="card kpi"><div class="ic">'+ic("trophy")+'</div><div class="v" style="font-size:22px">'+esc(x.raw)+'</div><div class="l">Nota de corte '+esc(x.esp)+' · '+esc(x.banca)+' '+x.ano+' ('+esc(x.esc)+')</div></div>';}
     const ref=ps[Math.floor(ps.length/2)];const lab=refs.length===1?'Quem passou em '+esc(refs[0].esp)+' · '+esc(refs[0].banca)+' '+refs[0].ano:'Quem passou nas suas bancas ('+(ps[0]===ps[ps.length-1]?ps[0]+'%':ps[0]+'–'+ps[ps.length-1]+'%')+')';
     return '<div class="card kpi"><div class="ic">'+ic("trophy")+'</div><div class="v">≈'+ref+'%</div><div class="l">'+lab+'</div></div>';})()+
  '<div class="card kpi"><div class="ic">'+ic("x")+'</div><div class="v">'+(r.total-r.ok)+'</div><div class="l">Erros, já no seu caderno</div></div></div>'+
  (()=>{const e=espOf()||"Clínica Médica";const bs=[...new Set(r.qs.map(id=>(qById(id)||{}).banca).filter(Boolean))];const refs=(bs.length===1?[refCorte(bs[0],e)]:((S.user&&S.user.bancas)||[]).map(b=>refCorte(b,e))).filter(x=>x&&x.pct!=null);if(!refs.length)return '';
     if(r.total<MIN_CHANCE)return '<div class="card" style="margin-bottom:16px"><p style="margin:0"><b>Questões respondidas insuficientes pra comparar com a nota de corte.</b> Este simulado teve '+r.total+' questões; a comparação só aparece a partir de '+MIN_CHANCE+'.</p></div>';const ps=refs.map(x=>x.pct).sort((a,b)=>a-b);const ref=ps[Math.floor(ps.length/2)];const d=pct-ref;
     const msg=d>=0?'<b>Você está na faixa de aprovação.</b> Seu acerto ('+pct+'%) já chega na nota de quem passou.':(d>=-10?'<b>Você está perto.</b> Faltam cerca de '+(-d)+' pontos para a faixa de quem passou. É a distância que mais se fecha revisando os erros.':'<b>Ainda abaixo da faixa de aprovação, e isso é normal no começo.</b> Prova de residência é difícil para todo mundo: quem passa costuma errar bastante também. Use o Caderno de Erros e os simulados em níveis para subir aos poucos.');
     return '<div class="card" style="margin-bottom:16px"><p style="margin:0">'+msg+'</p><p class="sub" style="margin:8px 0 0;font-size:13px">Comparação com a nota de corte publicada'+(refs.length===1?' ('+esc(refs[0].esp)+', '+esc(refs[0].banca)+' '+refs[0].ano+': '+esc(refs[0].raw)+' em escala '+esc(refs[0].esc)+')':' das suas bancas')+'. A nota de corte é a nota final do último aprovado e em algumas bancas soma outras etapas, então é uma referência aproximada.</p></div>';})()+(()=>{const n=r.qs.filter(id=>{const x=S.ans[id];return x&&x.ok&&x.chute;}).length;return n?'<div class="card" style="margin-bottom:16px;border-color:#E0A100;background:#FFFBEF"><p style="margin:0"><b>Você acertou '+n+' questão'+(n>1?'ões':'')+' no chute.</b> Conta'+(n>1?'m':'')+' na sua nota, mas o tema já foi pro <a href="#erros">Caderno de Erros</a> pra você revisar.</p></div>':'';})()+'<div class="card chart" style="margin-bottom:16px"><h2>Nota por área</h2>'+barChart(items,{max:100,unit:"%",label:"Nota por área"})+'</div>'+
  '<div class="card"><h2>Gabarito comentado</h2><p class="sub" style="margin:0 0 8px;font-size:13px">Toque no número pra ir direto na questão.</p><div class="qnav resmap">'+r.qs.filter(id=>qById(id)).map((id,k)=>{const ok=isOk(qById(id),r.ans[id]);return '<button class="'+(ok?'rok':'rbad')+'" data-act="res-jump" data-i="'+k+'" aria-label="Questão '+(k+1)+(ok?' certa':' errada')+'">'+(k+1)+'</button>';}).join("")+'</div>'+r.qs.filter(id=>qById(id)).map((id,k)=>{const q=qById(id);const a=r.ans[id];const ok=isOk(q,a);return '<details id="rq'+k+'" style="border-top:1px solid var(--line);padding:12px 0;scroll-margin-top:76px"'+(qview.tutorId===id?' open':'')+'><summary style="cursor:pointer;display:flex;gap:10px;align-items:center"><span class="tag '+(ok?"ok":"bad")+'">'+(k+1)+' · '+(ok?"Certa":"Errada")+'</span>'+(ok&&S.ans[id]&&S.ans[id].chute?'<span class="tag warn">No chute</span>':'')+'<span>'+esc(q.tema)+'</span><span class="sub">Sua: '+(a!=null?L[a]:"—")+' · Gabarito: '+L[q.c]+'</span></summary>'+(ok&&S.ans[id]&&S.ans[id].ok?'<div class="row" style="gap:8px;align-items:center;margin-top:10px">'+chuteBtn(q)+'</div>':'')+(!ok?motBox(q)+conceptBox(q):'')+revBlock(q,a)+tutorBox(q)+'</details>';}).join("")+'</div>';
}

function vCalendario(){
  const u=S.user;const mine=u.bancas||[];const px=proxProva(mine);
  const ord=BANCAS.slice().sort((a,b)=>{const ma=mine.includes(a)?0:1,mb=mine.includes(b)?0:1;if(ma!==mb)return ma-mb;const ca=CALEND[a],cb=CALEND[b];const h=hojeISO();const ka=ca?(ca[3]>=h?"0"+ca[3]:"1"+ca[3]):"2",kb=cb?(cb[3]>=h?"0"+cb[3]:"1"+cb[3]):"2";return ka<kb?-1:ka>kb?1:0;});
  return '<div class="head"><div><h1>Calendário de Provas</h1><p class="sub">Inscrição e prova das residências com entrada em 2027. Suas bancas aparecem primeiro.</p></div></div>'+
  (px?'<div class="card hero" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center"><div><div class="sub" style="text-transform:uppercase;letter-spacing:.1em;font-size:12px;font-weight:600">Sua próxima prova</div><h2 style="color:#fff;margin-top:4px">'+esc(px[0])+' · '+isoBR(px[1][3])+'</h2></div><div style="text-align:right"><div class="count">'+Math.max(daysTo(px[1][3]),0)+'</div><div class="sub">dias</div></div></div></div>':(mine.length?'<div class="note" style="margin-bottom:12px">Nenhuma prova futura entre as suas bancas. Atualize suas bancas no <a href="#perfil">perfil</a>.</div>':''))+
  '<div class="note" style="margin-bottom:12px">'+esc(CAL_FONTE)+' Toque em <b>Agenda</b> pra salvar a prova no calendário do seu celular, com aviso 7 dias antes.</div>'+
  '<div class="card"><div class="tbl-wrap"><table class="t"><thead><tr><th>Instituição</th><th>Inscrições</th><th>Prova</th><th>Status</th><th></th></tr></thead><tbody>'+
  ord.map(b=>{const c=CALEND[b];const st=calStatus(b);const my=mine.includes(b);return '<tr><td><b>'+esc(b)+'</b>'+(my?' <span class="tag">sua prova</span>':'')+(c&&c[4]?'<div class="sub" style="font-size:12px">'+esc(c[4])+'</div>':'')+'</td><td>'+(c?esc(c[0]):'<span class="sub">a confirmar</span>')+'</td><td>'+(c?'<b>'+isoBR(c[3])+'</b>':'<span class="sub">a confirmar</span>')+'</td><td><span class="tag '+st.cl+'">'+st.t+'</span></td><td>'+(c&&c[3]>=hojeISO()?'<button class="btn sm '+(my?'':'ghost')+'" data-act="ics" data-v="'+esc(b)+'">Agenda</button>':'')+'</td></tr>';}).join("")+'</tbody></table></div></div>';
}

function buildPlan(){
  const u=S.user;const s=stats();const d=daysTo(provaData(u));const weeks=Math.max(1,Math.min(12,d!=null&&d>0?Math.ceil(d/7):8));
  const weight={};const _e=espOf(),_m=_e?ESP_MAP[_e]:null;AREAS.forEach(a=>{const b=s.by[a];const acc=b.t?b.o/b.t:0.5;weight[a]=(1+(1-acc))*(_m&&_m.base.includes(a)?1.8:1);});
  const tw=AREAS.reduce((x,a)=>x+weight[a],0);
  const F=temaFreq((u.bancas||[]).map(bancaQ));const temasPorArea={};AREAS.forEach(a=>{temasPorArea[a]=Object.entries(F).filter(([,v])=>v.area===a).sort((x,y)=>{const sx=s.byTema[x[0]],sy=s.byTema[y[0]];const px=sx&&sx.t?sx.o/sx.t:0.6,py=sy&&sy.t?sy.o/sy.t:0.6;const bx=_m&&_m.kw&&_m.kw.test(x[0])?3:1,by=_m&&_m.kw&&_m.kw.test(y[0])?3:1;return (y[1].n*(1.6-py)*by)-(x[1].n*(1.6-px)*bx);}).map(([t,v])=>({t,n:v.n}));if(!temasPorArea[a].length)temasPorArea[a]=[{t:"Revisão geral",n:0}];});
  const plan=[];for(let w=0;w<weeks;w++){const items=AREAS.map(a=>{const h=Math.max(1,Math.round(u.horas*weight[a]/tw));const ts=temasPorArea[a];const t1=ts[(w*2)%ts.length],t2=ts[(w*2+1)%ts.length];return {area:a,h,tema:t1.t+(t2&&t2.t!==t1.t?" · "+t2.t:""),n:t1.n+(t2&&t2.t!==t1.t?t2.n:0)};});
    plan.push({w:w+1,items,rev:w%2===1,sim:w%2===1});}
  return {weeks,plan,weight,tw};
}
function vCronograma(){
  const u=S.user;const P=buildPlan();
  return '<div class="head"><div><h1>Meu Cronograma</h1><p class="sub">Montado automaticamente com a data da sua prova, suas '+u.horas+'h por semana (cerca de '+(Math.round(u.horas/diasEst(u).length*10)/10)+'h por dia, '+diasEst(u).length+' dias por semana), os temas que mais caem em '+esc((u.bancas||[]).join(", ")||"todas as bancas")+' e o seu desempenho. Temas que mais caem e em que você mais erra vêm primeiro.</p></div><a class="btn ghost" href="#perfil">Ajustar horas e data</a></div>'+
  '<div class="card chart" style="margin-bottom:16px"><h2>Divisão das suas horas por área</h2>'+barChart(AREAS.map(a=>({label:a,short:a.split(" ")[0].replace("Ginecologia","GO").replace("Medicina","Preventiva"),value:Math.max(1,Math.round(u.horas*P.weight[a]/P.tw)),color:AREA_COLOR[a]})),{unit:"h",label:"Horas por área"})+'</div>'+
  P.plan.map(p=>'<div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between;align-items:center"><h2>Semana '+p.w+'</h2>'+(p.sim?'<span class="tag">Inclui simulado</span>':'')+'</div><div class="tbl-wrap"><table class="t" style="margin-top:8px"><tbody>'+
   p.items.map((it,k)=>{const key=p.w+"_"+k;const done=S.plan.done[key];return '<tr><td style="width:44px"><input type="checkbox" aria-label="Marcar como feito" data-act="plan-done" data-k="'+key+'" '+(done?"checked":"")+' style="width:20px;height:20px"></td><td><b style="color:'+AREA_COLOR[it.area]+'">'+esc(it.area)+'</b><br><span class="sub">'+esc(it.tema)+(it.n?' <span class="tag gray" style="font-size:11px">caiu '+it.n+'x nas suas bancas</span>':'')+'</span></td><td>'+it.h+'h</td><td>'+Math.round(it.h*6)+' questões</td></tr>';}).join("")+
   (p.rev?'<tr><td></td><td><b>Revisão</b><br><span class="sub">Caderno de erros + flashcards</span></td><td>—</td><td>—</td></tr>':'')+'</tbody></table></div></div>').join("");
}

function vDesempenho(){
  const s=stats();const areaItems=AREAS.map(a=>({label:a,short:a.split(" ")[0].replace("Ginecologia","GO").replace("Medicina","Preventiva"),value:s.by[a].t?Math.round(s.by[a].o/s.by[a].t*100):0,color:AREA_COLOR[a]}));
  const temas=Object.entries(s.byTema).sort((a,b)=>a[1].o/a[1].t-b[1].o/b[1].t);
  return '<div class="head"><div><h1>Desempenho</h1><p class="sub">Seu aproveitamento por área, por tema, por banca e nos simulados.</p></div></div>'+vChance()+bibStatsCard()+painelHTML()+stCard()+stMaterias()+
  (s.tot?'<div class="grid g2" style="margin-bottom:16px"><div class="card chart"><h2>Acerto por área</h2>'+barChart(areaItems,{max:100,unit:"%",label:"Acerto por área"})+'</div><div class="card chart"><h2>Questões feitas por área</h2>'+barChart(AREAS.map(a=>({label:a,short:a.split(" ")[0].replace("Ginecologia","GO").replace("Medicina","Preventiva"),value:s.by[a].t,color:AREA_COLOR[a]})),{label:"Questões por área"})+'</div></div>'+
  motCard()+'<div class="card"><h2>Por tema</h2><div class="tbl-wrap"><table class="t" style="margin-top:8px"><thead><tr><th>Tema</th><th>Área</th><th>Feitas</th><th style="width:40%">Acerto</th></tr></thead><tbody>'+temas.map(([t,v])=>{const p=Math.round(v.o/v.t*100);return '<tr><td><b>'+esc(t)+'</b></td><td class="sub">'+esc(v.area)+'</td><td>'+v.t+'</td><td><div class="row" style="align-items:center;gap:10px;flex-wrap:nowrap"><div class="bar-h" style="flex:1"><i style="width:'+p+'%;background:'+(p<60?"var(--bad)":"var(--teal)")+'"></i></div><b>'+p+'%</b></div></td></tr>';}).join("")+'</tbody></table></div></div>':'<div class="empty">Resolva questões ou faça um simulado pra ver seu desempenho. <br><a href="#questoes">Ir para o banco de questões</a></div>');
}

function revBlock(q,a){
  const ab=q.tipo==="aberta";let alts="";
  if(!ab&&q.a&&q.a.length){alts=q.a.map((t,i)=>{const cor=q.ok?q.ok.includes(i):i===q.c;const mine=a===i;const bg=cor?"#e7f6ee":(mine?"#fdecec":"#fff");const bd=cor?"#2f9e6a":(mine?"#d9534f":"var(--line)");
    return '<div style="display:flex;gap:10px;align-items:flex-start;border:1px solid '+bd+';background:'+bg+';border-radius:10px;padding:8px 12px;margin-top:6px"><b style="min-width:18px">'+L[i]+'</b><div style="flex:1">'+(q.aimg&&q.aimg[i]?'<img src="'+q.aimg[i]+'" alt="Alternativa '+L[i]+'" loading="lazy" style="max-width:100%;max-height:220px;border-radius:6px" data-act="zoom" data-src="'+q.aimg[i]+'">':esc(t))+(cor?' <span class="tag ok" style="font-size:11px">Correta</span>':'')+(mine&&!cor?' <span class="tag bad" style="font-size:11px">Sua resposta</span>':'')+(mine&&cor?' <span class="tag ok" style="font-size:11px">Sua resposta</span>':'')+'</div></div>';}).join("");}
  const r=S.ans[q.id];
  return noteView(q)+'<div style="margin-top:10px"><p style="margin:0 0 6px">'+esc(q.e)+'</p>'+qFigs(q)+alts+
   (ab?'<div class="coment" style="margin-top:10px"><b>Resposta esperada:</b> '+esc(q.resp||"")+'</div>':'')+
   '<div class="coment" style="margin-top:12px">'+(q.anul?'<span class="tag warn">Questão anulada</span> ':'')+'<b>Comentário</b>'+comFull(q,(q.tab&&q.tab.length?'<div class="resumo"><table><thead><tr>'+q.tab[0].map(h=>'<th>'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+q.tab.slice(1).map(x=>'<tr>'+x.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>':''))+

   (q.tut?'<div class="tutor"><b>Tutor MedRise:</b> '+esc(q.tut)+'</div>':'')+'</div></div>';
}
let errF="pend";
function errRev(q){const t=(S.rvq||{})[q.id];const r=S.ans[q.id]||{};return !!t&&t>=(r.ts||0);}
function vErros(emb){
  const errs=Object.entries(S.ans).filter(([,r])=>!r.ok||r.chute).map(([id])=>qById(id)).filter(Boolean);
  const by={};errs.forEach(q=>{(by[q.tema]=by[q.tema]||[]).push(q);});
  const head=emb?'':'<div class="head"><div><h1>Caderno de Erros</h1><p class="sub">Toda questão que você erra, no banco ou em simulado, vem pra cá, agrupada por tema. As que você acertou no chute também.</p></div></div>';
  if(!errs.length)return head+'<div class="empty">Nenhum erro por enquanto.</div>';
  const nRev=errs.filter(errRev).length,nPen=errs.length-nRev;
  const vis=errs.filter(q=>errF==="all"||(errF==="rev")===errRev(q));
  Object.keys(by).forEach(k=>delete by[k]);vis.forEach(q=>{(by[q.tema]=by[q.tema]||[]).push(q);});
  const nT=Object.keys(by).length;
  const fil='<div class="chips err-fil">'+[["pend","Pra revisar ("+nPen+")"],["rev","Revisadas ("+nRev+")"],["all","Todas ("+errs.length+")"]].map(([k,l])=>'<button class="chip'+(errF===k?' on':'')+'" data-act="err-f" data-v="'+k+'">'+l+'</button>').join("")+'</div>';
  const prog='<div class="err-prog"><div style="width:'+Math.round(nRev/errs.length*100)+'%"></div></div>';
  const bar='<div class="err-top"><div style="flex:1;min-width:220px"><span class="sub"><b style="color:var(--ink,#06343F)">'+nRev+' de '+errs.length+' revisadas</b>'+(nPen?' · faltam '+nPen:' · tudo revisado 🎉')+'</span>'+prog+'</div><button class="btn" data-act="redo-errs">Refazer todas</button></div>'+fil;
  if(!vis.length)return head+bar+'<div class="empty">'+(errF==="pend"?'Nada pendente: você já revisou todas as questões erradas. 👏':'Nenhuma questão revisada ainda. Abra uma questão pra ver o comentário e ela fica marcada como revisada.')+'</div>';
  const groups=Object.entries(by).sort((a,b)=>b[1].length-a[1].length).map(([t,qs])=>'<div class="card err-grp"><div class="err-gh"><h2>'+esc(t)+'</h2><span class="tag bad">'+qs.length+'</span></div>'+qs.map(q=>{const r=S.ans[q.id]||{};const ab=q.tipo==="aberta";
    const st=r.ok&&r.chute?'<span class="tag warn">Acertou no chute</span>':(r.mot?'<span class="tag gray">'+esc((MOT.find(m=>m[0]===r.mot)||["",""])[1])+'</span>':'');
    const ans=ab?'<span class="tag gray">Resposta aberta</span>':'<span class="tag bad">Sua: '+(r.ch!=null&&r.ch>=0?L[r.ch]:'—')+'</span><span class="tag ok">Gabarito: '+corrL(q)+'</span>';
    const rv=errRev(q);
    return '<details class="err-it'+(rv?' rev':'')+'" data-id="'+q.id+'"><summary><span class="err-ck" title="'+(rv?'Revisada':'Pra revisar')+'">'+(rv?'✓':'')+'</span><div class="err-sum"><div class="err-meta"><span class="tag gray">'+esc(q.banca+' '+q.ano)+'</span>'+ans+st+(rv?'<span class="tag ok err-rvtag">Revisada</span>':'')+'</div><p class="err-tx">'+esc(q.e)+'</p></div><span class="err-chev" aria-hidden="true">›</span></summary><div class="err-body">'+motBox(q)+revBlock(q,r.ch)+'<div class="err-foot"><span class="sub" style="font-size:13px">✓ Marcada como revisada</span><button class="btn ghost" data-act="err-unrev" data-v="'+q.id+'">Desmarcar</button></div></div></details>';}).join("")+'</div>').join("");
  return head+bar+motCard(true)+groups;
}
function vSalvos(){
  const qs=S.saved.map(qById).filter(Boolean);
  return '<div class="head"><div><h1>Salvos e Grifos</h1><p class="sub">Questões que você salvou e trechos grifados ou anotados nos dossiês.</p></div></div>'+
  '<div class="grid g2"><div class="card"><h2>Questões salvas</h2>'+(qs.length?qs.map(q=>'<div style="border-top:1px solid var(--line);padding:10px 0;margin-top:8px"><span class="tag gray">'+esc(q.tema)+'</span><p style="margin:6px 0 0">'+esc(q.e.slice(0,130))+'…</p></div>').join(""):'<p class="sub">Nenhuma questão salva.</p>')+'</div>'+
  '<div class="card"><h2>Grifos e notas</h2>'+(S.notes.length?S.notes.slice().reverse().map(n=>'<div style="border-top:1px solid var(--line);padding:10px 0;margin-top:8px"><mark class="'+n.c+'">'+esc(n.txt)+'</mark>'+(n.nota?'<p class="sub" style="margin:6px 0 0">Nota: '+esc(n.nota)+'</p>':'')+'<p class="sub" style="margin:4px 0 0;font-size:12px">'+esc(n.doss)+'</p></div>').join(""):'<p class="sub">Selecione um trecho em qualquer dossiê pra grifar.</p>')+'</div></div>';
}
function dueCards(){const now=Date.now();return Q.filter(q=>{const c=S.cards[q.id];return !c||c.due<=now;});}
function vFlash(){
  const due=dueCards();if(flash.i>=due.length)flash.i=0;const q=due[flash.i];
  return '<div class="head"><div><h1>Flashcards</h1><p class="sub">Revisão espaçada: o que você acha difícil volta antes, o que é fácil volta depois.</p></div><span class="tag">'+due.length+' pra revisar hoje</span></div>'+
  (q?'<div class="card flash" data-act="flip" role="button" tabindex="0">'+(flash.flip?'<div><div class="sub" style="font-size:13px;margin-bottom:8px">Resposta</div><b>'+esc(altTxt(q,q.c))+'</b><p class="sub" style="font-size:15px;margin-top:10px">'+esc(q.com)+'</p></div>':'<div><div class="sub" style="font-size:13px;margin-bottom:8px">'+esc(q.tema)+' · toque pra virar</div>'+esc(q.e)+'</div>')+'</div>'+
  (flash.flip?'<div class="row" style="justify-content:center;margin-top:14px"><button class="btn ghost" data-act="card" data-v="1">Errei (amanhã)</button><button class="btn ghost" data-act="card" data-v="3">Difícil (3 dias)</button><button class="btn" data-act="card" data-v="7">Fácil (7 dias)</button></div>':''):'<div class="empty">Tudo revisado por hoje.</div>');
}
function vRanking(){
  if(sbUser){if(!rk.data&&!rk.loading)loadRanking();const s=stats();const D=rk.data||[];const eu=D.find(x=>x.eu);
    return '<div class="head"><div><h1>Ranking</h1><p class="sub">Ranking real dos alunos MedRise pela melhor nota em simulados (10 questões ou mais). Anônimo: ninguém vê seu nome.</p></div></div>'+
    '<div class="grid g3" style="margin-bottom:16px"><div class="card kpi"><div class="ic">'+ic("trophy")+'</div><div class="v">'+(eu?eu.pos+"º":"—")+'</div><div class="l">Sua posição</div></div><div class="card kpi"><div class="ic">'+ic("chart")+'</div><div class="v">'+(eu?Math.round(eu.pct)+"%":"—")+'</div><div class="l">Sua melhor nota</div></div><div class="card kpi"><div class="ic">'+ic("users")+'</div><div class="v">'+D.length+'</div><div class="l">Alunos no ranking</div></div></div>'+
    '<div class="card">'+(rk.loading?'<p class="sub">Carregando…</p>':rk.err?'<p class="sub">'+esc(rk.err)+'</p>':D.length?'<div class="tbl-wrap"><table class="t"><thead><tr><th>Posição</th><th>Aluno</th><th>Melhor nota</th><th>Questões</th></tr></thead><tbody>'+D.map(r=>'<tr'+(r.eu?' style="background:#EFFAF8"':'')+'><td><b>'+r.pos+'º</b></td><td>'+(r.eu?'<b>Você</b>':esc(r.apelido))+'</td><td>'+Math.round(r.pct)+'%</td><td>'+r.total+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">Ninguém entrou no ranking ainda. Faça um simulado e seja o primeiro! <br><a href="#simulados">Ir para simulados</a></div>')+'</div>';}
  const s=stats();const me=rankPos();
  const rows=[];for(let i=0;i<10;i++)rows.push({p:i+1,n:"Aluno #"+(1000+i*37),pct:96-i*2,q:420-i*25});
  return '<div class="head"><div><h1>Ranking</h1><p class="sub">Anônimo: ninguém vê seu nome, só a posição.</p></div></div>'+
  '<div class="note" style="margin-bottom:12px">Ranking de demonstração. Com os alunos reais, ele é calculado pelos simulados e pelas questões resolvidas.</div>'+
  '<div class="grid g3" style="margin-bottom:16px"><div class="card kpi"><div class="ic">'+ic("trophy")+'</div><div class="v">'+(me?me+"º":"—")+'</div><div class="l">Sua posição</div></div><div class="card kpi"><div class="ic">'+ic("chart")+'</div><div class="v">'+s.pct+'%</div><div class="l">Seu aproveitamento</div></div><div class="card kpi"><div class="ic">'+ic("quiz")+'</div><div class="v">'+s.tot+'</div><div class="l">Questões feitas</div></div></div>'+
  '<div class="card"><div class="tbl-wrap"><table class="t"><thead><tr><th>Posição</th><th>Aluno</th><th>Aproveitamento</th><th>Questões</th></tr></thead><tbody>'+rows.map(r=>'<tr><td><b>'+r.p+'º</b></td><td>'+r.n+'</td><td>'+r.pct+'%</td><td>'+r.q+'</td></tr>').join("")+(me?'<tr style="background:#EFFAF8"><td><b>'+me+'º</b></td><td><b>Você</b></td><td>'+s.pct+'%</td><td>'+s.tot+'</td></tr>':'')+'</tbody></table></div></div>';
}
function vAvisos(){
  AVISOS.forEach(a=>{if(!S.read.includes(a.id))S.read.push(a.id);});save();
  return '<div class="head"><div><h1>Avisos</h1><p class="sub">Comunicados da equipe MedRise.</p></div></div>'+AVISOS.map(a=>'<div class="card" style="margin-bottom:12px"><div class="row" style="justify-content:space-between"><h2>'+esc(a.t)+'</h2><span class="sub">'+a.dt+'</span></div><p style="margin:8px 0 0">'+esc(a.d)+'</p></div>').join("");
}
function vPerfil(){
  const u=S.user;const list=ESP_ALL;const pq=PREQ(u.esp);
  return '<div class="head"><div><h1>Meu Perfil</h1><p class="sub">Tudo aqui personaliza a plataforma.</p></div></div>'+(sbUser?'<div class="card" style="max-width:720px;margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:center"><div><h2>Sua conta</h2><p class="sub" style="margin:2px 0 0">'+esc(sbUser.email||"")+' · progresso salvo na nuvem</p></div><button class="btn ghost" data-act="logout">Sair da conta</button></div></div>':(sb?'<div class="card" style="max-width:720px;margin-bottom:16px"><h2>Salve seu progresso</h2><p class="sub" style="margin:2px 0 10px">Você está usando sem conta: o progresso fica só neste aparelho.</p><a class="btn" href="#entrar">Entrar ou criar conta</a></div>':''))+'<div class="card" style="max-width:720px;margin-bottom:16px"><h2>MedRise no celular</h2><p class="sub" style="margin:4px 0 12px">Instale como app (sem loja de aplicativos) e baixe as questões pra estudar offline, no plantão ou sem sinal.</p><div class="row" style="gap:10px"><button class="btn" data-act="pwa-install">Instalar o app</button><button class="btn ghost" data-act="pwa-offline">Baixar para estudar offline</button></div></div><div class="card" style="max-width:720px"><div class="grid g2">'+
  '<label class="f">Nome<input type="text" id="p-nome" value="'+esc(u.nome)+'"></label>'+
  '<label class="f">Especialidade<select id="p-esp">'+list.map(e=>'<option '+((e==="Outra"?!list.includes(u.esp):u.esp===e)?"selected":"")+'>'+esc(e)+'</option>').join("")+'</select><input type="text" id="p-espx" placeholder="Qual especialidade?" value="'+(list.includes(u.esp)?"":esc(u.esp))+'" style="margin-top:8px;'+(list.includes(u.esp)?"display:none":"")+'"></label>'+
  '<label class="f" id="p-tipo-w" style="'+(pq?"":"display:none")+'">Momento<select id="p-tipo"><option value="R1" '+(u.tipo!=="R+"?"selected":"")+'>Vou prestar o acesso direto do pré-requisito</option><option value="R+" '+(u.tipo==="R+"?"selected":"")+'>Já fiz o pré-requisito</option></select></label>'+
  '<label class="f">Data da prova<input type="date" id="p-data" value="'+u.data+'"></label>'+
  '<label class="f">Horas por semana<input type="number" id="p-horas" min="2" max="80" value="'+u.horas+'"></label></div>'+
  '<div style="margin-top:16px"><div class="f" style="font-size:13px;font-weight:600;color:var(--ink2)">Dias da semana que vou estudar</div>'+diasChips(diasEst(u),"p-dia")+'<p class="sub" style="font-size:12px;margin:6px 0 0">'+diasEst(u).length+' dia'+(diasEst(u).length>1?'s':'')+' por semana · cerca de '+(Math.round(u.horas/diasEst(u).length*10)/10)+'h por dia de estudo. Muda na hora, sem precisar salvar.</p></div>'+
  '<div style="margin-top:16px"><div class="f" style="margin-bottom:8px;font-size:13px;font-weight:600;color:var(--ink2)">Provas que vou fazer</div><div class="chips">'+BANCAS.map(b=>'<button class="chip '+(u.bancas.includes(b)?"on":"")+'" data-act="p-banca" data-v="'+b+'">'+b+'</button>').join("")+'</div></div>'+
  '<div class="row" style="margin-top:20px;justify-content:space-between"><button class="btn" data-act="p-save">Salvar</button><button class="btn ghost" data-act="reset">Apagar meus dados e recomeçar</button></div><div class="row" style="margin-top:16px;gap:14px;font-size:13px"><button class="btn ghost sm" data-act="dark">'+(isDark()?'☀️ Modo claro':'🌙 Modo escuro')+'</button><a href="#termos">Termos de Uso</a><a href="#privacidade">Política de Privacidade</a></div></div>';
}


/* ================= LANDING ================= */
const IMG={hero:"img/medrise-medico.webp",estudo:"img/medrise-hero.webp"};
const INST=[["img/inst/00.png", "ENAMED"], ["img/inst/01.png", "ENARE"], ["img/inst/02.png", "AMRIGS"], ["img/inst/03.png", "Santa Casa Campo Grande"], ["img/inst/04.png", "Medicina USP"], ["img/inst/05.png", "UNIFESP"], ["img/inst/06.png", "HC USP Ribeirão"], ["img/inst/07.png", "UFRJ"], ["img/inst/08.png", "Santa Casa BH"], ["img/inst/09.png", "Revalida"], ["img/inst/10.png", "AMP"], ["img/inst/11.png", "FAMERP"], ["img/inst/12.png", "HCPA"], ["img/inst/13.png", "HOB"], ["img/inst/14.png", "IAMSPE"], ["img/inst/15.png", "Associação de Apoio à Residência Médica"], ["img/inst/16.png", "Santa Casa São José dos Campos"], ["img/inst/17.png", "SUS SES-GO"], ["img/inst/18.png", "SES Bahia"], ["img/inst/19.png", "UEPA"], ["img/inst/20.png", "UNITAU"], ["img/inst/21.png", "Hospital Sabará"], ["img/inst/22.png", "Santa Casa Limeira"], ["img/inst/23.png", "Santa Casa SP"], ["img/inst/24.png", "SES Pernambuco"], ["img/inst/25.png", "UEL"], ["img/inst/26.png", "UERJ"], ["img/inst/27.png", "UNESP"], ["img/inst/28.png", "FMABC"], ["img/inst/29.png", "Hospital Israelita Albert Einstein"], ["img/inst/30.png", "Pequeno Príncipe"], ["img/inst/31.png", "IDOR"], ["img/inst/33.png", "UEM"], ["img/inst/34.png", "UFCSPA"], ["img/inst/35.png", "CEREM AM"], ["img/inst/36.png", "FAMEMA"], ["img/inst/37.png", "Faculdade de Medicina de Jundiaí"], ["img/inst/38.png", "Hospital Alemão Oswaldo Cruz"], ["img/inst/39.png", "Hospital Sírio-Libanês"], ["img/inst/40.png", "CEREM-GO"], ["img/inst/41.png", "PUCPR"], ["img/inst/42.png", "Santa Casa Ribeirão Preto"], ["img/inst/43.png", "SES-DF"], ["img/inst/44.png", "SMS São Paulo"]];
let demo={i:0,sel:{},show:{}};
const DEMO_Q=["en25-01","en25-17","en25-34"];
function chk(t){return '<li class="ck"><span class="ck-i">'+ic("ok")+'</span>'+t+'</li>';}
function sTitle(kicker,h,lead,center){return '<div class="'+(center?"lp-center":"")+'"><span class="kick">'+kicker+'</span><h2>'+h+'</h2>'+(lead?'<p class="lead">'+lead+'</p>':'')+'</div>';}
function demoBox(){
  const id=DEMO_Q[demo.i];const q=qById(id);const sel=demo.sel[id];const show=demo.show[id];
  const answered=Object.keys(demo.show).length;const ok=DEMO_Q.filter(x=>demo.show[x]&&demo.sel[x]===qById(x).c).length;
  const alts=q.a.map((t,i)=>{let cl="alt";if(show){if(isOk(q,i))cl+=" right";else if(i===sel)cl+=" wrong";}else if(sel===i)cl+=" sel";return '<button class="'+cl+'" data-act="demo-pick" data-i="'+i+'"><span class="lt">'+L[i]+'</span><span>'+esc(t)+'</span></button>';}).join("");
  return '<div class="demo"><div class="demo-top"><div class="row" style="gap:10px;align-items:center">'+LOGO.replace('width="34" height="34"','width="22" height="22"')+'<b>MedRise · Demonstração</b><span class="tag gray">Sem login</span></div><div class="row" style="gap:6px">'+DEMO_Q.map((x,k)=>'<button class="dq '+(k===demo.i?"cur":(demo.show[x]?(demo.sel[x]===qById(x).c?"okk":"bad"):""))+'" data-act="demo-go" data-i="'+k+'" aria-label="Questão '+(k+1)+'">'+(k+1)+'</button>').join("")+'</div></div>'+
   '<div style="padding:18px"><div class="row" style="gap:8px"><span class="tag" style="background:'+AREA_COLOR[q.area]+'1A;color:'+AREA_COLOR[q.area]+'">'+esc(q.esp||q.area)+'</span><span class="tag gray">'+esc(q.tema)+'</span></div><p class="q-enun" style="font-size:15px">'+esc(q.e)+'</p>'+alts+(!show?demoPista(id):'')+
   (show?'<div class="coment" style="margin-top:10px"><b>'+(isOk(q,sel)?'Acertou!':'Resposta correta: '+corrL(q))+'</b>'+comFull(q,'')+'<div class="tutor"><b>Tutor MedRise:</b> '+esc(q.tut)+'</div></div>':'')+
   '<div class="row" style="justify-content:space-between;margin-top:12px;align-items:center"><span class="sub">'+(answered?ok+' de '+answered+' certas':'Escolha uma alternativa')+'</span>'+(!show?'<button class="btn" data-act="demo-answer" '+(sel==null?"disabled":"")+'>Responder</button>':(demo.i<DEMO_Q.length-1?'<button class="btn dark" data-act="demo-go" data-i="'+(demo.i+1)+'">Próxima questão</button>':'<a class="btn" data-act="goto" data-v="planos">Gostei, quero acesso</a>'))+'</div></div></div>';
}
function lpReveal(){try{if(!("IntersectionObserver" in window))return;const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target);}}),{threshold:.08});document.querySelectorAll(".lp .lp-band .lp-in").forEach(el=>{if(el.getBoundingClientRect().top>window.innerHeight){el.classList.add("lp-reveal");io.observe(el);}});}catch(e){}}
/*black-friday*/const BF_END=Date.parse("2026-12-01T23:59:59-03:00");const bfOn=()=>Date.now()<BF_END;
const BF_T=(()=>{let t=0;try{t=+localStorage.getItem("mr_bf_t0")||0;if(!t){t=Date.now();localStorage.setItem("mr_bf_t0",String(t));}}catch(e){t=Date.now();}return t+10*60e3;})();
function bfLeft(){const t=Math.max(0,BF_T-Date.now());const p=n=>String(n).padStart(2,"0");return p(Math.floor(t/6e4))+":"+p(Math.floor(t/1e3)%60);}
const bfCd=()=>'<b class="bf-cd">'+bfLeft()+'</b>';
setInterval(()=>{const l=bfLeft();document.querySelectorAll(".bf-cd").forEach(e=>{e.textContent=l;});if(!bfOn())document.querySelectorAll(".bf").forEach(e=>e.remove());},1000);
function vLanding(){
  /*landing-v2*//*metodo-lp*/
  const go=(id,l,cls)=>'<a class="'+(cls||"")+'" data-act="goto" data-v="'+id+'">'+l+'</a>';
  const nEsp=Object.keys(ESP_MAP).length;
  const buy=(st)=>'<a class="btn" '+(st?'style="'+st+'"':'')+' data-act="goto" data-v="planos">Comprar agora</a>';
  const lg=x=>'<span class="lg-card"><img src="'+x[0]+'" alt="'+esc(x[1])+'" loading="lazy"></span>';
  const metodo=[["plan","Seu plano de hoje","Todo dia o site diz o que estudar e quanto. O peso de cada tema na sua banca decide o assunto, e a data da prova decide a fase: cobertura, consolidação ou reta final. Atrasou? O que ficou pra trás é redistribuído nos dias seguintes."],["x","Caderno de erros por conceito","Errou ou chutou? O site mostra os conceitos que a questão cobra. Você marca Já sei ou Faltou, e só o que faltou vira flashcard. Cada conceito volta em 7, 30 e 90 dias, mais cedo perto da prova."],["layers","Questão-irmã na revisão","Na revisão você não decora a mesma questão: vem outra questão oficial que cobra o mesmo conceito, com outro caso. Acertou as 3 revisões, o conceito sai do caderno."],["book","Comentários que ensinam o tema","Cada comentário explica por que a certa é a certa e por que cada errada está errada, com a pegadinha da banca, a dica de ouro e tabela de revisão. A ideia é simples: quem leu não erra aquele tema de novo."]];
  const plans=[["Plano Mensal","Flexibilidade mês a mês","R$ 159","/mês","No cartão com renovação automática, ou PIX avulso (30 dias).",["Plataforma completa","7 dias pra testar sem risco","Cancele quando quiser","Sai por R$ 5,30 por dia"],false,"",MP_PUBLIC_KEY?"#assinar/mensal":"https://mpago.la/1Pn1RRh","R$ 247","-36%"],
    ["Plano Semestral","6 meses de acesso","R$ 699","/semestre","No cartão com renovação automática, ou PIX avulso (6 meses).",["Plataforma completa","Uma cobrança só a cada 6 meses","Sai por R$ 116,50 por mês"],true,"Economize R$ 255 em relação ao mensal",MP_PUBLIC_KEY?"#assinar/semestral":"https://mpago.la/1CQmAWK","R$ 954","-27%"]];
  const faq=[["Serve pra R1 e pra R+?","Sim. No cadastro você escolhe a especialidade. Se ela exige pré-requisito (como Cardiologia ou Cirurgia Plástica), o site pergunta se você ainda vai prestar o acesso direto ou se já fez o pré-requisito, e monta o conteúdo certo."],["Posso trocar de especialidade depois?","Pode. Troque no perfil e o conteúdo muda na hora, sem perder seu histórico."],["Quais provas tem no banco?","Provas oficiais das principais bancas do país, com gabarito definitivo. Novas provas entram conforme as bancas aplicam."],["De onde vêm as questões e os comentários?","As questões e os gabaritos são das provas oficiais de cada banca. Os comentários são escritos pela equipe MedRise com base nas diretrizes atuais. Achou algo errado? Toque em Reportar erro na questão que a gente corrige."],["Funciona no celular?","Sim, no celular, no tablet ou no computador. Dá pra instalar como app e estudar offline."],["Como recebo o acesso?","Logo depois da compra você cria sua conta, responde 4 perguntas e já começa a estudar."],["Posso pagar no PIX?",MP_PUBLIC_KEY?"Sim, como pagamento único: R$ 159 libera 30 dias e R$ 699 libera 6 meses, sem renovação automática. Quando acabar, é só pagar de novo e os dias somam. No cartão de crédito, o plano renova sozinho.":"Por enquanto não. A assinatura é paga no cartão de crédito ou débito, ou com saldo do Mercado Pago."],["Tenho garantia?","Sim. Se você não for aprovado na sua prova, devolvemos 100% do valor pago, conforme as regras dos Termos de Uso. E, como em toda compra online, você pode desistir em até 7 dias da compra e receber tudo de volta."]];
  const calDays=[];for(let d=1;d<=31;d++)calDays.push(d);
  const calEv={};Object.entries(CALEND).forEach(([b,c])=>{if(c[3].slice(0,7)==="2026-12"){const d=+c[3].slice(8);(calEv[d]=calEv[d]||[]).push(b);}});
  const menu=[["metodo","Método"],["comparativo","Comparativo"],["comentario-lp","Comentários"],["tutor-lp","Tutor IA"],["simulados-lp","Simulados"],["dossies","Dossiês"],["planos","Planos"],["esp-lp","Especialidade"],["desempenho-lp","Desempenho"],["recursos","E mais"],["faq","Dúvidas"]];
  return '<div class="lp">'+
  /* NAV */
  '<header class="lp-nav">'+(bfOn()?'<a class="bf bf-top" data-act="goto" data-v="planos"><span class="bf-dot"></span><b>BLACK FRIDAY</b><span class="bf-sep"></span><span>até 36% OFF</span><span class="bf-sep"></span><span class="bf-hs">termina em</span>'+bfCd()+'</a>':'')+'<div class="lp-in"><a class="lp-logo" data-act="goto" data-v="topo" aria-label="MedRise">'+LOGO_FULL(42)+'</a><nav class="lp-links">'+menu.slice(0,5).map(x=>go(x[0],x[1],x[0]==="planos"?"":"hide-s")).join("")+dkIcon()+'<a href="#entrar" class="btn ghost sm">Área do aluno</a>'+buy()+'<button class="burger" data-act="lp-menu" aria-label="Abrir menu">'+ic("menu")+'</button></nav></div><div class="lp-menu" id="lp-menu">'+menu.map(x=>'<a data-act="goto" data-v="'+x[0]+'">'+x[1]+'</a>').join("")+'<a href="#entrar">Área do aluno</a></div></header>'+
  /* HERO */
  '<section class="lp-hero" id="topo"><div class="lp-in"><div>'+'<span class="pill-k">'+ic("star")+'Preparatório para Residência · R1 e R+</span><h1 style="margin-top:16px">A gente organiza seu estudo. <em>Você só estuda o que cai.</em></h1>'+
   '<p class="lead">Diga sua banca e a data da prova: a MedRise monta o que você estuda todo dia, no tempo que você tem. Nada de montar cronograma, caçar prova ou perder hora com tema que não cai. Questões oficiais comentadas e um caderno de erros que traz de volta exatamente o que você errou.</p>'+
   '<div class="row">'+buy("background:var(--mint);color:var(--ink)")+go("planos","Ver os planos","btn ghost")+'</div>'+(bfOn()?'<div class="bf bf-hero"><span class="bf-dot"></span><span>Oferta de Black termina em</span>'+bfCd()+'</div>':'')+
   '<div class="lp-checks"><span>'+ic("shield")+'7 dias pra testar: não gostou, devolvemos 100%</span><span>'+ic("trophy")+'Não passou na prova? Devolvemos 100%</span><span>'+ic("check")+'Gabarito oficial das bancas</span><span>'+ic("phone")+'Celular e computador</span></div></div>'+
   '<div class="hero-media hx" aria-hidden="true"><img class="hx-photo" src="'+IMG.hero+'" width="760" height="570" fetchpriority="high" decoding="async" alt="Médica estudando para a prova de residência">'+
   '<div class="hx-card hx-q"><div class="hx-top"><span class="hx-dot"></span><span class="hx-dot"></span><span class="hx-dot"></span><span class="hx-tt">UERJ 2026 · Q42 · Clínica Médica</span></div>'+
   '<p class="hx-en">Homem de 58 anos, tabagista, com dispneia progressiva e baqueteamento digital. A TC mostra faveolamento subpleural basal. O diagnóstico mais provável é:</p>'+
   ['Sarcoidose','Fibrose pulmonar idiopática','Pneumonia em organização'].map((t,k)=>'<div class="hx-alt'+(k===1?' ok':'')+'"><b>'+'ABC'[k]+'</b>'+t+(k===1?'<span class="hx-ck">✓</span>':'')+'</div>').join("")+
   '<div class="hx-tags"><span>Dica de ouro</span><span>Pegadinha</span><span>Tabela</span></div></div>'+
   '<div class="hx-card hx-ai"><div class="hx-ai-h"><span class="hx-bot">IA</span><b>Tutor MedRise</b></div><p>Faveolamento basal + baqueteamento em idoso tabagista = padrão de PIU. Lembre: <i>"base e periferia"</i>.</p><div class="hx-typing"><i></i><i></i><i></i></div></div>'+
   '<div class="hx-card hx-gauge"><div class="hx-ring" style="--p:72"><span>72%</span></div><div><b>Chance de aprovação</b><small>UERJ · Clínica Médica</small></div></div>'+
   '<div class="hx-card hx-plan"><b>Plano de hoje</b><small>40 questões · 8 revisões</small><div class="hx-bar"><i></i></div></div>'+
  '</div></div></section>'+
  (()=>{const it=[["zap","A gente organiza, você só estuda"],["quiz","+150 mil questões"],["target","Adaptado à sua especialidade"],["plan","Plano diário pela sua banca"],["pen","Comentário completo em cada questão"],["layers","Revisão espaçada por conceito"],["timer","Simulados com cronômetro"],["book","Dossiê completo da banca"],["chart","Sua chance de aprovação"],["shield","Não passou? 100% de volta"]].map(x=>'<span>'+ic(x[0])+x[1]+'</span>').join("");return '<section class="lp-strip"><div class="strip-m"><div class="strip-t">'+it+it+'</div></div></section>';})()+
  /* PROBLEMA x MÉTODO */
  '<section class="lp-band"><div class="lp-in two"><div>'+sTitle("O problema","Estudar muito não é o mesmo que estudar certo","")+'<ul class="bad-list">'+["Estudam tudo igual, sem saber o que a banca cobra","Resolvem questões e esquecem o que erraram","Revisam a mesma questão até decorar a resposta","Perdem o fio quando atrasam o cronograma"].map(t=>'<li><span class="nope" style="flex:none">'+ic("no")+'</span>'+t+'</li>').join("")+'</ul></div>'+
   '<div class="sol"><span class="ic-c lg">'+ic("zap")+'</span><h3 style="font-size:20px;margin-top:14px;color:#fff">Testar-se fixa mais do que reler.</h3><p style="color:#CBE9E4">Num ensaio randomizado com 40 residentes de pediatria e medicina de emergência (Larsen, Butler e Roediger, <i>Medical Education</i>, 2009), quem fez testes repetidos com correção lembrou mais do conteúdo mais de 6 meses depois do que quem releu um resumo: <b style="color:#fff">39% contra 26%</b> de acerto na prova final. A MedRise foi montada em cima disso.</p></div></div></section>'+
'<section class="lp-band soft" id="tempo"><div class="lp-in">'+sTitle("Seu tempo vale ouro","A gente faz a parte chata. Você só senta e estuda.","Cada minuto organizando é um minuto a menos estudando. Por isso a MedRise organiza tudo por você, todo santo dia.",true)+'<div class="grid g2" style="margin-top:30px"><div class="card"><h3>Estudando sozinho</h3><ul class="bad-list">'+["Horas montando cronograma na planilha","Caçando prova antiga em PDF pela internet","Estudando tema que quase nunca cai na sua banca","Decidindo sozinho o que e quando revisar","Atrasou uma semana e o cronograma inteiro desmorona"].map(t=>'<li><span class="nope" style="flex:none">'+ic("no")+'</span>'+t+'</li>').join("")+'</ul></div>'+'<div class="card" style="border:2px solid #CDEFEA"><h3>Com a MedRise</h3><ul class="bad-list">'+["Plano do dia pronto assim que você abre o site","Provas oficiais da sua banca, comentadas, num lugar só","Só o que cai, pelo peso de cada tema na sua prova","A revisão chega sozinha, no dia certo","Atrasou? O site reorganiza os próximos dias pra você"].map(t=>'<li><span class="nope" style="flex:none;background:#E3F7F2;color:#0B7F7F">'+ic("check")+'</span>'+t+'</li>').join("")+'</ul></div></div></div></section>'+
  '<section class="lp-band" id="metodo"><div class="lp-in">'+sTitle("O método MedRise","Você estuda o que cai, entende o erro e revisa na hora certa","Você não perde tempo decidindo o que estudar: a MedRise decide por você, todo dia.",true)+
   '<div class="grid g2" style="margin-top:30px">'+metodo.map(x=>'<div class="card feat"><div class="ic">'+ic(x[0])+'</div><h3>'+x[1]+'</h3><p class="sub" style="margin:0">'+x[2]+'</p></div>').join("")+'</div></div></section>'+
  /* COMPARATIVO */
  '<section class="lp-band lp-cmp" id="comparativo"><div class="lp-in">'+sTitle("Compare","MedRise × plataformas tradicionais","Banco de questões todo mundo tem. A diferença está no que a plataforma faz com o seu estudo.",true)+
  '<div class="cmp-wrap"><table class="cmp"><thead><tr><th></th><th class="cmp-us">'+LOGO_FULL(30,true)+'</th><th>Plataformas tradicionais</th></tr></thead><tbody>'+
  [["Plano do dia montado pelo peso de cada tema na sua banca",1,0],["Tutor com IA em cada questão, quantas vezes quiser",1,0],["Pistas progressivas sem entregar a resposta",1,0],["Caderno de erros por conceito, com questão-irmã na revisão",1,0],["Dossiê completo de cada banca: o que mais cai, o que não cai, resumo por tema",1,2],["Chance de aprovação comparada com a nota de corte",1,0],["Correção de questão discursiva com IA",1,0],["Detector de chute: acertou na dúvida, volta pra revisão",1,0],["Ouvir questão e comentário em áudio",1,0],["Comentários completos: correta, erradas, pegadinha e dica de ouro",1,2],["Continua de onde parou em qualquer aparelho",1,2],["Não passou? Devolvemos 100% do valor",1,0]].map(r=>'<tr><td>'+r[0]+'</td><td class="cmp-us">'+(r[1]?'<span class="cmp-y">✓</span>':'<span class="cmp-n">✕</span>')+'</td><td>'+(r[2]===2?'<span class="cmp-p">às vezes</span>':r[2]?'<span class="cmp-y">✓</span>':'<span class="cmp-n">✕</span>')+'</td></tr>').join("")+
  '</tbody></table></div><div style="text-align:center;margin-top:24px">'+buy()+(bfOn()?'<p class="bf bf-mini">Até 36% OFF na Black · termina em '+bfCd()+'</p>':'')+'</div></div></section>'+
  /* COMENTARIO EXEMPLO */
  '<section class="lp-band soft" id="comentario-lp"><div class="lp-in two"><div>'+sTitle("Comentários que ensinam","Cada questão vira uma aula do tema","Quem erra é porque não sabe o assunto. Por isso o comentário MedRise não para no gabarito: explica o tema inteiro, pra você não errar de novo.")+
  '<ul class="ck-list">'+["Por que a alternativa certa está certa, com o raciocínio passo a passo","Por que cada alternativa errada está errada, uma por uma","A pegadinha que a banca costuma usar naquele tema","A dica de ouro pra levar pra prova","Tabelas de revisão com o que você precisa decorar"].map(chk).join("")+'</ul></div>'+
  '<div class="card com-mock"><div class="row" style="gap:6px;flex-wrap:wrap;margin-bottom:10px"><span class="tag">Pediatria</span><span class="tag warn">SUS-SP 2026 · Q17</span><span class="tag gray">Média</span></div>'+
  '<div class="cm-sec ok"><b>✓ Análise da alternativa correta</b><p>Lactente com sibilância recorrente e eczema: pelo Índice Preditivo de Asma, 1 critério maior já basta pra indicar risco alto. A conduta é iniciar corticoide inalatório…</p></div>'+
  '<div class="cm-sec bad"><b>✕ Por que as outras estão erradas</b><p><b>A)</b> Antibiótico não trata sibilância viral. <b>C)</b> Montelucaste não é a primeira escolha…</p></div>'+
  '<div class="cm-sec peg"><b>⚠️ Pegadinha de prova</b><p>A banca troca "1 critério maior" por "2 menores" pra confundir.</p></div>'+
  '<div class="cm-sec gold"><b>💡 Dica de ouro</b><p>Sibilou 3x antes dos 3 anos + eczema = pense em asma.</p></div>'+
  '<div class="tbl-wrap" style="margin-top:8px"><table><thead><tr><th>Índice Preditivo de Asma</th><th>Critérios</th></tr></thead><tbody><tr><td>Maiores</td><td>Pais com asma · dermatite atópica</td></tr><tr><td>Menores</td><td>Rinite · sibilância sem resfriado · eosinofilia ≥4%</td></tr></tbody></table></div></div></div></section>'+
  /* PARA QUEM */
  '<section class="lp-band" id="paraquem"><div class="lp-in">'+sTitle("Para quem é","Feita pra cada fase da sua jornada","",true)+'<div class="grid g4" style="margin-top:28px">'+[["user","Internato","Comece cedo: o plano distribui os temas até a data da prova, sem atropelo."],["plan","Recém-formado","Foco total no que cai na sua banca, com simulados no tempo real da prova."],["layers","R+ (com pré-requisito)","Escolheu Cardio, Plástica, Gastro? O site filtra o conteúdo da sua prova de especialidade."],["trophy","Quem já tentou","Descubra onde você erra, por quê, e pare de repetir os mesmos erros."]].map(x=>'<div class="card feat"><div class="ic">'+ic(x[0])+'</div><h3>'+x[1]+'</h3><p class="sub" style="margin:0">'+x[2]+'</p></div>').join("")+'</div></div></section>'+
  /* ESPECIALIDADE */
  '<section class="lp-band" id="esp-lp"><div class="lp-in two"><div>'+sTitle("Sua especialidade","Escolheu sua área? O site inteiro estuda com você.","Dermatologia, Cardiologia, Ortopedia, Psiquiatria e mais "+(nEsp-4)+" especialidades. De todas as provas, a MedRise separa só o que é da sua área: banco de questões, resumo, simulado e plano já abrem no seu foco. Trocou de ideia? Muda tudo junto, sem perder o histórico.")+
   '<div class="chips" style="margin-top:16px">'+Object.keys(ESP_MAP).sort(byRank).slice(0,12).map(e=>'<span class="chip" style="cursor:default">'+esc(e)+'</span>').join("")+'<span class="chip on" style="cursor:default">+ '+(nEsp-12)+'</span></div></div>'+
   '<div class="card"><span class="tag">Sua trilha</span><h2 style="margin-top:8px">Dermatologia</h2><p class="sub" style="margin:2px 0 14px">Temas de pele de várias bancas + Clínica Médica como base.</p>'+
   [["Hanseníase: classificação e tratamento","82%"],["Melanoma: conduta após biópsia","64%"],["Pênfigo e penfigoide","48%"],["Psoríase","90%"]].map(x=>'<div class="vesp-it" style="border-color:#0FA3A3;margin-bottom:8px"><b>'+x[0]+' <span class="tag '+(parseInt(x[1])>=60?"ok":"bad")+'" style="font-size:11px">seu acerto: '+x[1]+'</span></b><span class="sub" style="font-size:13px">Treinar este tema →</span></div>').join("")+'</div></div></section>'+
  /* TUTOR + ÁUDIO */
  '<section class="lp-band lp-dark" id="tutor-lp"><div class="lp-in two"><div>'+sTitle("Tutor com IA","Travou numa questão? Pergunte do seu jeito.","Em cada questão você conversa com o Tutor MedRise: ele explica aquele caso de outro jeito, com analogia e mnemônico, quantas vezes você quiser.")+
   '<ul class="ck-list light">'+["Pistas sem spoiler: até 3, cada uma um passo mais perto, sem dizer a alternativa certa","Correção de discursivas com nota e o que faltou citar","Botão Ouvir: enunciado, alternativas e comentário em áudio, pra estudar no ônibus ou entre plantões"].map(chk).join("")+'</ul></div>'+
   '<div class="card" style="color:var(--ink)"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px"><b>'+ic("bot").replace('<svg','<svg width="18" height="18" style="vertical-align:-3px;margin-right:6px"')+'Tutor MedRise</b><span class="btn ghost sm" style="cursor:default">'+ic("play").replace('<svg','<svg width="14" height="14" style="vertical-align:-2px;margin-right:4px"')+'Ouvir</span></div>'+
   '<div style="background:#EFF6F5;border-radius:12px;padding:10px 12px;margin-bottom:8px;font-size:14px;margin-left:30px"><b>Você:</b> por que essa criança não precisa de tomografia?</div>'+
   '<div style="background:#E6FAF6;border:1px solid #CDEFEA;border-radius:12px;padding:10px 12px;font-size:14px;margin-right:30px"><b>Tutor:</b> Pelo PECARN, criança de 4 anos com TCE leve, Glasgow 15, sem perda de consciência, sem vômitos e sem sinal de fratura de base de crânio é de baixo risco. A tomografia só traria radiação, sem benefício: a conduta é observar e orientar os sinais de alarme. Pra lembrar: <i>sem sinal de alarme, sem tomo</i>.</div>'+
   '<div class="pista" style="margin-top:10px;font-size:14px"><b>💡 Pista 1 de 3</b><div class="sub" style="margin-top:4px">Repare no Glasgow e no que a criança não apresentou depois da queda.</div></div></div></div></section>'+
  /* SIMULADOS + CHANCE */
  '<section class="lp-band" id="simulados-lp"><div class="lp-in two rev"><div class="sim-mock card"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:12px"><b>Simulado ENAMED · Clínica</b><span class="timer" style="font-size:18px">'+ic("timer").replace('<svg','<svg width="18" height="18" style="vertical-align:-3px;margin-right:4px"')+'42:17</span></div><div class="bar-h" style="margin-bottom:14px"><i style="width:62%"></i></div><p style="margin:0 0 12px;font-size:14px">Mulher de 52 anos com hipertensão estágio 1, sem comorbidades. Qual classe NÃO é preferencial como primeira linha?</p>'+["Diurético tiazídico","Inibidor da ECA","Betabloqueador"].map((t,i)=>'<div class="alt'+(i===2?" sel":"")+'" style="cursor:default"><span class="lt">'+L[i]+'</span><span>'+t+'</span></div>').join("")+'<div class="qnav" style="margin-top:12px">'+Array.from({length:16},(_,i)=>'<button class="'+(i===9?"cur":(i<9?"done":""))+'" tabindex="-1">'+(i+1)+'</button>').join("")+'</div>'+
   '<div class="card pad-s" style="margin-top:14px;background:#F6FBFA;box-shadow:none"><div class="row" style="justify-content:space-between;align-items:center"><b>Chance de aprovação · USP-SP</b><span style="font-family:Sora;font-weight:800;font-size:22px;color:var(--warn)">48%</span></div><div class="bar-h" style="margin-top:8px;position:relative"><i style="width:76%"></i><span style="position:absolute;top:-3px;left:83%;width:2px;height:16px;background:var(--ink)"></span></div><p class="sub" style="font-size:12px;margin:6px 0 0">Seu acerto: 76% · nota de corte: 83%</p></div></div>'+
   '<div>'+sTitle("Simulados e chance de aprovação","Treine no tempo da prova e saiba quanto falta","Prova completa de cada banca, com cronômetro, mapa da prova e gabarito comentado no final. Depois, sua nota por área e sua posição no ranking real, sem expor seu nome.")+
   '<ul class="ck-list">'+["Simulado da banca, da sua especialidade, misto, por nível de dificuldade e adaptativo nos seus pontos fracos","Marque a questão pra revisar: se acertar na dúvida, o tema vai pro caderno de erros","Chance de aprovação: seu acerto comparado com a nota de corte da banca que você quer","Vagas, candidatos por vaga e nota de corte das instituições da sua especialidade"].map(chk).join("")+'</ul></div></div></section>'+
  /* DESEMPENHO */
  '<section class="lp-band soft" id="desempenho-lp"><div class="lp-in two"><div>'+sTitle("Desempenho","Veja onde você estuda muito e acerta pouco","O cronômetro conta suas horas sozinho enquanto você estuda e pausa quando você para. A MedRise cruza esse tempo com o seu acerto e mostra onde mexer.")+
   '<ul class="ck-list">'+["Acerto por tema, por conceito e por banca, com a evolução mês a mês","Horas por matéria e por tema, com alerta dos temas com pouca hora e muito erro","Por que você erra: conteúdo, interpretação, confusão, desatenção ou tempo","Tipos de questão que mais te derrubam: conduta, diagnóstico, exames, cálculo, EXCETO/INCORRETA, imagem","Detector de chute: acertou sem certeza? Conta como erro e vai pra revisão"].map(chk).join("")+'</ul></div>'+
   '<div class="card chart"><div class="row" style="justify-content:space-between;align-items:center"><b>Seu acerto por área</b><span class="tag">Exemplo</span></div>'+barChart([{label:"Clínica",value:82,color:AREA_COLOR["Clínica Médica"]},{label:"Cirurgia",value:71,color:AREA_COLOR["Cirurgia"]},{label:"Pediatria",value:76,color:AREA_COLOR["Pediatria"]},{label:"GO",value:64,color:AREA_COLOR["Ginecologia e Obstetrícia"]},{label:"Preventiva",value:88,color:AREA_COLOR["Medicina Preventiva"]}],{max:100,unit:"%",h:200,label:"Exemplo de desempenho"})+
   '<div class="note" style="margin-top:10px;background:#FFF6E5"><b>Precisa de mais horas:</b> síndromes hipertensivas da gestação. 3h de estudo e 41% de acerto.</div></div></div></section>'+
  /* DOSSIÊ */
  '<section class="lp-band" id="dossies"><div class="lp-in two rev"><div class="card"><div class="row" style="justify-content:space-between;align-items:center;margin-bottom:10px"><b>Dossiê UERJ</b><span class="tag ok">8 de 30 temas vistos</span></div>'+
  '<div class="bib-bar" style="grid-template-columns:120px 1fr 40px"><span>Clínica Médica</span><div class="bar-h"><i style="width:62%;background:'+AREA_COLOR["Clínica Médica"]+'"></i></div><b>25%</b></div>'+
  '<div class="bib-bar" style="grid-template-columns:120px 1fr 40px"><span>Pediatria</span><div class="bar-h"><i style="width:50%;background:'+AREA_COLOR["Pediatria"]+'"></i></div><b>20%</b></div>'+
  [["Saúde de populações específicas","35 questões"],["Hemorragias da gestação","14 questões"],["Meningite bacteriana","caiu em 4 anos"]].map((x,k)=>'<div class="bib-rank" style="padding:8px 0"><span class="n">'+(k+1)+'</span><div style="flex:1"><b style="font-size:14px">'+x[0]+'</b><div class="sub" style="font-size:12px">'+x[1]+'</div></div><span class="bib-ok'+(k<2?' on':'')+'">✓</span></div>').join("")+
  '<div class="bib-ouro" style="margin-top:8px;font-size:13px"><b>💡 Dica de ouro</b><div>Listeria: pense em > 50 anos, gestante, imunossuprimido e neonato. Inclua ampicilina.</div></div></div>'+
  '<div>'+sTitle("Dossiê completo de cada banca","O resumão da sua prova, num lugar só","Montado a partir de todas as provas oficiais de cada instituição. Você sabe exatamente onde colocar seu tempo.")+
  '<ul class="ck-list">'+["Perfil da prova: peso de cada área, ano a ano, quanto é caso clínico","O que mais cai, em ordem, e os assuntos que caem todo ano","Resumão de cada tema com o que precisa saber, tabela, dica de ouro e pegadinha","O que não cai na sua banca, pra você não perder tempo","✓ verde no que você já leu, e o progresso aparece no seu painel","Modo Véspera: 15 minutos ou 1 hora só com o que mais cai"].map(chk).join("")+'</ul></div></div></section>'+
  /* E MAIS */
  '<section class="lp-band soft" id="recursos"><div class="lp-in">'+sTitle("E mais","O resto que vem junto","",true)+'<div class="grid g3" style="margin-top:28px">'+[["quiz","Banco de questões completo","Filtre por banca, ano, área, tema, dificuldade e status. As listas não repetem questões quase iguais."],["pen","Tudo na mão durante a questão","Grife o enunciado, risque alternativas, anote, consulte os valores de referência de laboratório e reporte erro com um toque."],["chart","Como os outros alunos responderam","Depois de responder, veja a % de alunos MedRise que marcou cada alternativa."],["layers","Bancas parecidas","Acabaram as questões da sua banca? A MedRise mostra as bancas que cobram do mesmo jeito."],["star","Questões com imagem","ECG, radiografia, tomografia e fotos clínicas das provas originais, com zoom pra ver os detalhes."],["cal","Calendário de provas","Inscrição e data de cada residência, tiradas dos editais, com contagem regressiva e aviso na agenda do celular."],["phone","App no celular","Instale na tela inicial, sem loja de aplicativos, estude até sem internet e use o modo escuro de noite."],["users","Nada se perde","Saiu no meio do simulado? Volta de onde parou, com respostas, questão e tempo. Plano, revisões e banco de questões ficam salvos na sua conta, no celular e no computador."],["trophy","Ranking real","Sua posição entre os alunos da MedRise pela nota nos simulados, de forma anônima."],["check","Resultado com gabarito comentado","Terminou um simulado ou o treino do dia? Na hora vem sua nota por área e o gabarito comentado de cada questão."],["bot","Tutor também no simulado","Travou durante a prova? Peça uma pista ao Tutor sem ele entregar a resposta."],["star","Sugestões dos alunos","Tem uma ideia? Mande pelo botão no menu. A plataforma evolui com quem estuda nela."]].map(f=>'<div class="card feat"><div class="ic">'+ic(f[0])+'</div><h3>'+f[1]+'</h3><p class="sub" style="margin:0">'+f[2]+'</p></div>').join("")+'</div></div></section>'+
  /* INSTITUIÇÕES */
  '<section class="lp-marq" id="instituicoes" aria-label="Instituições"><div class="lp-in" style="text-align:center;margin-bottom:18px"><span class="kick" style="color:var(--mint)">Processos e instituições</span><h2 style="color:#fff;font-size:clamp(19px,2vw,24px);margin:0 auto">Prepare-se para as seleções que você vai enfrentar</h2><p style="color:#CBE9E4;font-size:13px;margin:8px auto 0;max-width:640px">A MedRise não tem vínculo com essas instituições. Os nomes indicam as provas cujas questões você encontra no site.</p></div>'+
   '<div class="marq"><div class="marq-t">'+INST.slice(0,22).concat(INST.slice(0,22)).map(lg).join("")+'</div></div>'+
   '<div class="marq" style="margin-top:14px"><div class="marq-t rev">'+INST.slice(22).concat(INST.slice(22)).map(lg).join("")+'</div></div></section>'+
  /* COMO COMEÇA */
  '<section class="lp-band" id="como"><div class="lp-in">'+sTitle("Como começa","Em 2 minutos você já está estudando","Você não monta cronograma nem decide o que revisar: a MedRise faz isso por você. Serve pra R1 de acesso direto ou R+ com pré-requisito.",true)+'<div class="grid g4" style="margin-top:30px">'+[["user","Diga sua residência","Especialidade, provas, data e horas por semana."],["plan","Receba seu plano","O que estudar hoje, já com o peso da sua banca."],["quiz","Treine","Questões, simulados e Tutor quando travar."],["x","Revise o que errou","Conceitos voltando no tempo certo até a prova."]].map((x,k)=>'<div class="card step"><div class="row" style="justify-content:space-between;align-items:center"><span class="n">0'+(k+1)+'</span><span class="ic-c">'+ic(x[0])+'</span></div><h3>'+x[1]+'</h3><p class="sub" style="margin:0">'+x[2]+'</p></div>').join("")+'</div></div></section>'+
  /* PLANOS + GARANTIA */
  '<section class="lp-band soft" id="planos"><div class="lp-in">'+sTitle("Escolha seu plano","Mesma plataforma completa, duas formas de acesso","",true)+(bfOn()?'<div class="bf bf-plans"><span class="bf-dot"></span><span>Preço de Black Friday</span>'+bfCd()+'</div>':'')+'<div class="grid g2" style="margin:36px auto 0;max-width:860px;align-items:stretch">'+
   plans.map(p=>'<div class="card price '+(p[6]?"best":"")+'">'+(p[6]?'<span class="flag">'+(bfOn()?'<span class="bf">Melhor oferta da Black</span>':'')+'<span class="bf-alt">Mais vantajoso</span></span>':(bfOn()?'<span class="flag bf bf-flag2">Preço de Black Friday</span>':''))+'<div><h3>'+p[0]+'</h3><span class="sub">'+p[1]+'</span></div><div>'+(p[9]&&bfOn()?'<span class="bf bf-old">De <s>'+p[9]+'</s> <i>'+p[10]+'</i></span>':'')+'<span class="val">'+(p[9]&&bfOn()?'<small class="bf bf-por">por </small>':'')+p[2]+'</span> <span class="sub">'+p[3]+'</span></div><span class="sub">'+p[4]+'</span>'+(p[7]?'<span class="tag ok" style="align-self:flex-start">'+p[7]+'</span>':'')+'<ul>'+p[5].map(x=>'<li>'+x+'</li>').join("")+'</ul><a class="btn '+(p[6]?"":"dark")+'" href="'+p[8]+'"'+(/^http/.test(p[8])?' target="_blank" rel="noopener"':'')+' style="margin-top:auto">Comprar agora</a></div>').join("")+'</div>'+(bfOn()?'<p class="bf bf-warn">Preço promocional por tempo limitado</p>':'')+
   '<div class="guar" style="margin-top:28px"><span class="ic-c xl">'+ic("shield")+'</span><div><h2 style="font-size:22px">Não passou? Devolvemos 100%</h2><p class="lead" style="margin-top:6px">Estude com a MedRise até a sua prova. Se não for aprovado, devolvemos 100% do valor que você pagou. Veja as regras nos <a href="#termos">Termos de Uso</a>.</p></div></div></div></section>'+
  /* FAQ */
  '<section class="lp-band" id="faq"><div class="lp-in" style="max-width:820px">'+sTitle("Dúvidas","Perguntas frequentes","",true)+'<div class="faq" style="margin-top:20px">'+faq.map(f=>'<details><summary>'+f[0]+'</summary><p>'+f[1]+'</p></details>').join("")+'</div></div></section>'+
  /* CTA */
  '<section class="lp-band lp-cta"><div class="lp-in">'+(bfOn()?'<div class="bf bf-last"><span class="bf-dot"></span><span>Última chance · termina em</span>'+bfCd()+'</div><br>':'')+'<h2>Sua vaga não espera. Deixa a organização com a gente e estude só o que cai.</h2><div style="margin-top:22px">'+buy("background:#fff;color:var(--ink)")+'</div></div></section>'+
  '<footer class="lp-foot"><div class="lp-in row" style="justify-content:space-between;align-items:center">'+LOGO_FULL(38,true)+'<span><a href="#termos" style="color:inherit">Termos de Uso</a> · <a href="#privacidade" style="color:inherit">Privacidade</a> · <a href="mailto:contato@medrisebr.com" style="color:inherit">contato@medrisebr.com</a> · © MedRise</span></div></footer></div>';
}
/*feat-start*/
/* ===== Etiquetas, plano do dia, caderno de erros por conceito, painel (nov/2026) ===== */
const TG=window.MR_TAGS||{T:[],S:[],K:[],q:{},sim:{},R:[]};
const AREA_CD={"Clínica Médica":"CM","Cirurgia":"CIR","Pediatria":"PED","Ginecologia e Obstetrícia":"GO","Medicina Preventiva":"PREV"};
const nrm=t=>" "+String(t||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g," ").trim()+" ";
let _RX=null;const _TC={};
function rxs(){if(_RX)return _RX;const mk=s=>s?new RegExp("\\b(?:"+s+")"):null;_RX=TG.R.map(([t,subs])=>[mk(t),subs.map(([s,cs])=>[mk(s),cs.map(mk)])]);return _RX;}
function tagRuntime(q){const R=rxs();if(!R.length)return null;const a=q.a||[];const corr=typeof q.c==="number"?(a[q.c]||""):"";
  const F=[nrm(q.tema),nrm([q.com,q.tut,corr,q.resp].join(" ")),nrm(q.e)];const W=[10,3,1];const sc=rx=>rx?W.reduce((s,w,i)=>s+(rx.test(F[i])?w:0),0):0;
  const cd=AREA_CD[q.area];let best=-1,bs=0;TG.T.forEach((t,i)=>{if(t[1]!==cd)return;const s=sc(R[i][0]);if(s>bs){bs=s;best=i;}});if(best<0||bs<3)return null;
  const cs=[];const base={};TG.S.forEach((s,si)=>{if(base[s[1]]==null)base[s[1]]=si;});
  const kBase={};TG.K.forEach((k,ki)=>{if(kBase[k[1]]==null)kBase[k[1]]=ki;});
  R[best][1].forEach(([srx,crs],j)=>{const si=base[best]+j;crs.forEach((crx,ci)=>{const s=sc(crx);if(s)cs.push([s,si,kBase[si]+ci]);});});
  cs.sort((x,y)=>y[0]-x[0]);const good=(cs.filter(x=>x[0]>=3).slice(0,3));const pick=good.length?good:cs.slice(0,1);
  return [best,pick.length?pick[0][1]:-1,pick.map(x=>x[2])];}
function qTag(q){if(!q)return null;let r=TG.q[q.id];if(!r){if(_TC[q.id]!==undefined)r=_TC[q.id];else r=_TC[q.id]=tagRuntime(q);}if(!r)return null;return {t:r[0],s:r[1],k:r[2]||[],g:r[3]||0};}
const temaN=q=>{const t=qTag(q);return t&&t.t>=0&&TG.T[t.t]?TG.T[t.t][0]:(q&&q.tema)||"";};
const subN=q=>{const t=qTag(q);return t&&t.s>=0&&TG.S[t.s]?TG.S[t.s][0]:"";};
const kN=k=>(TG.K[k]||["?"])[0];
const kTema=k=>{const s=TG.S[(TG.K[k]||[0,0])[1]];return s?(TG.T[s[1]]||[""])[0]:"";};
const qGroup=q=>{const t=qTag(q);return t?t.g:0;};
/* --- índices preguiçosos --- */
let _KQ=null,_GQ=null;
function kIndex(){if(_KQ)return _KQ;_KQ={};Q.forEach(q=>{if(q.dup||q.tipo==="aberta"||q.anul||q.desat)return;const t=qTag(q);if(!t)return;t.k.forEach(k=>{(_KQ[k]=_KQ[k]||[]).push(q.id);});});return _KQ;}
function gIndex(){if(_GQ)return _GQ;_GQ={};Object.entries(TG.q).forEach(([id,r])=>{if(r[3])(_GQ[r[3]]=_GQ[r[3]]||[]).push(id);});return _GQ;}
/* B5: lista sem questões quase iguais (só listas e treino do dia) */
function dedupe(ids,skipAnswered){const seen=new Set(),out=[];const G=gIndex();
  for(const id of ids){const q=qById(id);const g=qGroup(q);if(g){if(seen.has(g))continue;if(skipAnswered&&(G[g]||[]).some(x=>x!==id&&S.ans[x]))continue;seen.add(g);}out.push(id);}return out;}
/* A3: bancas parecidas */
function bancasParecidas(b){return (TG.sim[bancaQ(b)]||[]).filter(([o])=>Q.some(q=>q.banca===o));}
function restantesBanca(b){const bq=bancaQ(b);return Q.filter(q=>q.banca===bq&&!q.dup&&!q.anul&&q.tipo!=="aberta"&&!S.ans[q.id]).length;}
function parecidasCard(b,compact){const L=bancasParecidas(b).slice(0,4);if(!L.length)return "";const r=restantesBanca(b);
  return '<div class="card pad-s" style="margin-bottom:14px;background:#F6FBFA;box-shadow:none"><b>'+(r?'Bancas que cobram parecido com '+esc(b):'Acabaram as questões de '+esc(b)+'. Continue com bancas que cobram parecido:')+'</b>'+(compact?'':'<p class="sub" style="margin:4px 0 8px;font-size:13px">Comparamos o peso de cada tema nas provas. Quanto maior a porcentagem, mais parecida é a cobrança.</p>')+'<div class="row parec" style="gap:8px;flex-wrap:wrap;margin-top:6px">'+L.map(([o,p])=>'<button class="btn ghost sm" data-act="qf-banca-go" data-v="'+esc(o)+'">'+esc(o)+' · '+p+'%<span class="hide-m"> parecida</span></button>').join("")+'</div></div>';}
/* ===== Caderno de erros por conceito (A2 + B1 + B2) ===== */
const dayMs=864e5;const todayStart=()=>{const d=new Date();d.setHours(0,0,0,0);return d.getTime();};
function cxInit(){if(!S.cx)S.cx={};if(!S.rvLog)S.rvLog={};if(!S.cxMig){S.cxMig=1;let i=0;Object.entries(S.ans).forEach(([id,r])=>{if(!r.ok||r.chute){const q=qById(id);if(q){cxAdd(q,{silent:1,spread:i++%7});}}});}}
function intervals(){const pd=S.user?provaData(S.user):"";const d=pd?daysTo(pd):null;let iv=[7,30,90];if(d!=null&&d>0){if(d<=7)iv=[1,2,3];else if(d<=21)iv=[2,5,10];else if(d<=60)iv=[3,10,21];else if(d<=120)iv=[7,21,45];}return {iv,d};}
function nextDue(lvl){const {iv,d}=intervals();let n=iv[Math.min(lvl,iv.length-1)];if(d!=null&&d>1)n=Math.min(n,d-1);return todayStart()+Math.max(1,n)*dayMs;}
function cxAdd(q,o){o=o||{};const t=qTag(q);if(!t||!t.k.length){(S.cxq=S.cxq||{})[q.id]=1;return;}t.k.forEach(k=>{const c=S.cx[k];if(c&&c.st!=="dom"){c.lvl=0;c.due=Math.min(c.due,nextDue(0));if(!c.src.includes(q.id))c.src.push(q.id);c.err=(c.err||0)+1;}else S.cx[k]={lvl:0,due:o.spread!=null?todayStart()+(o.spread+1)*dayMs:nextDue(0),src:[q.id],err:1,st:"novo",fc:0,ts:Date.now()};});}
function cxMark(k,v){const c=S.cx[k];if(!c)return;if(v==="sei"){c.st="sei";c.fc=0;c.lvl=Math.max(c.lvl,1);c.due=nextDue(1);}else{c.st="faltou";c.fc=1;c.lvl=0;c.due=nextDue(0);}save();}
function cxDue(){const now=Date.now();return Object.entries(S.cx||{}).filter(([,c])=>c.st!=="dom"&&c.due<=now).sort((a,b)=>a[1].due-b[1].due).map(([k])=>+k);}
function cxActive(){return Object.entries(S.cx||{}).filter(([,c])=>c.st!=="dom");}
/* questão-irmã: outra questão que cobra o mesmo conceito, com outro caso */
function irma(k){const c=S.cx[k];const src=c?c.src:[];const srcG=new Set(src.map(id=>qGroup(qById(id))).filter(Boolean));const L=(kIndex()[k]||[]).filter(id=>!src.includes(id));const ok=L.filter(id=>!srcG.has(qGroup(qById(id))));
  const fresh=ok.filter(id=>!S.ans[id]);const pool=fresh.length?fresh:ok.filter(id=>S.ans[id]&&S.ans[id].ok);if(pool.length)return {id:pool[(c?c.err||0:0)%pool.length],irma:true};return {id:src[src.length-1],irma:false};}
const rvQuota=()=>{const P=planToday();return P?P.rvTotal:15;};
let rv={k:null,id:null,sel:null,show:false,guess:false,flip:false};
function rvLogInc(ok){const d=dayKey();S.rvLog[d]=S.rvLog[d]||{n:0,ok:0};S.rvLog[d].n++;if(ok)S.rvLog[d].ok++;}
function rvAnswer(){const q=qById(rv.id);const k=rv.k;const c=S.cx[k];if(!q||!c||rv.sel==null)return;const ok=isOk(q,rv.sel)&&!rv.guess;
  S.ans[q.id]={ok:isOk(q,rv.sel),ch:rv.sel,ts:Date.now(),rv:1};if(isOk(q,rv.sel)&&rv.guess)S.ans[q.id].chute=1;
  if(ok){c.lvl++;if(c.lvl>=3){c.st="dom";c.domTs=Date.now();}else c.due=nextDue(c.lvl);}else{c.lvl=0;c.fc=1;c.st="faltou";c.due=nextDue(0);c.err=(c.err||0)+1;if(!c.src.includes(q.id))c.src.push(q.id);}
  rvLogInc(ok);rv.show=true;rv.ok=ok;save();}
function fcBack(k){const c=S.cx[k];const q=qById((c&&c.src[0])||"")||null;if(!q)return "";const com=String(q.com||"").replace(/^Resposta:\s*/i,"");return '<p style="margin:6px 0 0">'+esc(com.length>420?com.slice(0,420)+"…":com)+'</p>'+(q.tut&&!/^Gabarito/i.test(q.tut)?'<p class="sub" style="margin:8px 0 0"><b>Para lembrar:</b> '+esc(q.tut)+'</p>':'')+c.src.map(id=>{const x=qById(id);return x?noteView(x):"";}).join("");}
function conceptBox(q){const r=S.ans[q.id];if(!r||(r.ok&&!r.chute))return "";const t=qTag(q);if(!t||!t.k.length)return "";
  return '<div class="cx-box"><b>Conceitos que essa questão cobra</b> <span class="sub" style="font-size:12px">marque o que faltou: só isso vira flashcard</span>'+t.k.map(k=>{const c=(S.cx||{})[k]||{};return '<div class="cx-row"><span>'+esc(kN(k))+'</span><span class="row" style="gap:6px"><button class="btn ghost sm'+(c.st==="sei"?" on":"")+'" data-act="cx-mark" data-k="'+k+'" data-v="sei" data-id="'+q.id+'">Já sei</button><button class="btn ghost sm'+(c.st==="faltou"?" on":"")+'" data-act="cx-mark" data-k="'+k+'" data-v="faltou" data-id="'+q.id+'">Faltou</button></span></div>';}).join("")+'</div>';}
function onAnswered(id){try{sendAnswer(id);}catch(e){}try{cxInit();const q=qById(id);const r=S.ans[id];if(q&&r&&(!r.ok||r.chute))cxAdd(q);planTouch();}catch(e){}}
function rvCard(){const due=cxDue();const quota=rvQuota();const doneToday=(S.rvLog[dayKey()]||{}).n||0;
  if(!rv.k||(!rv.show&&!due.includes(rv.k))){if(!due.length||(doneToday>=quota&&S.rvMore!==dayKey())){rv={k:null};return due.length?'<div class="empty">Você fez as '+doneToday+' revisões de hoje. '+(due.length)+' conceito'+(due.length>1?'s ficam':' fica')+' pra amanhã, dentro do limite do seu plano.<br><button class="btn ghost sm" style="margin-top:10px" data-act="rv-more">Revisar mais agora</button></div>':'<div class="empty">Nenhuma revisão pra hoje. Quando você errar ou chutar uma questão, os conceitos dela entram aqui em 7, 30 e 90 dias.</div>';}
    const k=due[0];const ir=irma(k);rv={k,id:ir.id,irma:ir.irma,sel:null,show:false,guess:false,flip:false};S.rvCur=rv;}
  const q=qById(rv.id);const c=S.cx[rv.k];if(!q){delete S.cx[rv.k];rv={k:null};return rvCard();}
  const lvlTxt=["1ª revisão","2ª revisão","3ª revisão"][Math.min(c.lvl,2)];
  const alts=q.a.map((t,i)=>{let cl="alt";if(rv.show){if(isOk(q,i))cl+=" right";else if(i===rv.sel)cl+=" wrong";}else if(rv.sel===i)cl+=" sel";return '<button class="'+cl+'" data-act="rv-pick" data-i="'+i+'"><span class="lt">'+L[i]+'</span><span>'+altBody(q,i)+'</span></button>';}).join("");
  const left=Math.max(0,Math.min(due.length,quota-doneToday));
  return '<div class="card"><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap">'+(rv.show?'<span class="tag">Conceito: '+esc(kN(rv.k))+'</span><span class="tag gray">'+esc(kTema(rv.k))+'</span>':'<span class="tag">Revisão do caderno de erros</span>')+'<span class="tag gray">'+lvlTxt+'</span>'+(rv.irma?'<span class="tag ok" title="Outra questão que cobra o mesmo conceito, com outro caso">Questão-irmã</span>':'<span class="tag warn" title="Ainda não temos outra questão com esse conceito">Mesma questão</span>')+'<span class="sub" style="margin-left:auto;font-size:13px">'+left+' pra hoje</span></div>'+
   (c.fc&&!rv.show?'<details class="fc-peek" style="margin-top:10px"><summary class="sub" style="cursor:pointer">Ver o flashcard deste conceito antes</summary>'+fcBack(rv.k)+'</details>':'')+
   qEnun(q)+qFigs(q)+alts+
   (!rv.show?'<div class="row" style="gap:8px;margin-top:8px"><button class="btn" data-act="rv-answer" '+(rv.sel==null?"disabled":"")+'>Responder</button><button class="btn ghost'+(rv.guess?' on':'')+'" data-act="rv-guess">'+(rv.guess?'✓ Chutei':'Chutei')+'</button></div>':
   '<div class="coment"><div class="row" style="gap:10px;align-items:center">'+(rv.ok?'<span class="tag ok">Acertou · conceito avança'+(c.st==="dom"?': dominado, saiu do caderno':' pra próxima revisão')+'</span>':'<span class="tag bad">'+(isOk(q,rv.sel)?'Acertou no chute: conta como erro':'Resposta correta: '+corrL(q))+' · volta em '+Math.round((c.due-todayStart())/dayMs)+' dia(s)</span>')+'</div><p style="margin:10px 0 0">'+esc(q.com)+'</p><div class="fc-back"><b>Flashcard · '+esc(kN(rv.k))+'</b>'+fcBack(rv.k)+'</div><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn dark" data-act="rv-next">Próximo conceito</button></div></div>')+'</div>';}
function vCaderno(tab){cxInit();tab=tab||"hoje";const due=cxDue();const act=cxActive();const fcs=act.filter(([,c])=>c.fc);const dom=Object.values(S.cx||{}).filter(c=>c.st==="dom").length;
  const errs=Object.entries(S.ans).filter(([,r])=>!r.ok||r.chute).map(([id])=>qById(id)).filter(Boolean);
  const tabs=[["hoje","Revisão de hoje"+(due.length?" ("+Math.min(due.length,Math.max(0,rvQuota()-((S.rvLog[dayKey()]||{}).n||0)))+")":"")],["conceitos","Conceitos ("+act.length+")"],["flash","Flashcards ("+fcs.length+")"],["questoes","Questões erradas ("+errs.length+")"]];
  let body="";
  if(tab==="hoje")body=rvCard();
  if(tab==="conceitos"){const by={};act.forEach(([k,c])=>{const t=kTema(+k);(by[t]=by[t]||[]).push([+k,c]);});
    body=act.length?Object.entries(by).sort((a,b)=>b[1].length-a[1].length).map(([t,L])=>'<div class="card" style="margin-bottom:12px"><h2>'+esc(t)+'</h2>'+L.sort((a,b)=>a[1].due-b[1].due).map(([k,c])=>'<div class="cx-row"><span><b>'+esc(kN(k))+'</b><br><span class="sub" style="font-size:12px">'+(c.st==="faltou"?"Faltou · com flashcard":c.st==="sei"?"Você marcou que já sabe":"Novo")+' · errou '+(c.err||1)+'x · revisão '+(c.due<=Date.now()?'<b>hoje</b>':'em '+fmtDate(dayKey(new Date(c.due))))+'</span></span><span class="row" style="gap:6px"><button class="btn ghost sm'+(c.st==="sei"?" on":"")+'" data-act="cx-mark" data-k="'+k+'" data-v="sei">Já sei</button><button class="btn ghost sm'+(c.st==="faltou"?" on":"")+'" data-act="cx-mark" data-k="'+k+'" data-v="faltou">Faltou</button></span></div>').join("")+'</div>').join(""):'<div class="empty">Nenhum conceito no caderno ainda.</div>';
    if(S.cxq&&Object.keys(S.cxq).length)body+='<p class="sub" style="font-size:13px">'+Object.keys(S.cxq).length+' questão(ões) erradas ainda não têm conceito etiquetado e ficam só na aba "Questões erradas".</p>';}
  if(tab==="flash"){const L=fcs.sort((a,b)=>a[1].due-b[1].due);const i=Math.min(flash.i,Math.max(0,L.length-1));const it=L[i];
    body=it?'<div class="card flash" data-act="flip" role="button" tabindex="0">'+(flash.flip?'<div style="text-align:left"><div class="sub" style="font-size:13px;margin-bottom:8px">'+esc(kTema(+it[0]))+'</div><b>'+esc(kN(+it[0]))+'</b>'+fcBack(+it[0])+'</div>':'<div><div class="sub" style="font-size:13px;margin-bottom:8px">'+esc(kTema(+it[0]))+' · toque pra virar</div><b style="font-size:20px">'+esc(kN(+it[0]))+'</b><p class="sub">O que você precisa lembrar sobre isso?</p></div>')+'</div><div class="row" style="justify-content:space-between;margin-top:12px;align-items:center"><span class="sub">'+(i+1)+' de '+L.length+' · só os conceitos que você marcou como "Faltou" viram flashcard</span><div class="row" style="gap:8px"><button class="btn ghost" data-act="fc-nav" data-v="-1">Anterior</button><button class="btn" data-act="fc-nav" data-v="1">Próximo</button></div></div>':'<div class="empty">Nenhum flashcard. Quando errar uma questão, marque "Faltou" nos conceitos que você não sabia.</div>';}
  if(tab==="questoes")body=vErros(true);
  return '<div class="head"><div><h1>Caderno de Erros</h1><p class="sub">Um caderno só, por conceito. Errou ou chutou? Os conceitos da questão voltam em 7, 30 e 90 dias (mais cedo perto da prova), com uma questão-irmã. Acertou as 3 revisões, o conceito sai do caderno.</p></div><div class="row" style="gap:8px"><span class="tag ok">'+dom+' dominado'+(dom===1?'':'s')+'</span></div></div>'+
   '<div class="seg tabs" style="margin-bottom:14px">'+tabs.map(([v,l])=>'<a class="'+(tab===v?"on":"")+'" href="#erros/'+v+'" style="text-decoration:none">'+l+'</a>').join("")+'</div>'+body;}
/* ===== Motor de plano único: Seu plano de hoje (A1 + A4 + B6) ===== */
function plInit(){if(!S.pl)S.pl={start:dayKey(),days:{}};return S.pl;}
function doneOn(dk){let n=0;Object.values(S.ans).forEach(r=>{if(r.ts&&dayKey(new Date(r.ts-4*3600e3))===dk&&!r.rv)n++;});return n+((S.rvLog||{})[dk]||{n:0}).n;}
function fase(d){if(d==null)return {k:"cob",n:"Cobertura",d:"Passar por todos os temas que a sua banca cobra"};if(d<=30)return {k:"final",n:"Reta final",d:"Revisar e simular, com foco no que mais cai"};if(d<=90)return {k:"cons",n:"Consolidação",d:"Reforçar os temas fracos e revisar o que errou"};return {k:"cob",n:"Cobertura",d:"Passar por todos os temas que a sua banca cobra"};}
const rmOk=q=>{const u=S.user||{};if(!q.rmais)return true;if(u.tipo!=="R+")return false;const e=(u.esp||"").toLowerCase();return !e||[q.rmais].concat(q.also||[]).some(x=>String(x).toLowerCase().includes(e));};
function temaPeso(){const u=S.user||{};const bs=(u.bancas||[]).map(bancaQ);const w={};let n=0;Q.forEach(q=>{if(q.dup||q.ined||!rmOk(q))return;if(bs.length&&!bs.includes(q.banca))return;const t=qTag(q);if(!t||t.t<0)return;w[t.t]=(w[t.t]||0)+1;n++;});if(!n){Q.forEach(q=>{const t=qTag(q);if(t&&t.t>=0){w[t.t]=(w[t.t]||0)+1;n++;}});}Object.keys(w).forEach(k=>w[k]/=n);return w;}
let _TP=null,_TPk="";const tPeso=()=>{const k=JSON.stringify((S.user||{}).bancas||[]);if(_TPk!==k){_TP=temaPeso();_TPk=k;}return _TP;};
function temaStats(){const s={};Object.entries(S.ans).forEach(([id,r])=>{const q=qById(id);const t=qTag(q);if(!t||t.t<0)return;const o=s[t.t]=s[t.t]||{n:0,ok:0,last:0};o.n++;if(r.ok&&!r.chute)o.ok++;o.last=Math.max(o.last,r.ts||0);});return s;}
const DIAS_NM=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];function diasEst(u){u=u||S.user||{};const d=Array.isArray(u.dias)&&u.dias.length?u.dias.map(Number).filter(x=>x>=0&&x<=6):[1,2,3,4,5,6];return d.length?d:[1,2,3,4,5,6];}
function diaEst(dt,u){return diasEst(u).includes((dt||new Date(Date.now()-4*3600e3)).getDay());}
function diasTxt(u){const d=diasEst(u);return d.length===7?'todos os dias':[1,2,3,4,5,6,0].filter(x=>d.includes(x)).map(x=>DIAS_NM[x]).join(', ');}
function diasChips(sel,act){return '<div class="chips" style="margin-top:6px">'+[1,2,3,4,5,6,0].map(x=>'<button type="button" class="chip '+(sel.includes(x)?'on':'')+'" data-act="'+act+'" data-v="'+x+'">'+DIAS_NM[x]+'</button>').join('')+'</div>';}
const QMIN=5;/* minutos por questão, contando a leitura do comentário */
function planToday(){if(!S.user)return null;plInit();const u=S.user;const pd=provaData(u);const d=pd?daysTo(pd):null;const F=fase(d);
  const nD=diasEst(u).length;const min=Math.round((u.horas||20)*60/nD);const base=Math.max(5,Math.round(min/QMIN));
  const today=dayKey();const past=Object.entries(S.pl.days).filter(([k])=>k<today).sort().slice(-14);let back=0;past.forEach(([k,v])=>{back+=Math.max(0,(v.t||0)-doneOn(k));});
  const remDays=d!=null&&d>0?Math.max(1,Math.round(d*nD/7)):30;const extra=Math.min(Math.round(base*0.5),Math.ceil(back/Math.min(remDays,14)));
  const total=base+extra;const revShare=F.k==="cob"?0.25:F.k==="cons"?0.4:0.5;const due=cxDue().length;const rev0=Math.min(due,Math.round(total*revShare));const nova=total-rev0;
  const rest=!diaEst()&&!((S.pl.days[today]||{}).force);const tt=rest?0:total;if(!S.pl.days[today]||S.pl.days[today].t!==tt){const old=S.pl.days[today];S.pl.days[today]=Object.assign({},old||{},{t:tt});}
  const rvDn=((S.rvLog||{})[today]||{}).n||0;const rvTotal=S.pl.days[today].rv=Math.max(S.pl.days[today].rv||0,Math.min(Math.round(total*revShare),rvDn+due));const rvDone=Math.min(rvTotal,rvDn);const rev=Math.max(0,Math.min(due,rvTotal-rvDone));
  const W=tPeso();const TS=temaStats();const now=Date.now();
  const sc=Object.entries(W).map(([t,w])=>{const st=TS[t];const acc=st&&st.n?st.ok/st.n:null;let s=w*100;if(F.k==="cob")s*=st&&st.n?0.6:1.6;else s*=1+(acc==null?0.6:(1-acc)*1.5);if(F.k==="final")s*=1+w*20;if(st&&now-st.last<2*dayMs)s*=0.35;return [+t,s];}).sort((a,b)=>b[1]-a[1]);
  const nT=nova>=24?3:nova>=10?2:1;let temas=sc.slice(0,nT).map(([t])=>t);{const D0=S.pl.days[today];if(D0){if(!Array.isArray(D0.tms)||!D0.tms.length)D0.tms=temas;else temas=D0.tms.filter(t=>TG.T[t]);}}const per=temas.length?Math.ceil(nova/temas.length):0;
  const simDay=(F.k==="cons"&&new Date().getDay()===6)||(F.k==="final"&&[3,6].includes(new Date().getDay()));
  return {d,F,min,total,base,extra,back,rev,rvTotal,rvDone,due,nova,temas,per,done:doneOn(today),simDay,rest,nD};}
function planTouch(){try{plInit();const t=dayKey();if(!S.pl.days[t])planToday();}catch(e){}}
function treinoIds(P){const u=S.user||{};const bs=(u.bancas||[]).map(bancaQ);const out=[];
  P.temas.forEach(t=>{let L=Q.filter(q=>!q.dup&&q.tipo!=="aberta"&&!q.anul&&!q.desat&&!S.ans[q.id]&&rmOk(q)&&(!q.ined||q.esp===espOf())&&(qTag(q)||{}).t===t);const mine=L.filter(q=>bs.includes(q.banca));L=mine.length>=P.per?mine:mine.concat(L.filter(q=>!bs.includes(q.banca)));
    L=L.sort(()=>Math.random()-0.5).map(q=>q.id);out.push(...dedupe(L,true).slice(0,P.per));});return dedupe(out,true).slice(0,P.nova);}
function treinoFeito(){try{const D=((S.pl||{}).days||{})[dayKey()];if(!D||!D.ids)return false;const L=[D.ids].concat(D.xr||[]);const ids=L[L.length-1].filter(id=>qById(id));return ids.length>0&&ids.every(id=>S.ans[id]);}catch(e){return false;}}
function extraIds(P,n){const used=new Set(Object.values((S.pl&&S.pl.days)||{}).flatMap(d=>[].concat(d.ids||[],...(d.xr||[]))));const out=treinoIds(P).filter(id=>!used.has(id));
  if(out.length<n){const u=S.user||{};const bs=(u.bancas||[]).map(bancaQ);const have=new Set(out);const temas=Object.entries(tPeso()).sort((a,b)=>b[1]-a[1]).map(([t])=>+t);
    const pool=Q.filter(q=>!q.dup&&q.tipo!=="aberta"&&!q.anul&&!q.desat&&!S.ans[q.id]&&!used.has(q.id)&&!have.has(q.id)&&rmOk(q)&&(!q.ined||q.esp===espOf()));
    const byT={};pool.forEach(q=>{const t=(qTag(q)||{}).t;(byT[t]=byT[t]||[]).push(q);});
    for(const t of temas.concat(Object.keys(byT).map(Number).filter(t=>!temas.includes(t)))){if(out.length>=n)break;let L=byT[t]||[];const mine=L.filter(q=>bs.includes(q.banca));L=mine.concat(L.filter(q=>!bs.includes(q.banca)));
      const ids=dedupe(L.sort(()=>Math.random()-0.5).map(q=>q.id),true).filter(id=>!have.has(id)).slice(0,Math.max(5,Math.ceil(n/3)));ids.forEach(id=>{if(out.length<n){out.push(id);have.add(id);}});}}
  return dedupe(out,true).slice(0,n);}
function planCard(full){const P=planToday();if(!P)return "";
  if(P.rest){let nx=null;for(let i=1;i<=7;i++){const dt=new Date(Date.now()-4*3600e3+i*86400e3);if(diaEst(dt)){nx=dt;break;}}const hj=P.done;
    return '<div class="card plan-card" style="margin-bottom:16px"><span class="tag">'+esc(P.F.n)+'</span>'+(P.d!=null?' <span class="tag gray">'+Math.max(0,P.d)+' dias até a prova</span>':'')+'<h2 style="margin-top:8px">Hoje é seu dia de descanso 😌</h2><p class="sub" style="margin:4px 0 12px">Você escolheu estudar '+esc(diasTxt())+'.'+(nx?' Seu próximo dia de estudo é <b>'+DIAS_NM[nx.getDay()]+'</b>.':'')+' Descansar também faz parte do plano: a matéria assenta.</p>'+(hj?'<p class="sub" style="margin:0 0 12px">Mesmo assim você já fez <b>'+hj+'</b> hoje. 👏</p>':'')+'<div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn ghost sm" data-act="plan-force">Quero estudar hoje mesmo assim</button><a class="btn ghost sm" href="#perfil">Mudar meus dias de estudo</a></div></div>';}const pct=Math.min(100,Math.round(P.done/Math.max(1,P.total)*100));const u=S.user;
  const today=dayKey();const tf=treinoFeito();
  /* passos do dia */
  const steps=[];
  if(P.rvTotal||P.rev||P.due){const done=!!(P.rvTotal&&!P.rev);steps.push({done,ic:"x",t:"Revisão do caderno de erros",
    sub:done?'Feita! '+P.rvDone+' conceito'+(P.rvDone>1?'s':'')+' revisado'+(P.rvDone>1?'s':'')+' hoje'+(P.due?' · '+P.due+' fica'+(P.due>1?'m':'')+' pra amanhã':''):(P.rev?(P.rvDone?P.rvDone+' de '+P.rvTotal+' feitos · ':'')+P.rev+' conceito'+(P.rev>1?'s':'')+' pra revisar'+(P.due>P.rev?' · '+(P.due-P.rev)+' ficam pra amanhã':''):'Nada pra revisar hoje'),
    why:'Revisar o que você errou na hora certa é o que mais fixa a matéria.',btn:done?'<a class="btn ghost sm" href="#erros/hoje">Ver</a>':(P.rev?'<a class="btn sm" href="#erros/hoje">Revisar</a>':'')});}
  steps.push({done:tf,ic:"quiz",t:"Questões novas: "+P.nova,sub:(tf?'<span style="color:#16A34A">Treino de hoje feito!</span> · ':'')+(P.temas.length?P.temas.map(t=>esc(TG.T[t][0])).join(" · "):"Temas mais cobrados"),
    why:'Escolhidas pelo peso de cada tema '+((u.bancas||[]).length?'em '+esc(u.bancas.join(", ")):'nas provas')+' e pelo seu desempenho. Sem questões repetidas.',btn:'<button class="btn sm'+(tf?' ghost':'')+'" data-act="plan-go">'+(tf?'Fazer mais':'Começar')+'</button>'});
  try{const b0=(u.bancas||[])[0];const d0=b0&&typeof DOSSIES!=="undefined"?DOSSIES.find(x=>x.status==="ok"&&(x.inst===b0||x.banca===bancaQ(b0))):null;const tn=P.temas.length?TG.T[P.temas[0]][0]:null;
    if(d0&&tn&&typeof bibLoad==="function"){const B=bibLoad(d0.id);if(B&&B.temas){const ix=B.temas.slice(0,30).findIndex(x=>x.t===tn);if(ix>=0){const done=bibSeen(d0.id,'t'+ix);
      steps.push({done,ic:"book",t:"Resumo do tema do dia: "+esc(tn),sub:done?'<span style="color:#16A34A">Lido!</span> Dossiê '+esc(d0.inst):'O que '+esc(d0.inst)+' cobra de '+esc(tn)+', com dica de ouro e pegadinha',why:'Leia antes ou depois das questões: 5 minutos que amarram o tema.',btn:'<a class="btn sm'+(done?' ghost':'')+'" href="#dossie/'+d0.id+'" data-act="bib-open" data-id="'+d0.id+'" data-i="'+ix+'">'+(done?'Ver':'Ler resumo')+'</a>'});}}}}catch(e){}
  if(P.simDay){const tds=new Date().toLocaleDateString("pt-BR");const done=(S.sims||[]).some(x=>x.dt===tds&&x.kind!=="lista");
    steps.push({done,ic:"timer",t:"Dia de simulado",sub:done?'<span style="color:#16A34A">Simulado feito hoje!</span>':(P.F.k==="final"?"Na reta final, 2 simulados por semana.":"Na consolidação, 1 simulado por semana."),why:'Treine no tempo real da prova.',btn:'<a class="btn sm ghost" href="#simulados">Simulados</a>'});}
  const nd=steps.filter(x=>x.done).length,all=nd===steps.length;const nx=steps.findIndex(x=>!x.done);
  /* sequência, tempo e acerto */
  let seq=0;try{for(let n=all?0:1;n<400;n++){const dt=new Date(Date.now()-4*3600e3-n*86400e3);const k=dayKey(dt);const D=(S.pl.days||{})[k];if(!diaEst(dt)&&!(D&&D.force)){continue;}if(!D||!D.t||doneOn(k)<D.t)break;seq++;}}catch(e){}
  let hj=0,hok=0;try{Object.values(S.ans).forEach(r=>{if(r.ts&&!r.rv&&dayKey(new Date(r.ts-4*3600e3))===today){hj++;if(r.ok&&!r.chute)hok++;}});}catch(e){}
  const sec=typeof stToday==="function"?stToday():0;
  return '<div class="card plan-card" style="margin-bottom:16px"><div class="row" style="justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap"><div><span class="tag">'+esc(P.F.n)+'</span>'+(P.d!=null?' <span class="tag gray">'+Math.max(0,P.d)+' dias até a prova'+(()=>{const pi=provaInfo(u);return pi.src==="calendario"?' ('+esc(pi.b)+', pelo calendário)':'';})()+'</span>':'')+'<h2 style="margin-top:8px">Seu plano de hoje</h2><p class="sub" style="margin:4px 0 0">'+esc(P.F.d)+'. Carga de hoje: '+P.total+' questões (cerca de '+P.min+' min, contando a leitura dos comentários), com as revisões dentro desse limite.</p></div><div style="min-width:120px;text-align:right"><div style="font-family:Sora;font-weight:800;font-size:28px">'+P.done+'<span class="sub" style="font-size:16px">/'+P.total+'</span></div><div class="sub" style="font-size:13px">feitas hoje</div></div></div>'+
   '<div class="bar-h" style="margin:12px 0 8px"><i style="width:'+pct+'%"></i></div>'+
   '<div class="plan-stats"><span>'+(all?'✅':'📋')+' <b>'+nd+' de '+steps.length+'</b> passos</span><span>🔥 <b>'+seq+'</b> dia'+(seq===1?'':'s')+' seguido'+(seq===1?'':'s')+'</span><span>⏱ <b>'+hms(sec)+'</b> hoje</span>'+(hj?'<span>🎯 <b>'+Math.round(hok/hj*100)+'%</b> de acerto hoje</span>':'')+'</div>'+
   (all?'<div class="plan-fim"><b>🎉 Plano de hoje concluído!</b><span>Você fez tudo que precisava hoje'+(seq>1?' e já são '+seq+' dias seguidos':'')+'. Quer ir além? Faça mais uma rodada de questões ou um simulado.</span></div>':'')+
   (!u.data?'<div class="note" style="margin-bottom:10px">Informe a data da sua prova no <a href="#perfil">perfil</a> pra o plano se ajustar até o dia dela.</div>':'')+
   (P.extra?'<div class="note" style="margin-bottom:10px;background:#FFF6E5">Ficaram '+P.back+' questões pra trás nos últimos dias. Elas foram redistribuídas: +'+P.extra+' hoje e o resto nos próximos dias.</div>':'')+
   '<div class="plan-items">'+steps.map((x,k)=>'<div class="plan-it'+(x.done?' plan-done':'')+(k===nx?' plan-next':'')+'"><span class="plan-n">'+(x.done?'✓':(k+1))+'</span><div style="flex:1;min-width:0">'+(k===nx?'<span class="plan-tag">'+(nd?'Próximo passo':'Comece por aqui')+'</span>':'')+'<b>'+x.t+(x.done?' ✓':'')+'</b><br><span class="sub">'+x.sub+'</span>'+(x.done?'':'<br><span class="sub" style="font-size:12px">'+x.why+'</span>')+'</div>'+x.btn+'</div>').join("")+
   '</div>'+(full?'':'<a class="sub" href="#cronograma" style="font-size:13px;display:inline-block;margin-top:10px">Ver o plano completo até a prova →</a>')+'</div>';}
function vPlano(){const P=planToday();const u=S.user;const d=P.d;
  const fases=[["cob","Cobertura","mais de 90 dias","Passa por todos os temas da banca, priorizando os que mais caem."],["cons","Consolidação","de 90 a 31 dias","Mais revisão e foco nos temas em que você erra. 1 simulado por semana."],["final","Reta final","últimos 30 dias","Metade revisão, temas que mais caem e 2 simulados por semana."]];
  const W=tPeso();const TS=temaStats();const top=Object.entries(W).sort((a,b)=>b[1]-a[1]).slice(0,15);
  const days=[];for(let i=1;i<=7;i++){const dt=new Date();dt.setDate(dt.getDate()+i);days.push(dt);}
  const nm=["Dom","Seg","Ter","Qua","Qui","Sex","Sáb"];
  return '<div class="head"><div><h1>Seu plano</h1><p class="sub">Um plano só, montado pela data da prova, pelas suas '+u.horas+'h por semana em '+esc(diasTxt(u))+', pelo peso de cada tema '+((u.bancas||[]).length?'em '+esc(u.bancas.join(", ")):'nas provas')+' e pelo seu desempenho. Se você atrasar, o que ficou pra trás é redistribuído nos dias seguintes.</p></div><a class="btn ghost" href="#perfil">Ajustar horas e data</a></div>'+
  planCard(true)+
  '<div class="card" style="margin-bottom:16px"><h2>Fases até a prova</h2><div class="grid g3" style="margin-top:10px">'+fases.map(f=>'<div class="card pad-s" style="box-shadow:none;'+(P.F.k===f[0]?'border:2px solid var(--teal);background:#EFFAF8':'background:#F8FBFB')+'"><b>'+f[1]+'</b>'+(P.F.k===f[0]?' <span class="tag ok">você está aqui</span>':'')+'<div class="sub" style="font-size:12px">'+f[2]+'</div><p class="sub" style="margin:6px 0 0;font-size:13px">'+f[3]+'</p></div>').join("")+'</div></div>'+
  '<div class="card" style="margin-bottom:16px"><h2>Próximos 7 dias</h2><div class="tbl-wrap"><table class="t" style="margin-top:8px"><tbody>'+days.map(dt=>{const dd=d!=null?d-Math.round((dt-new Date())/dayMs):null;const f=fase(dd);const off=!diaEst(dt);return '<tr><td><b>'+nm[dt.getDay()]+'</b> '+fmtDate(dayKey(dt))+'</td><td>'+(off?'<span class="sub">Descanso</span>':esc(f.n))+'</td><td>'+(off?'—':P.base+' questões'+(P.extra?' + atraso':''))+'</td><td>'+((f.k==="cons"&&dt.getDay()===6)||(f.k==="final"&&[3,6].includes(dt.getDay()))?'<span class="tag">Simulado</span>':'')+'</td></tr>';}).join("")+'</tbody></table></div><p class="sub" style="font-size:12px;margin:8px 0 0">As revisões do caderno de erros entram dentro dessas questões, não somadas.</p></div>'+
  '<div class="card"><h2>Temas que mais pesam nas suas provas</h2><p class="sub" style="margin:4px 0 10px">O peso decide o que entra no seu treino de cada dia.</p><div class="tbl-wrap"><table class="t"><thead><tr><th>Tema</th><th>Peso</th><th>Seu acerto</th></tr></thead><tbody>'+top.map(([t,w])=>{const st=TS[t];const acc=st&&st.n?Math.round(st.ok/st.n*100):null;return '<tr><td><b>'+esc(TG.T[t][0])+'</b></td><td>'+(Math.round(w*1000)/10)+'%</td><td>'+(acc==null?'<span class="sub">ainda não treinou</span>':acc+'% <span class="sub" style="font-size:12px">('+st.n+')</span>')+'</td></tr>';}).join("")+'</tbody></table></div></div>';}
/* ===== Painel de desempenho (A5) ===== */
/* ---- tipo de questão (painel): pelo comando da questão e formato ---- */
const QTIPO_RX=[["calc","Cálculo",/calcul|dose (máxima|inicial|de ataque|total|diária)|mL\/kg|mg\/kg|gotas|velocidade de infus|quantos|qual (o|a) (valor|volume)/i],["conduta","Conduta e tratamento",/conduta|tratamento|tratar|prescri|método|mais adequad|manejo|abordagem|deve(-se)? ser (feit|realizad|indicad)|indicad[oa] (para|nesse|neste)|próximo passo|melhor op[çc]ão terap/i],["exame","Exames e investigação",/(qual|quais|que|o|os) (melhor |próximo |principal )?exames?\b|exames? (de escolha|inicial|mais|indicad|complementar|padrão)|solicitar|investiga|propedêutica|achados? (esperado|laboratoria|mais prov)|rastreamento|rastreio|será positivo|padrão-ouro|confirma(r|ção) (o|do) diagnóstico/i],["diag","Diagnóstico",/diagnóstic|hipótese|doença (mais prov|apresentad)|quadro (é|clínico (é|sugere))|trata-se de|mais provável|suspeita|caracterizado/i],["fisio","Mecanismo e etiologia",/mecanismo|fatores|causas?\b|fisiopatolog|etiolog|agente|causa (mais|provável)|fator de risco|patogên|microrganismo/i],["sus","Ética, lei e SUS",/\bSUS\b|lei |portaria|ética|bioética|notifica|vigilância|princípio|atenção primária|epidemiolog|sensibilidade|especificidade|incidência|prevalência/i]];
function qTipos(q){if(!q)return [];const e=q.e||"";const ss=e.replace(/\s+/g," ").trim().split(/(?<=[.!?:])\s+(?=[A-ZÁÉÍÓÚÂÊÔÃÕÇ0-9])/);let st=ss[ss.length-1]||"";if(st.length<60&&ss.length>1)st=ss[ss.length-2]+" "+st;st=st.replace(/exame f[íi]sico/gi,"");const t=[];
  QTIPO_RX.forEach(([k,,rx])=>{if(rx.test(st))t.push(k);});
  if(t.includes("conduta")&&t.includes("diag")&&/considerando o diagnóstico|diante d[oa]|frente a/i.test(st))t.splice(t.indexOf("diag"),1);if(!t.length)t.push("outro");
  if(/EXCETO|INCORRETA|NÃO é|NÃO está|INADEQUAD|FALSA|ERRADA/.test(e))t.push("neg");
  if(q.img)t.push("img");
  if(q.tipo==="aberta")t.push("aberta");
  if(e.split(/\s+/).length>180)t.push("longa");
  return t;}
const QTIPO_N={calc:"Cálculo",conduta:"Conduta e tratamento",exame:"Exames e investigação",diag:"Diagnóstico",fisio:"Mecanismo e etiologia",sus:"Ética, lei e SUS",outro:"Conceito direto",neg:"Pegadinha: EXCETO / INCORRETA",img:"Com imagem",aberta:"Discursiva",longa:"Enunciado longo"};
const QTIPO_D={calc:"Treine a fórmula até sair de cabeça e confira as unidades.",conduta:"Revise os fluxogramas de conduta dos temas que mais caem.",exame:"Revise o exame de escolha e o padrão-ouro de cada doença.",diag:"Compare lado a lado os diagnósticos que você confunde.",fisio:"Volte na base: mecanismo explica a conduta.",sus:"Revise leis, princípios do SUS e as fórmulas de epidemiologia.",outro:"Flashcards do caderno de erros fixam esses conceitos.",neg:"Grife o EXCETO/INCORRETA antes de ler as alternativas.",img:"Treine questões com imagem: descreva o achado antes de ver as opções.",aberta:"Use a correção de discursiva e cite os termos-chave.",longa:"Leia primeiro a pergunta no final, depois o caso."};
function tipoStats(){const o={};Object.entries(S.ans).forEach(([id,r])=>{const q=qById(id);if(!q)return;qTipos(q).forEach(k=>{const x=o[k]=o[k]||{n:0,ok:0};x.n++;if(r.ok&&!r.chute)x.ok++;});});return o;}
function tipoCard(){const o=tipoStats();const rows=Object.entries(o).filter(([,v])=>v.n>=3).map(([k,v])=>[k,v,Math.round(v.ok/v.n*100)]).sort((a,b)=>a[2]-b[2]);
  const bar=p=>'<div class="row" style="align-items:center;gap:8px;flex-wrap:nowrap"><div class="bar-h" style="flex:1"><i style="width:'+p+'%;background:'+(p<60?"var(--bad)":"var(--teal)")+'"></i></div><b>'+p+'%</b></div>';
  return '<div class="card" style="margin-bottom:16px"><h2>Tipos de questão que mais te derrubam</h2><p class="sub" style="margin:4px 0 8px">Seu acerto por tipo de pergunta e formato, do mais fraco pro mais forte (mín. 3 questões). Uma questão pode ter mais de um tipo.</p>'+
  (rows.length?'<div class="tbl-wrap"><table class="t"><tbody>'+rows.slice(0,8).map(([k,v,p],i)=>'<tr><td><b>'+esc(QTIPO_N[k]||k)+'</b><br><span class="sub" style="font-size:12px">'+v.n+' questões'+(i<2&&p<70?' · '+esc(QTIPO_D[k]||""):'')+'</span></td><td style="width:40%">'+bar(p)+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">Resolva mais questões pra ver seus tipos mais fracos.</div>')+'</div>';}
function painelHTML(){const TS=temaStats();const ks={};Object.entries(S.ans).forEach(([id,r])=>{const t=qTag(qById(id));if(!t)return;t.k.forEach(k=>{const o=ks[k]=ks[k]||{n:0,ok:0};o.n++;if(r.ok&&!r.chute)o.ok++;});});
  const mon={};Object.values(S.ans).forEach(r=>{if(!r.ts)return;const d=new Date(r.ts);const k=d.getFullYear()+"-"+String(d.getMonth()+1).padStart(2,"0");const o=mon[k]=mon[k]||{n:0,ok:0};o.n++;if(r.ok&&!r.chute)o.ok++;});
  const ms=Object.keys(mon).sort().slice(-8);const MN=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
  const u=S.user||{};const bs=u.bancas||[];
  const tRows=Object.entries(TS).filter(([,v])=>v.n>=2).map(([t,v])=>[+t,v,Math.round(v.ok/v.n*100)]).sort((a,b)=>a[2]-b[2]);
  const kRows=Object.entries(ks).filter(([,v])=>v.n>=2).map(([k,v])=>[+k,v,Math.round(v.ok/v.n*100)]).sort((a,b)=>a[2]-b[2]);
  const bar=p=>'<div class="row" style="align-items:center;gap:8px;flex-wrap:nowrap"><div class="bar-h" style="flex:1"><i style="width:'+p+'%;background:'+(p<60?"var(--bad)":"var(--teal)")+'"></i></div><b>'+p+'%</b></div>';
  return '<div class="card chart" style="margin-bottom:16px"><h2>Evolução mês a mês</h2><p class="sub" style="margin:4px 0 10px">Seu acerto em cada mês. Acerto no chute conta como erro.</p>'+(ms.length?lineChart(ms.map(k=>({label:MN[+k.slice(5)-1]+"/"+k.slice(2,4),value:Math.round(mon[k].ok/mon[k].n*100)})),{unit:"%",label:"Evolução mensal"}):'<div class="empty">Resolva questões pra ver sua evolução.</div>')+'</div>'+
  (bs.length?'<div class="card" style="margin-bottom:16px"><h2>Acerto por prova-alvo</h2><div class="tbl-wrap"><table class="t" style="margin-top:8px"><thead><tr><th>Banca</th><th>Feitas</th><th style="width:45%">Acerto</th><th></th></tr></thead><tbody>'+bs.map(b=>{const bq=bancaQ(b);const L=Object.entries(S.ans).filter(([id])=>{const q=qById(id);return q&&q.banca===bq;});const n=L.length;const ok=L.filter(([,r])=>r.ok&&!r.chute).length;return '<tr><td><b>'+esc(b)+'</b></td><td>'+n+'</td><td>'+(n?bar(Math.round(ok/n*100)):'<span class="sub">ainda não treinou</span>')+'</td><td><button class="btn ghost sm" data-act="qf-banca-go" data-v="'+esc(bq)+'">Treinar</button></td></tr>';}).join("")+'</tbody></table></div></div>':'')+
  '<div class="grid g2" style="margin-bottom:16px"><div class="card"><h2>Acerto por tema</h2><p class="sub" style="margin:4px 0 8px">Temas padronizados, do mais fraco pro mais forte (mín. 2 questões).</p>'+(tRows.length?'<div class="tbl-wrap"><table class="t"><tbody>'+tRows.slice(0,20).map(([t,v,p])=>'<tr><td><b>'+esc(TG.T[t][0])+'</b><br><span class="sub" style="font-size:12px">'+v.n+' questões</span></td><td style="width:45%">'+bar(p)+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">Ainda sem dados.</div>')+'</div>'+
  '<div class="card"><h2>Acerto por conceito</h2><p class="sub" style="margin:4px 0 8px">Os conceitos em que você mais erra (mín. 2 questões).</p>'+(kRows.length?'<div class="tbl-wrap"><table class="t"><tbody>'+kRows.slice(0,20).map(([k,v,p])=>'<tr><td><b>'+esc(kN(k))+'</b><br><span class="sub" style="font-size:12px">'+esc(kTema(k))+' · '+v.n+' questões</span></td><td style="width:40%">'+bar(p)+'</td></tr>').join("")+'</tbody></table></div>':'<div class="empty">Ainda sem dados.</div>')+'</div></div>'+tipoCard();}
function listBanner(){const n=qf.list.length;const done=qf.list.filter(id=>S.ans[id]).length;return '<div class="card pad-s" style="margin-bottom:12px;border:2px solid var(--teal);box-shadow:none"><div class="row" style="justify-content:space-between;align-items:center;gap:10px;flex-wrap:wrap"><div><b>'+esc(qf.listName||"Lista")+'</b> <span class="sub">· '+done+' de '+n+' feitas · sem questões repetidas</span></div><button class="btn ghost sm" data-act="list-exit">Sair da lista</button></div></div>';}
const DEMO_PISTA={"en25-01":["Olhe a fração de ejeção do ecocardiograma: o que ela diz sobre o tipo de insuficiência cardíaca?","A pergunta não é só controlar a pressão: é qual remédio muda a sobrevida nesse tipo de IC, somado ao IECA.","Clonidina e hidralazina isolada não mudam a mortalidade na IC com fração de ejeção reduzida. Dá pra eliminar as duas."],"en25-17":["Junte os achados: traqueia desviada, jugulares túrgidas, hipotensão e murmúrio abolido de um lado só.","Esse quadro ameaça a vida em minutos e a conduta é feita ainda na cena, antes de qualquer exame.","Pericardiocentese é pra tamponamento, que não abole o murmúrio de um lado só. Cricotireoidostomia é pra via aérea, que não é o problema aqui."],"en25-34":["Pense no que a especificidade de 65% significa pra quem não tem a doença.","Numa população com baixa prevalência, quase todo mundo testado é sadio. O que acontece com os resultados positivos?","Sensibilidade alta serve pra triagem, não pra confirmar diagnóstico. Dá pra eliminar a alternativa D."]};
function demoPista(id){const n=(demo.p||{})[id]||0;const ps=(DEMO_PISTA[id]||[]).slice(0,n);return (ps.length?'<div class="pista"><b>💡 Pistas</b> <span class="sub" style="font-size:12px">sem entregar a resposta</span><ol>'+ps.map(x=>'<li>'+esc(x)+'</li>').join("")+'</ol></div>':'')+(n<3?'<div style="margin-top:10px"><button class="btn ghost sm" data-act="demo-pista">'+(n?'💡 Mais uma pista ('+(n+1)+'/3)':'💡 Me dá uma pista')+'</button></div>':'');}
function featClick(a,v,t,e){
  if(featClick2(a,v,t,e))return true;
  if(a==="demo-pista"){const id=DEMO_Q[demo.i];demo.p=demo.p||{};demo.p[id]=Math.min(3,(demo.p[id]||0)+1);const b=document.getElementById("demo-box");if(b)b.innerHTML=demoBox();return true;}
  if(a==="plan-force"){plInit();const k=dayKey();S.pl.days[k]=Object.assign({},S.pl.days[k]||{},{force:1});save();render();return true;}
  if(a==="plan-go"){const P=planToday();const dk=dayKey();plInit();const D=S.pl.days[dk]=S.pl.days[dk]||{};if(!D.ids||!D.ids.filter(id=>qById(id)).length){D.ids=treinoIds(P);}
    /* rodadas: terminou a lista do dia e quer mais? vem uma rodada nova, só com questões que ainda não fez */
    const rounds=[D.ids].concat(D.xr||[]);let r=rounds.length-1;let ids=rounds[r].filter(id=>qById(id));
    if(!ids.length||ids.every(id=>S.ans[id])){if(D.ids.filter(id=>qById(id)).length){const nx=extraIds(P,Math.max(10,P.nova));if(!nx.length){toast("Você já fez todas as questões disponíveis desses temas. Veja o caderno de erros.");return true;}D.xr=(D.xr||[]).concat([nx]);r=D.xr.length;ids=nx;toast("Treino do dia feito! Aqui vão mais "+nx.length+" questões novas.");}else{toast("Você já fez todas as questões desses temas. Veja o caderno de erros.");return true;}}
    let st=ids.findIndex(id=>!S.ans[id]);if(st<0)st=0;if(r===0&&D.pos!=null&&D.pos<ids.length){const p=+D.pos;if(!S.ans[ids[p]])st=p;else{const nx=ids.findIndex((id,i)=>i>p&&!S.ans[id]);st=nx>=0?nx:st;}}
    qf={area:"",tema:"",status:"",banca:"",ano:"",dif:"",foco:"",idx:st,list:ids,listName:r===0?"Treino do dia":"Treino extra "+r};qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};save();location.hash="#questoes";render();return true;}
  if(a==="list-exit"){qf.list=null;qf.listName="";qf.idx=0;qf.foco="auto";save();render();return true;}
  if(a==="qf-banca-go"){qf={area:"",tema:"",status:"nao",banca:v,ano:"",dif:"",foco:"",idx:0};save();location.hash="#questoes";render();return true;}
  if(a==="cx-mark"){cxInit();const k=+t.dataset.k;if(!S.cx[k]&&t.dataset.id){const q=qById(t.dataset.id);if(q)cxAdd(q);}cxMark(k,v);toast(v==="sei"?"Marcado: você já sabe. Volta numa revisão mais espaçada.":"Virou flashcard e entra na revisão.");render();if(t.dataset.id)keepOpen(t.dataset.id);return true;}
  if(a==="rv-pick"){if(rv.show)return true;rv.sel=+t.dataset.i;render();return true;}
  if(a==="rv-guess"){rv.guess=!rv.guess;render();return true;}
  if(a==="rv-answer"){rvAnswer();render();return true;}
  if(a==="rv-next"){rv={k:null};render();window.scrollTo(0,0);return true;}
  if(a==="rv-more"){S.rvMore=dayKey();save();rv={k:null};render();return true;}
  if(a==="fc-nav"){const n=cxActive().filter(([,c])=>c.fc).length||1;flash.i=(flash.i+(+v)+n)%n;flash.flip=false;render();return true;}
  return false;}
document.addEventListener("click",e=>{const sd=document.getElementById("side");if(!sd)return;if(e.target.closest('[data-act="menu"]')){setTimeout(()=>document.body.classList.toggle("menu-open",sd.classList.contains("open")),0);return;}if(sd.classList.contains("open")){if(!sd.contains(e.target)){e.preventDefault();e.stopPropagation();sd.classList.remove("open");document.body.classList.remove("menu-open");}else if(e.target.closest("a[href]")){sd.classList.remove("open");document.body.classList.remove("menu-open");}}},true);
window.addEventListener("hashchange",()=>document.body.classList.remove("menu-open"));
/* ===== Ferramentas da questão, reportar erro, anotações, estatística, modo escuro, páginas legais ===== */
try{if(localStorage.getItem("mr_dark")==="1")document.documentElement.classList.add("dark");}catch(e){}
const isDark=()=>document.documentElement.classList.contains("dark");
const SUN='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4.5"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/></svg>';
const MOON='<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5z"/></svg>';
function dkIcon(cls){const d=isDark();return '<button class="dk-ic '+(cls||'')+'" data-act="dark" aria-label="'+(d?'Ativar modo claro':'Ativar modo escuro')+'" title="'+(d?'Modo claro':'Modo escuro')+'">'+(d?SUN:MOON)+'</button>';}
function openModal(html){closeModal();const d=document.createElement("div");d.id="mr-modal";d.innerHTML='<div class="mr-box" role="dialog" aria-modal="true"><button class="mr-x" data-act="modal-close" aria-label="Fechar">✕</button>'+html+'</div>';d.addEventListener("click",e=>{if(e.target===d)closeModal();});document.body.appendChild(d);}
function closeModal(){const d=document.getElementById("mr-modal");if(d)d.remove();}
function qTools(q){return '<div class="q-tools"><button class="btn ghost sm'+(qview.mk?' on':'')+'" data-act="mk-toggle">🖍 '+(qview.mk?'Grifando: toque nas palavras':'Grifar')+'</button><button class="btn ghost sm" data-act="ref-open">Valores de referência</button><button class="btn ghost sm" data-act="rep-open" data-id="'+q.id+'">⚑ Reportar erro</button></div>';}
function qEnun(q){const parts=String(q.e||"").split(/(\s+)/);const hl=new Set(((S.qhl||{})[q.id])||[]);let wi=-1;
  const html=parts.map(p=>{if(!p||/^\s+$/.test(p))return esc(p);wi++;const on=hl.has(wi);if(qview.mk)return '<span class="hw'+(on?' on':'')+'" data-act="hlw" data-w="'+wi+'">'+esc(p)+'</span>';return on?'<mark class="h1">'+esc(p)+'</mark>':esc(p);}).join("");
  return qTools(q)+'<p class="q-enun'+(qview.mk?' mk':'')+'" data-qid="'+q.id+'">'+html+'</p>';}
const cutX=i=>'<span class="cut-x" data-act="cut" data-i="'+i+'" title="Riscar alternativa" aria-label="Riscar alternativa">✕</span>';
const REF=[["Hemograma",[["Hemoglobina","H 13,5–17,5 g/dL · M 12–15,5 g/dL"],["Hematócrito","H 41–53% · M 36–46%"],["VCM","80–100 fL"],["RDW","11,5–14,5%"],["Leucócitos","4.000–11.000/mm³"],["Plaquetas","150.000–450.000/mm³"],["Reticulócitos","0,5–2,5%"]]],
 ["Eletrólitos e rim",[["Sódio","135–145 mEq/L"],["Potássio","3,5–5,0 mEq/L"],["Cloro","98–107 mEq/L"],["Bicarbonato","22–26 mEq/L"],["Cálcio total","8,5–10,5 mg/dL"],["Cálcio iônico","4,5–5,3 mg/dL"],["Magnésio","1,7–2,4 mg/dL"],["Fósforo","2,5–4,5 mg/dL"],["Ureia","15–40 mg/dL"],["Creatinina","0,6–1,2 mg/dL"],["Ácido úrico","H 3,5–7,2 · M 2,6–6,0 mg/dL"]]],
 ["Gasometria arterial",[["pH","7,35–7,45"],["pCO₂","35–45 mmHg"],["pO₂","80–100 mmHg"],["Bicarbonato","22–26 mEq/L"],["Base excess","−2 a +2"],["Lactato","< 2 mmol/L"],["Ânion gap","8–12 mEq/L (sem K)"]]],
 ["Glicemia e metabolismo",[["Glicemia de jejum","70–99 mg/dL"],["HbA1c","< 5,7%"],["Colesterol LDL (meta varia pelo risco)","< 130 mg/dL"],["Triglicerídeos","< 150 mg/dL"],["Albumina","3,5–5,0 g/dL"]]],
 ["Fígado e pâncreas",[["AST (TGO)","< 40 U/L"],["ALT (TGP)","< 41 U/L"],["Fosfatase alcalina","40–130 U/L"],["GGT","< 50 U/L"],["Bilirrubina total","0,3–1,2 mg/dL"],["Bilirrubina direta","< 0,3 mg/dL"],["Amilase","< 100 U/L"],["Lipase","< 60 U/L"]]],
 ["Coagulação",[["TP / INR","10–13 s / 0,8–1,2"],["TTPa","25–35 s"],["Fibrinogênio","200–400 mg/dL"],["D-dímero","< 500 ng/mL"]]],
 ["Tireoide, ferro e outros",[["TSH","0,4–4,0 mUI/L"],["T4 livre","0,8–1,8 ng/dL"],["Ferritina","H 30–400 · M 15–150 ng/mL"],["Saturação de transferrina","20–50%"],["Vitamina B12","200–900 pg/mL"],["PCR","< 0,5 mg/dL (< 5 mg/L)"],["CPK","< 200 U/L"]]],
 ["Líquor (adulto)",[["Células","< 5/mm³ (linfócitos)"],["Proteína","15–45 mg/dL"],["Glicose","50–80 mg/dL (cerca de 2/3 da glicemia)"],["Pressão de abertura","6–20 cmH₂O"]]],
 ["Sinais vitais (adulto)",[["Pressão arterial","< 120 x 80 mmHg (ótima)"],["Frequência cardíaca","60–100 bpm"],["Frequência respiratória","12–20 irpm"],["Saturação de O₂","≥ 95%"],["Temperatura axilar","35,5–37,3 °C"]]]];
function refHTML(){return '<h2>Valores de referência</h2><p class="sub" style="margin:4px 0 12px">Valores usuais em adultos. Se a questão trouxer os próprios valores de referência, vale o da questão. Laboratórios podem variar um pouco.</p>'+REF.map(([g,rows])=>'<h3 style="margin:14px 0 6px">'+g+'</h3><div class="tbl-wrap"><table class="t"><tbody>'+rows.map(r=>'<tr><td>'+r[0]+'</td><td><b>'+r[1]+'</b></td></tr>').join("")+'</tbody></table></div>').join("");}
const REP_MOT=["Gabarito errado","Comentário errado ou desatualizado","Questão desatualizada (conduta mudou)","Erro de digitação ou imagem faltando","Outro"];
function repHTML(id){const q=qById(id);return '<h2>Reportar erro</h2><p class="sub" style="margin:4px 0 12px">'+(q?esc(q.banca+" "+q.ano+" · Q"+q.num):"")+'. A gente revisa e corrige. Se o gabarito estiver errado, a questão sai do ar até ser revista.</p><div class="chips" id="rep-mot">'+REP_MOT.map((m,i)=>'<button class="chip'+(i===0?' on':'')+'" data-act="rep-mot" data-v="'+esc(m)+'">'+esc(m)+'</button>').join("")+'</div><label class="f" style="margin-top:12px">O que está errado? (opcional)<textarea id="rep-txt" rows="3" style="width:100%" placeholder="Ex.: a diretriz de 2025 mudou a conduta para..."></textarea></label><div class="row" style="justify-content:flex-end;margin-top:12px;gap:8px"><button class="btn ghost" data-act="modal-close">Cancelar</button><button class="btn" data-act="rep-send" data-id="'+id+'">Enviar</button></div>';}
const SUG_MAIL="contato@medrisebr.com";
function sugOpen(){openModal('<h2 style="margin:0 0 4px">Dar sugestão</h2><p class="sub" style="margin:0 0 12px">O que podemos melhorar na MedRise? Ideia, funcionalidade nova, algo que te incomodou… lemos todas.</p><label class="f">Sua sugestão<textarea id="sug-txt" rows="5" style="width:100%" placeholder="Escreva aqui…"></textarea></label><label class="f" style="margin-top:10px">Seu e-mail (opcional, se quiser resposta)<input type="email" id="sug-mail" value="'+esc((sbUser&&sbUser.email)||"")+'" placeholder="voce@email.com"></label><p id="sug-err" style="color:var(--bad);font-size:14px;margin:6px 0 0"></p><div class="row" style="justify-content:flex-end;margin-top:12px;gap:8px"><button class="btn ghost" data-act="modal-close">Cancelar</button><button class="btn" data-act="sug-send">Enviar</button></div>');setTimeout(()=>{const t=document.getElementById("sug-txt");if(t)t.focus();},50);}
async function sugSend(btn){const texto=((document.getElementById("sug-txt")||{}).value||"").trim(),email=((document.getElementById("sug-mail")||{}).value||"").trim();
  if(texto.length<3){document.getElementById("sug-err").textContent="Escreva sua sugestão.";return;}
  btn.disabled=true;btn.textContent="Enviando…";let ok=false;const pagina=location.hash||"#";
  try{if(sb){const {error}=await sb.from("sugestoes").insert({user_id:sbUser?sbUser.id:null,email:email||null,texto,pagina});ok=!error;}}catch(e){}
  try{const r=await fetch("https://formsubmit.co/ajax/"+SUG_MAIL,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({_subject:"Nova sugestão — MedRise",_template:"table",_captcha:"false",Sugestão:texto,"E-mail do aluno":email||"(não informado)",Nome:(S.user&&S.user.nome)||"",Página:pagina,_replyto:email||undefined})});ok=ok||r.ok;}catch(e){}
  closeModal();if(ok){toast("Valeu! Sua sugestão foi enviada.");return;}
  location.href="mailto:contato@medrisebr.com?subject="+encodeURIComponent("Sugestão MedRise")+"&body="+encodeURIComponent(texto);}
async function repSend(id){const mot=(document.querySelector("#rep-mot .chip.on")||{}).dataset;const motivo=mot?mot.v:"Outro";const texto=(document.getElementById("rep-txt")||{}).value||"";
  S.reports=S.reports||[];S.reports.push({qid:id,motivo,texto,ts:Date.now()});save();let ok=false;
  try{if(sb&&sbUser){const {error}=await sb.from("reports").insert({user_id:sbUser.id,qid:id,motivo,texto});ok=!error;}}catch(e){}
  closeModal();if(ok){toast("Obrigado! Recebemos o seu aviso.");return;}
  const q=qById(id);location.href="mailto:contato@medrisebr.com?subject="+encodeURIComponent("Erro na questão "+id)+"&body="+encodeURIComponent((q?q.banca+" "+q.ano+" Q"+q.num+"\n":"")+"Motivo: "+motivo+"\n"+texto);toast("Abrindo seu e-mail pra enviar o aviso");}
function noteBox(q){const v=((S.qnote||{})[q.id])||"";return '<div class="qnote"><b>📝 Minha anotação</b><textarea rows="2" data-note="'+q.id+'" placeholder="Escreva o que você quer lembrar dessa questão">'+esc(v)+'</textarea><span class="sub" style="font-size:12px">Salva sozinha e aparece de novo quando esse conteúdo voltar na revisão.</span></div>';}
function noteView(q){const v=((S.qnote||{})[q.id])||"";return v?'<div class="qnote-v"><b>📝 Sua anotação:</b> '+esc(v)+'</div>':"";}
const QS={};
function statsBox(q){if(q.tipo==="aberta"||!sbUser)return "";const st=QS[q.id];if(st===undefined){QS[q.id]=null;sb.rpc("q_stats",{p_qid:q.id}).then(({data,error})=>{QS[q.id]=error?false:(data||[]);if(route()[0]==="questoes")render();}).catch(()=>{QS[q.id]=false;});return "";}
  if(!st)return "";const tot=st.reduce((a,x)=>a+Number(x.n),0);if(tot<20)return "";const pc=i=>{const r=st.find(x=>x.choice===i);return Math.round((r?Number(r.n):0)/tot*100);};
  return '<div class="qstats"><b>Como os alunos MedRise responderam</b> <span class="sub" style="font-size:12px">('+tot+' respostas)</span><div class="qstats-row">'+q.a.map((_,i)=>'<span class="'+(isOk(q,i)?'ok':'')+'">'+L[i]+' '+pc(i)+'%</span>').join("")+'</div></div>';}
function sendAnswer(id){try{const r=S.ans[id];if(!sb||!sbUser||!r||r.ch==null||r.ch<0)return;S.sent=S.sent||{};if(S.sent[id])return;S.sent[id]=1;sb.from("answers").insert({user_id:sbUser.id,qid:id,choice:r.ch,ok:!!r.ok}).then(()=>{},()=>{});}catch(e){}}
/* páginas legais */
const LEGAL_DT="27/11/2026";
function legalPage(t){const T=t==="termos";const sec=(h,p)=>'<h2 style="margin-top:22px">'+h+'</h2>'+p.map(x=>'<p>'+x+'</p>').join("");
  const body=T?[
   sec("1. O que é a MedRise",["A MedRise é uma plataforma on-line de preparação para provas de residência médica (curso livre), com questões de provas anteriores, comentários, simulados, plano de estudos e ferramentas de revisão. A MedRise não emite diploma nem certificado de curso superior ou de pós-graduação."]),
   sec("2. Conta",["Para usar a área do aluno você cria uma conta com e-mail e senha. A conta é pessoal e intransferível: não é permitido compartilhar o acesso. Você é responsável por manter sua senha em segurança."]),
   sec("3. Planos, pagamento e garantia",["Os planos e preços estão na página inicial. No plano mensal com cartão, a renovação é automática até você cancelar. Você tem 7 dias, contados da compra, para desistir e receber 100% do valor de volta, sem precisar explicar o motivo. Garantia de aprovação: se você não for aprovado na prova para a qual estudou com a MedRise, devolvemos 100% do valor pago. As regras completas (prazo para pedir, comprovação e provas válidas) serão publicadas aqui antes do início das vendas."]),
   sec("4. Conteúdo",["As questões e os gabaritos vêm das provas oficiais publicadas pelas bancas e instituições. A MedRise não tem vínculo com essas bancas ou instituições, e os nomes delas aparecem só para indicar de qual prova é cada questão. As marcas pertencem aos seus donos.","Os comentários, resumos e dossiês são material de estudo produzido pela equipe com base nas diretrizes vigentes. Eles não substituem diretrizes oficiais, protocolos ou o julgamento clínico, e não devem ser usados para decidir condutas com pacientes.","Se encontrar algum erro, use o botão Reportar erro na questão."]),
   sec("5. Tutor com inteligência artificial",["O Tutor, as pistas e a correção de discursivas usam inteligência artificial e podem errar. Use as respostas como apoio ao estudo e confira sempre com o gabarito oficial e com as diretrizes."]),
   sec("6. Uso permitido",["O conteúdo é para uso pessoal de estudo. Não é permitido copiar, revender ou redistribuir o banco de questões, os comentários ou os dossiês, nem usar programas para extrair conteúdo da plataforma."]),
   sec("7. Cancelamento e encerramento",["Você pode cancelar a renovação quando quiser. A MedRise pode suspender contas que violem estes termos."]),
   sec("8. Contato",["Dúvidas: <a href=\"mailto:contato@medrisebr.com\">contato@medrisebr.com</a>."])]:[
   sec("1. Quais dados coletamos",["Dados da conta: nome, e-mail e senha (guardada de forma criptografada pelo nosso provedor de autenticação).","Dados de estudo: especialidade, provas que vai fazer, data da prova, horas por semana, respostas às questões, simulados, anotações, grifos, tempo de estudo e conversas com o Tutor.","Dados técnicos básicos para o site funcionar, como o armazenamento local do navegador, onde guardamos seu progresso no aparelho."]),
   sec("2. Para que usamos",["Para criar e manter sua conta, salvar seu progresso, montar seu plano de estudos, mostrar seu desempenho e responder suas dúvidas. Também usamos as respostas de todos os alunos, de forma agregada e anônima, para mostrar estatísticas como \"quantos por cento marcaram cada alternativa\" e o ranking anônimo."]),
   sec("3. Com quem compartilhamos",["Com empresas que nos ajudam a operar o serviço: hospedagem e banco de dados, provedor de inteligência artificial (recebe o texto da questão e a sua pergunta ao Tutor, sem seu nome ou e-mail) e empresa de pagamentos. Não vendemos seus dados."]),
   sec("4. Seus direitos (LGPD)",["Você pode pedir acesso, correção ou exclusão dos seus dados, e saber com quem eles foram compartilhados, escrevendo para <a href=\"mailto:contato@medrisebr.com\">contato@medrisebr.com</a>. Pedidos de exclusão apagam sua conta e seu histórico."]),
   sec("5. Por quanto tempo guardamos",["Enquanto sua conta estiver ativa. Depois de um pedido de exclusão, apagamos os dados, exceto o que a lei exigir guardar (por exemplo, registros de pagamento)."]),
   sec("6. Segurança",["Usamos conexão criptografada e controle de acesso para que cada aluno veja só os próprios dados."])];
  return '<div class="ob" style="max-width:820px"><a href="#home" class="sub">← Voltar</a><div class="card" style="padding:28px;margin-top:10px"><h1>'+(T?"Termos de Uso":"Política de Privacidade")+'</h1><p class="sub">Atualizado em '+LEGAL_DT+'.</p>'+body.join("")+'<p class="sub" style="margin-top:22px"><a href="#'+(T?"privacidade":"termos")+'">'+(T?"Ver a Política de Privacidade":"Ver os Termos de Uso")+'</a></p></div></div>';}
function featClick2(a,v,t,e){
  if(a==="modal-close"){closeModal();return true;}
  if(a==="ref-open"){openModal(refHTML());return true;}
  if(a==="rep-open"){openModal(repHTML(t.dataset.id));return true;}
  if(a==="rep-mot"){document.querySelectorAll("#rep-mot .chip").forEach(c=>c.classList.toggle("on",c===t));return true;}
  if(a==="rep-send"){repSend(t.dataset.id);return true;}
  if(a==="mk-toggle"){qview.mk=!qview.mk;render();return true;}
  if(a==="hlw"){const p=t.closest("[data-qid]");if(!p)return true;const id=p.dataset.qid,w=+t.dataset.w;S.qhl=S.qhl||{};const L2=S.qhl[id]||[];const i=L2.indexOf(w);if(i>=0)L2.splice(i,1);else L2.push(w);S.qhl[id]=L2;t.classList.toggle("on");save();return true;}
  if(a==="cut"){e.preventDefault();e.stopPropagation();const q=curQ();if(!q)return true;const k=q.id+"_"+t.dataset.i;qview.cut[k]=!qview.cut[k];render();return true;}
  if(a==="dark"){const on=!isDark();document.documentElement.classList.toggle("dark",on);try{localStorage.setItem("mr_dark",on?"1":"0");}catch(x){}render();return true;}
  return false;}
document.addEventListener("input",e=>{const t=e.target;if(t.dataset&&t.dataset.note){S.qnote=S.qnote||{};const v=t.value.trim();if(v)S.qnote[t.dataset.note]=t.value;else delete S.qnote[t.dataset.note];clearTimeout(noteBox._t);noteBox._t=setTimeout(save,600);}});
/*feat-end*/
/* ================= RENDER ================= */
let tick=null;
function render(){
  const root=$("#root");hideBar();
  const [r,p]=route();
  if(r==="nova-senha"){root.innerHTML=vNovaSenha();return;}
  if(ob.ok&&!S.user&&r==="cadastro"){root.innerHTML='<div class="ob"><div style="margin-bottom:26px">'+LOGO_FULL(46)+'</div><div class="card" style="padding:28px;max-width:480px;margin:0 auto;text-align:center"><h1>Confira seu e-mail</h1><p class="sub">Falta só um passo! Mandamos um link de confirmação pra <b>'+esc(ob.ok)+'</b>. Clique nele pra ativar sua conta. Pode confirmar pelo celular: <b>esta tela entra sozinha</b> assim que você confirmar.</p><p class="sub" style="font-size:13px">Aguardando confirmação…</p><p class="sub" style="font-size:13px">Não chegou? Olhe a caixa de spam ou promoções. O remetente é contato@medrisebr.com.</p></div></div>';return;}
  if(r==="assinar"){const ckey=(p||"")+"|"+(ck.m||"cartao");if(ck.key===ckey&&document.getElementById("ck-box"))return;root.innerHTML=vAssinar(p);ck.key=ckey;window.scrollTo(0,0);setTimeout(()=>mountCheckout(p),0);return;}
  if(r==="termos"||r==="privacidade"){root.innerHTML=legalPage(r);window.scrollTo(0,0);return;}if(r==="entrar"&&!S.user){root.innerHTML=vEntrar();return;}
  if(r==="home"||(!S.user&&r!=="cadastro")){/* 1ª vez: a landing já veio pronta no HTML, não remonta */if(!render._pre&&root.innerHTML.indexOf("<!--PRE-->")===0&&root.querySelector(".lp-nav")){render._pre=1;lpReveal();return;}render._pre=1;root.innerHTML=vLanding();lpReveal();return;}
  if(!S.user){root.innerHTML=vOnboard();return;}
  if(PAYWALL&&sbUser&&acc.ok===false&&r!=="perfil"){root.innerHTML=vSemAcesso();return;}
  if(!window.__MR_QD_OK&&window.__mrNeedQD){window.__mrNeedQD();return;}
  try{cxInit();}catch(e){}let html;
  switch(r){
    case "especialidade":html=vEspecialidade();break;
    case "dossies":html=vDossies();break;
    case "dossie":html=vDossie(p);break;
    case "questoes":try{if(qf.listName==="Treino do dia"&&S.pl&&S.pl.days){const D=S.pl.days[dayKey()];if(D&&D.ids&&qf.list&&qf.list.length===D.ids.length&&D.pos!==qf.idx){D.pos=qf.idx;D.pt=Date.now();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}}}}catch(e){}html=vQuestoes();break;
    case "simulados":html=vSimulados();break;
    case "sim":html=vSim();break;
    case "res":html=vRes(p);break;
    case "calendario":html=vCalendario();break;
    case "cronograma":html=vPlano();break;
    case "desempenho":html=vDesempenho();break;
    case "erros":html=vCaderno(p);break;
    case "salvos":html=vSalvos();break;
    case "flashcards":html=vCaderno("flash");break;
    case "ranking":html=vRanking();break;
    case "avisos":html=vAvisos();break;
    case "perfil":html=vPerfil();break;
    case "vespera":html=vVespera();break;
    case "trilha":html=vTrilha();break;
    default:html=vInicio();
  }
  root.innerHTML=shell(html);
  if(r==="dossie")afterDossie();
  if(r==="sim"&&run)save();
  clearInterval(tick);if(r==="sim"&&run){tick=setInterval(()=>{const el=$("#timer");if(!el){clearInterval(tick);return;}const left=Math.max(0,run.end-Date.now());el.textContent=String(Math.floor(left/60000)).padStart(2,"0")+":"+String(Math.floor(left/1000)%60).padStart(2,"0");if(left<=0){clearInterval(tick);finishSim();}},1000);}
}
window.addEventListener("hashchange",()=>{qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};render();window.scrollTo(0,0);});


/* ===== Comentário completo (arquivos cf/<prova>.json, carregados sob demanda) ===== */
const CF_V="621";const CF={},CF_LOAD={};
function cfKey(q){return String(q.id).split("-")[0];}
function cfGet(q){const k=cfKey(q);if(CF[k])return CF[k][q.id]||null;if(!CF_LOAD[k]){CF_LOAD[k]=1;fetch("cf/"+encodeURIComponent(k)+".json?v="+CF_V).then(r=>r.ok?r.json():{}).catch(()=>({})).then(d=>{CF[k]=d||{};if(CF[k][q.id])render();});}return null;}
function cfTab(rows,tit){if(!rows||!rows.length)return "";return (tit?'<div class="cf-h">'+esc(tit)+'</div>':'')+'<div class="resumo"><table><thead><tr>'+rows[0].map(h=>'<th>'+esc(h)+'</th>').join("")+'</tr></thead><tbody>'+rows.slice(1).map(r=>'<tr>'+r.map(c=>'<td>'+esc(c)+'</td>').join("")+'</tr>').join("")+'</tbody></table></div>';}
function comFull(q,oldTab){const f=cfGet(q);
  if(!f)return '<p style="margin:10px 0 0">'+esc(q.com||"")+'</p>'+(oldTab||"");
  const ok=Array.isArray(q.ok)?q.ok:[q.c];let h='<div class="cf">';
  if(f.raz)h+='<div class="cf-h">Por que a '+(q.a&&q.a.length?L[q.c]:"resposta")+' está certa</div><p>'+esc(f.raz)+'</p>';
  if(f.alt&&f.alt.length){h+='<div class="cf-h">Análise das alternativas</div><ul class="cf-alt">'+f.alt.map((x,i)=>{const c=i===q.c||ok.includes(i);return '<li class="'+(c?"ok":"no")+'"><b>'+L[i]+') '+(c?"Correta":"Errada")+'.</b> '+esc(x)+'</li>';}).join("")+'</ul>';}
  if(f.tema&&f.tema.length)h+='<div class="cf-h">Entenda o tema</div>'+f.tema.map(x=>'<p>'+esc(x)+'</p>').join("");
  (f.tabs||[]).forEach(x=>{h+=cfTab(x.r,x.t);});
  if(f.peg)h+='<div class="cf-box peg"><b>Pegadinha de prova</b><p>'+esc(f.peg)+'</p></div>';
  if(f.ouro)h+='<div class="cf-box ouro"><b>Dica de ouro</b><p>'+esc(f.ouro)+'</p></div>';
  if(f.conc&&f.conc.length)h+='<div class="cf-tags">'+(f.sub?'<span class="tag gray">'+esc(f.sub)+'</span>':'')+f.conc.map(c=>'<span class="tag">'+esc(c)+'</span>').join("")+'</div>';
  return h+'</div>';}
/* ================= ACTIONS ================= */
function finishSim(){
  if(!run)return;const by={};AREAS.forEach(a=>by[a]={t:0,o:0});let ok=0;
  run.qs.forEach(id=>{const q=qById(id);const a=run.ans[id];const r=isOk(q,a);by[q.area].t++;if(r){ok++;by[q.area].o++;}if(a!=null){S.ans[id]={ok:r,ch:a,ts:Date.now()};if(r&&run.flag&&run.flag[id])S.ans[id].chute=1;}else S.ans[id]={ok:false,ch:null,ts:Date.now()};});
  run.qs.forEach(id=>onAnswered(id));const d=new Date();S.sims.push({sid:run.sid,nome:run.nome,dt:d.toLocaleDateString("pt-BR"),ok,total:run.qs.length,by,qs:run.qs,ans:run.ans,flag:run.flag||{},secs:Math.round((Date.now()-run.start)/1000)});
  try{if(sb&&sbUser&&run.qs.length>=10)sb.from("sim_results").insert({user_id:sbUser.id,sid:run.sid,nome:run.nome,ok,total:run.qs.length,pct:Math.round(ok/run.qs.length*1000)/10,secs:Math.round((Date.now()-run.start)/1000)}).then(()=>{rk.data=null;});}catch(e){}
  run=null;S.run=null;save();const idx=S.sims.length-1;location.hash="#res/"+idx;
}
document.addEventListener("toggle",e=>{const d=e.target;if(!d||!d.classList||!d.classList.contains("err-it")||!d.open)return;const id=d.dataset.id;if(!id)return;S.rvq=S.rvq||{};if(!d.classList.contains("rev")){S.rvq[id]=Date.now();save();d.classList.add("rev");const ck=d.querySelector(".err-ck");if(ck){ck.textContent="✓";ck.title="Revisada";}const m=d.querySelector(".err-meta");if(m&&!m.querySelector(".err-rvtag"))m.insertAdjacentHTML("beforeend",'<span class="tag ok err-rvtag">Revisada</span>');}},true);
document.addEventListener("click",e=>{
  const t=e.target.closest("[data-act]");if(!t)return;const a=t.dataset.act,v=t.dataset.v;if(featClick(a,v,t,e))return;
  if(a==="st-toggle"){S.stPause=!S.stPause;save();stPaint();return;}
  if(a==="goto-inicio"){location.hash="#inicio";return;}
  if(a==="zoom"){e.preventDefault();e.stopPropagation();const z=document.createElement("div");z.id="zoom";z.innerHTML='<img src="'+t.dataset.src+'" alt="">';z.onclick=()=>z.remove();document.body.appendChild(z);return;}
  if(a==="demo-pick"){const id=DEMO_Q[demo.i];if(demo.show[id])return;demo.sel[id]=+t.dataset.i;$("#demo-box").innerHTML=demoBox();return;}
  if(a==="demo-answer"){demo.show[DEMO_Q[demo.i]]=true;$("#demo-box").innerHTML=demoBox();return;}
  if(a==="demo-go"){demo.i=+t.dataset.i;$("#demo-box").innerHTML=demoBox();return;}
  if(a==="lp-menu"){const m=$("#lp-menu");if(m)m.classList.toggle("open");return;}
  if(a==="menu"){$("#side").classList.toggle("open");return;}
  // onboarding
  if(a==="ob-fase"){ob.fase=v;}
  if(a==="ob-tipo"){ob.tipo=v;}
  if(a==="ob-esp"){if(v==="Outra"){ob.outra=true;ob.esp=(ob.espx||"").trim();ob.tipo="R1";}else{ob.outra=false;ob.esp=v;ob.tipo=PREQ(v)?"":"R1";}}
  if(a==="ob-banca"){ob.bancas=ob.bancas.includes(v)?ob.bancas.filter(x=>x!==v):ob.bancas.concat(v);}
  if(a==="ob-back"){ob.step--;}
  if(a==="ob-next"&&ob.step===3&&sb&&!sbUser){const em=($("#ob-email")||{}).value||"",pw=($("#ob-pass")||{}).value||"";ob.email=em;
    if(!/^\S+@\S+\.\S+$/.test(em)){ob.err="Digite um e-mail válido.";render();return;}if(pw.length<6){ob.err="A senha precisa ter pelo menos 6 caracteres.";render();return;}
    t.disabled=true;t.textContent="Criando sua conta…";
    sb.auth.signUp({email:em,password:pw,options:{data:{nome:ob.nome.trim()}}}).then(async({data,error})=>{
      if(error){ob.err=/registered|already/i.test(error.message)?"Esse e-mail já tem conta. Clique em Entrar.":"Não foi possível criar a conta: "+error.message;render();return;}
      sbUser=data.user;try{fbq("track","CompleteRegistration")}catch(e){}if(!data.session){try{localStorage.setItem("medrise_ob",JSON.stringify({nome:ob.nome.trim(),tipo:ob.tipo,esp:ob.esp,bancas:ob.bancas,data:ob.data,horas:+ob.horas||20,fase:ob.fase,dias:(Array.isArray(ob.dias)&&ob.dias.length?ob.dias:[1,2,3,4,5,6])}));}catch(e){}ob.err="";ob.ok=em;startConfirmWatch(em,pw);render();return;}
      S.user={nome:ob.nome.trim(),tipo:ob.tipo,esp:ob.esp,bancas:ob.bancas,data:ob.data,horas:+ob.horas||20,fase:ob.fase,dias:(Array.isArray(ob.dias)&&ob.dias.length?ob.dias:[1,2,3,4,5,6])};save();await pushState();location.hash="#inicio";render();});return;}
  if(a==="ob-next"){if(ob.step<3){ob.step++;}else{S.user={nome:ob.nome.trim(),tipo:ob.tipo,esp:ob.esp,bancas:ob.bancas,data:ob.data,horas:+ob.horas||20,fase:ob.fase,dias:(Array.isArray(ob.dias)&&ob.dias.length?ob.dias:[1,2,3,4,5,6])};save();location.hash="#inicio";}}
  if(a==="p-dia"){const u=S.user;const x=+t.dataset.v;let d=diasEst(u).slice();d=d.includes(x)?d.filter(y=>y!==x):d.concat(x);if(!d.length){toast("Escolha pelo menos 1 dia.");return;}u.dias=d;save();render();return;}
  if(a==="ob-dia"){const x=+t.dataset.v;let d=Array.isArray(ob.dias)?ob.dias.slice():[1,2,3,4,5,6];d=d.includes(x)?d.filter(y=>y!==x):d.concat(x);if(!d.length){toast("Escolha pelo menos 1 dia.");return;}ob.dias=d;render();return;}
  if(a.startsWith("ob-")){render();return;}
  // questions
  if(a==="pick"){if(qview.show)return;qview.sel=+t.dataset.i;render();return;}
  if(a==="answer"){tutorChat={qid:null,hist:[],loading:false,err:""};const q=filteredQ()[qf.idx];if(qf.status){qf.keep=(qf.keep||[]).concat(q.id);}if(q.tipo==="aberta"){const ta=$("#open-ans");qview.txt=ta?ta.value:"";if(qview.txt.trim()){const G=gradeOpen(q,qview.txt);S.ans[q.id]={ok:G.ok,ch:-1,ts:Date.now(),nota:G.nota,auto:1};onAnswered(q.id);save();}qview.show=true;render();return;}{const ok=isOk(q,qview.sel);const np=qview.pq===q.id&&qview.pistas?qview.pistas.length:0;S.ans[q.id]={ok,ch:qview.sel,ts:Date.now()};if(np)S.ans[q.id].pista=np;if(ok&&(qview.guess||np))S.ans[q.id].chute=1;}onAnswered(q.id);save();qview.show=true;render();return;}
  if(a==="open-grade"){const q=filteredQ()[qf.idx];if(qf.status){qf.keep=(qf.keep||[]).concat(q.id);}S.ans[q.id]={ok:v==="1",ch:-1,ts:Date.now()};onAnswered(q.id);save();render();return;}
  if(a==="qf-foco"){qf.foco=v;qf.keep=null;qf.idx=0;qf.tema="";qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};render();return;}
  if(a==="sim-nivel"){const D=v==="1"?"Fácil":v==="2"?"Média":"Difícil";const sh=a=>a.sort(()=>Math.random()-0.5);let qs=[];
    AREAS.forEach(ar=>{qs=qs.concat(sh(Q.filter(q=>!q.dup&&q.tipo!=="aberta"&&!q.anul&&!q.desat&&!q.ined&&q.area===ar&&DIFF[q.id]===D)).slice(0,4).map(q=>q.id));});sh(qs);
    run={sid:"nivel"+v,nome:"Simulado nível "+v+(v==="1"?" · Aquecimento":v==="2"?" · Intermediário":" · Nível prova"),qs,i:0,ans:{},start:Date.now(),end:Date.now()+qs.length*3*60000};location.hash="#sim";return;}
  if(a==="sim-esp"){const e=espOf();if(!e)return;const m=ESP_MAP[e];const ok=q=>!q.dup&&q.tipo!=="aberta"&&!q.anul&&!q.desat;const sh=a=>a.sort(()=>Math.random()-0.5);
    const T=sh(Q.filter(q=>ok(q)&&espKw(e,q)));const B=sh(Q.filter(q=>ok(q)&&(!q.ined&&m.base.includes(q.area))&&!espKw(e,q)));const nT=m.kw?Math.min(T.length,30):0;const qs=T.slice(0,nT).concat(B.slice(0,50-nT)).map(q=>q.id);sh(qs);
    run={sid:"esp",nome:"Simulado de "+e,qs,i:0,ans:{},start:Date.now(),end:Date.now()+qs.length*3*60000};location.hash="#sim";return;}
  if(a==="trilha-tema"){qf={area:"",tema:t.dataset.v,status:"",banca:"",ano:"",dif:"",foco:"",idx:0};location.hash="#questoes";return;}
  if(a==="qf-banca"){qf={area:"",tema:"",status:"",banca:v,ano:"",dif:"",foco:"auto",idx:0};qfResume();save();return;}
  if(a==="vesp-m"){vesp.m=+v;render();return;}
  if(a==="speak"){let el=null,txt="";if(t.dataset.src==="q"){const q=qById(t.dataset.id);if(q){txt=q.e+" "+(q.a||[]).map((x,i)=>"Alternativa "+L[i]+": "+String(x).replace(/<[^>]+>/g,"")+".").join(" ");if(qview.show&&route()[0]==="questoes"){txt+=" Resposta: "+(q.tipo==="aberta"?(q.resp||""):L[q.c]+", "+String(q.a[q.c]).replace(/<[^>]+>/g,""))+". Comentário: "+(q.com||"");}}}if(t.dataset.src==="vesp")el=$("#vesp-txt");if(t.dataset.src==="trilha")el=$("#trilha-txt");if(t.dataset.src==="doss"){const art=$("#doss");if(art){const h=[...art.querySelectorAll("h2")];const i=h.findIndex(x=>x.id==="d-resumo");if(i>=0){let n=h[i];txt=n.textContent+". ";n=n.nextElementSibling;while(n&&n.tagName!=="H2"){txt+=n.innerText+" ";n=n.nextElementSibling;}}else txt=art.innerText;}}
    if(el)txt=el.innerText;speakText(txt);return;}
  if(a==="pwa-install"){if(window._bip){window._bip.prompt();window._bip=null;}else toast(/iphone|ipad/i.test(navigator.userAgent)?"No iPhone: toque em Compartilhar e depois em Adicionar à Tela de Início":"No Chrome: menu ⋮ e depois Instalar app");return;}
  if(a==="pwa-offline"){if(!navigator.serviceWorker||!navigator.serviceWorker.controller){toast("Abra pelo site medrisebr.com pra baixar o modo offline");return;}const urls=[...new Set(Q.flatMap(q=>(q.img||[]).concat(q.aimg||[])))];navigator.serviceWorker.controller.postMessage({type:"offline-all",urls});toast("Baixando "+urls.length+" imagens pro modo offline…");return;}
  if(a==="tutor"){qview.tutor=true;qview.tutorId=t.dataset.id||null;render();return;}
  if(a==="tutor-auto"){const q=qview.tutorId?qById(qview.tutorId):curQ();if(q)tutorAsk(q,"Não entendi essa questão, me explica de outro jeito.");return;}
  if(a==="tutor-send"){const q=qview.tutorId?qById(qview.tutorId):curQ();const inp=$("#tutor-in");const m=inp?inp.value.trim():"";if(q&&m)tutorAsk(q,m);return;}
  if(a==="ai-grade"){const q=curQ();if(!q)return;qview.aiBusy=true;render();aiCall({modo:"corrigir",q:qPayload(q),resposta:qview.txt}).then(j=>{qview.ai=j;if(j.nota!=null){S.ans[q.id]={ok:j.nota>=7,ch:-1,ts:Date.now(),nota:j.nota,ia:1};save();}}).catch(e=>{qview.ai={erro:e.message==="login"?"Entre na sua conta pra usar a correção por IA.":e.message};}).finally(()=>{qview.aiBusy=false;render();});return;}
  if(a==="ns-save"){const pw=($("#ns-pass")||{}).value||"";if(pw.length<6){auth.msg="A senha precisa ter pelo menos 6 caracteres.";render();return;}auth.busy=true;render();
    sb.auth.updateUser({password:pw}).then(async({error})=>{auth.busy=false;if(error){auth.msg="Não foi possível trocar a senha: "+error.message;render();return;}auth.msg="Pronto! Senha trocada.";auth.recovery=false;await pullState();setTimeout(()=>{auth.msg="";location.hash=S.user?"#inicio":"#cadastro";render();},1200);render();});return;}
  if(a==="au-modo"){auth.modo=v;auth.msg="";render();return;}
  if(a==="au-login"){const em=$("#au-email").value.trim(),pw=$("#au-pass").value;if(!em||!pw){auth.msg="Preencha e-mail e senha.";render();return;}auth.busy=true;render();
    sb.auth.signInWithPassword({email:em,password:pw}).then(async({data,error})=>{auth.busy=false;if(error){auth.msg=/confirm/i.test(error.message)?"Confirme seu e-mail pelo link que enviamos.":"E-mail ou senha incorretos.";render();return;}
      sbUser=data.user;await pullState();await finishPending();ob.ok="";if(pend){clearInterval(pend.iv);pend=null;}if(!S.user){ob.nome=(data.user.user_metadata||{}).nome||"";ob.step=0;location.hash="#cadastro";}else location.hash="#inicio";render();});return;}
  if(a==="au-reset"){const em=$("#au-email").value.trim();if(!em){auth.msg="Digite seu e-mail.";render();return;}auth.busy=true;render();
    sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname+"#perfil"}).then(()=>{auth.busy=false;auth.msg="Link enviado! Confira seu e-mail.";render();});return;}
  if(a==="logout"){(sb?sb.auth.signOut():Promise.resolve()).finally(()=>{sbUser=null;S=blank();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}location.hash="#home";render();});return;}
  if(a==="q-next"||a==="q-prev"){const FL=filteredQ(),n=FL.length;if(a==="q-next"){const cq0=FL[qf.idx];if(cq0&&!S.ans[cq0.id]&&(cq0.tipo==="aberta"?!qview.show:qview.sel==null)){toast(cq0.tipo==="aberta"?"Veja o gabarito antes de passar pra próxima.":"Marque uma alternativa antes de passar pra próxima.");return;}}{const cq=FL[qf.idx];if(cq&&!S.ans[cq.id]&&cq.tipo!=="aberta"&&qview.sel!=null&&!qview.show){const ok=isOk(cq,qview.sel);S.ans[cq.id]={ok,ch:qview.sel,ts:Date.now()};if(ok&&qview.guess)S.ans[cq.id].chute=1;onAnswered(cq.id);save();}}if(a==="q-next"&&qf.idx>=n-1){const resp=FL.filter(q=>S.ans[q.id]).length,falta=n-resp;
    if(qf.list&&qf.list.length&&!resp){toast("Você ainda não respondeu nenhuma questão desta lista.");return;}
    if(qf.list&&qf.list.length&&falta>0){const fi=FL.findIndex(q=>!S.ans[q.id]);openModal('<h2 style="margin:0 0 6px">Finalizar a lista?</h2><p class="sub" style="margin:0 0 14px">Você respondeu <b>'+resp+' de '+n+'</b>. '+falta+(falta>1?' questões ficam':' questão fica')+' sem resposta e não entra'+(falta>1?'m':'')+' na nota.</p><div class="row" style="gap:8px;justify-content:flex-end;flex-wrap:wrap"><button class="btn ghost" id="lf-end">Finalizar assim mesmo</button><button class="btn" id="lf-back">Ir pra primeira sem resposta</button></div>');
      setTimeout(()=>{const e=document.getElementById("lf-end"),b=document.getElementById("lf-back");if(e)e.onclick=()=>{closeModal();qf.done=listSig(FL);listFinish(FL);};if(b)b.onclick=()=>{closeModal();qf.done=null;qf.idx=Math.max(0,fi);qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};save();render();qScroll();};},30);return;}
    qf.done=listSig(FL);listFinish(FL);return;}qf.done=null;qf.idx=Math.max(0,Math.min(n-1,qf.idx+(a==="q-next"?1:-1)));qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};save();render();qScroll();return;}
  if(a==="ql-err"){const L=filteredQ().filter(q=>{const r=S.ans[q.id];return r&&(!r.ok||r.chute);}).map(q=>q.id);qf={area:"",tema:"",status:"",banca:"",ano:"",dif:"",foco:qf.foco,idx:0,list:L,listName:"Erradas da lista"};qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};render();window.scrollTo(0,0);return;}
  if(a==="ql-restart"){qf.done=null;qf.idx=0;qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};render();window.scrollTo(0,0);return;}
  if(a==="ql-new"){qf={area:"",tema:"",status:"",banca:"",ano:"",dif:"",foco:qf.foco,idx:0};qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};render();window.scrollTo(0,0);return;}
  if(a==="save-q"){const id=t.dataset.id;S.saved=S.saved.includes(id)?S.saved.filter(x=>x!==id):S.saved.concat(id);save();toast(S.saved.includes(id)?"Questão salva":"Removida dos salvos");render();return;}
  // simulados
  if(a==="sim-adapt"||a==="qf-20"){let qs,nome;if(a==="sim-adapt"){qs=adaptPick(20);nome="Simulado adaptativo";}else{const L=filteredQ().filter(q=>q.tipo!=="aberta"&&!q.desat);if(!L.length){toast("Nenhuma questão objetiva com esses filtros");return;}qs=dedupe(L.map(q=>q.id).sort(()=>Math.random()-0.5)).slice(0,20);nome="20 questões sorteadas";}
    run={sid:a==="sim-adapt"?"adapt":"sorteio",nome,qs,i:0,ans:{},start:Date.now(),end:Date.now()+qs.length*3*60000};location.hash="#sim";return;}
  if(a==="sim-start"){const s=SIMULADOS.find(x=>x.id===t.dataset.id);run={sid:s.id,nome:s.nome,qs:s.qs.slice(),i:0,ans:{},start:Date.now(),end:Date.now()+s.min*60000};location.hash="#sim";return;}
  if(a==="pista"){const q=curQ();if(q)pistaAsk(q);return;}
  if(a==="mot"){const id=t.dataset.id;const r=S.ans[id];if(r&&!r.ok){if(r.mot===v)delete r.mot;else r.mot=v;save();render();keepOpen(id);}return;}
  if(a==="guess"){qview.guess=!qview.guess;render();return;}
  if(a==="chute-toggle"){const id=t.dataset.id;const r=S.ans[id];if(r&&r.ok){if(r.chute)delete r.chute;else{r.chute=1;onAnswered(id);}save();render();keepOpen(id);}return;}
  if(a==="sim-flag"){run.flag=run.flag||{};const id=run.qs[run.i];if(run.flag[id])delete run.flag[id];else run.flag[id]=1;render();return;}
  if(a==="sim-resume"){closeModal();location.hash="#sim";render();return;}
  if(a==="sim-discard"){if(!t.dataset.sure){t.dataset.sure="1";t.textContent="Descartar mesmo?";return;}run=null;S.run=null;save();render();return;}
  if(a==="sim-pick"){run.ans[run.qs[run.i]]=+t.dataset.i;save();render();return;}
  if(a==="sim-next"){if(run.ans[run.qs[run.i]]==null){toast("Marque uma alternativa pra seguir. Na dúvida, marque a mais provável e use ⚑ Marcar pra revisar.");return;}run.i=Math.min(run.qs.length-1,run.i+1);save();render();qScroll();return;}
  if(a==="sim-prev"){run.i=Math.max(0,run.i-1);save();render();qScroll();return;}
  if(a==="sim-go"){if(+t.dataset.i>run.i&&run.ans[run.qs[run.i]]==null){toast("Marque uma alternativa pra seguir. Na dúvida, marque a mais provável e use ⚑ Marcar pra revisar.");return;}run.i=+t.dataset.i;save();render();qScroll();return;}
  if(a==="res-jump"){const d=document.getElementById("rq"+t.dataset.i);if(d){d.open=true;const tb=document.querySelector(".topbar");const off=(tb&&getComputedStyle(tb).display!=="none"?tb.offsetHeight:0)+10;window.scrollTo(0,d.getBoundingClientRect().top+window.scrollY-off);}return;}
  if(a==="sim-finish"){const miss=run.qs.length-Object.keys(run.ans).length;if(miss>0&&!t.dataset.sure){t.dataset.sure="1";t.textContent="Faltam "+miss+". Entregar mesmo assim?";return;}finishSim();return;}
  // others
  if(a==="ics"){icsProva(v);toast("Arquivo da agenda baixado: abra pra salvar a prova "+v);return;}
  if(a==="ck-m"){ck.m=v;render();return;}
  if(a==="sug-open"){document.body.classList.remove("menu-open");const sd0=document.getElementById("side");if(sd0)sd0.classList.remove("open");sugOpen();return;}
  if(a==="sug-send"){sugSend(t);return;}
  if(a==="bib-retry"){delete BIB[t.dataset.id];render();return;}
  if(a==="bib-open"){const id=t.dataset.id,i=t.dataset.i;e.preventDefault();location.hash="#dossie/"+id;setTimeout(function go(n){const el=document.getElementById("bt-"+i);if(el){el.open=true;const tb=document.querySelector(".topbar");const off=(tb&&getComputedStyle(tb).display!=="none"?tb.offsetHeight:0)+60;window.scrollTo(0,el.getBoundingClientRect().top+window.scrollY-off);}else if((n||0)<20)setTimeout(()=>go((n||0)+1),150);},150);return;}
  if(a==="bib-rq"){const B=BIB[t.dataset.id];const r=B&&B.rep[+t.dataset.i];if(r){qf={area:"",tema:"",status:"",banca:"",ano:"",dif:"",foco:"",idx:0,list:r.qs.filter(id=>qById(id)),listName:B.banca+" · "+r.k};qfResume();save();location.hash="#questoes";}return;}
  if(a==="bib-qs"){const B=BIB[t.dataset.id];const T=B&&B.temas[+t.dataset.t];const su=T&&T.subs.find(x=>x.s===t.dataset.s);if(su){qf={area:"",tema:"",status:"",banca:"",ano:"",dif:"",foco:"",idx:0,list:su.qs.filter(id=>qById(id)),listName:B.banca+" · "+su.s};qfResume();save();location.hash="#questoes";}return;}
  if(a==="ck-pix"){pixCriar();return;}
  if(a==="ck-retry"){e.preventDefault();mountCheckout(ck.k);return;}
  if(a==="ck-signup"){const em=ck.email||"",nome=(($("#ck-nome")||{}).value||"").trim(),pw=($("#ck-pass")||{}).value||"",er=$("#ck-serr");
    if(nome.length<2){er.textContent="Digite seu nome.";return;}if(pw.length<6){er.textContent="A senha precisa ter pelo menos 6 caracteres.";return;}
    t.disabled=true;t.textContent="Criando sua conta…";er.textContent="";
    sb.auth.signUp({email:em,password:pw,options:{data:{nome}}}).then(({data,error})=>{
      if(error){t.disabled=false;t.textContent="Criar minha conta";er.innerHTML=/registered|already/i.test(error.message)?'Esse e-mail já tem conta. <a href="#entrar">Clique aqui pra entrar</a>.':esc("Não foi possível criar a conta: "+error.message);return;}
      try{fbq("track","CompleteRegistration")}catch(e){}sbUser=data.user;ob.nome=nome;ob.step=0;ob.err="";
      if(!data.session){ob.ok=em;startConfirmWatch(em,pw);}location.hash="#cadastro";render();});return;}
  if(a==="ck-copy"){const ta=$("#ck-qr");if(ta){ta.select();try{navigator.clipboard.writeText(ta.value);}catch(e){document.execCommand("copy");}toast("Código PIX copiado");}return;}
  if(a==="acc-recheck"){checkAcc();if(t.tagName!=="A"||!t.getAttribute("href"))return;}
  if(a==="goto"){const lm=$("#lp-menu");if(lm)lm.classList.remove("open");const el=document.getElementById(v);if(el){/* seções montam sob demanda (content-visibility): pula direto e corrige até parar no lugar certo */el.scrollIntoView();let n=0;const fix=()=>{const t=el.getBoundingClientRect().top;if(Math.abs(t)>4&&n++<12){el.scrollIntoView();requestAnimationFrame(fix);}};requestAnimationFrame(fix);}return;}
  if(a==="hl-clear"){delete S.hl[t.dataset.id];S.notes=S.notes.filter(n=>n.id!==t.dataset.id);save();render();toast("Grifos apagados");return;}
  if(a==="err-f"){errF=v;render();return;}
  if(a==="err-unrev"){S.rvq=S.rvq||{};delete S.rvq[v];save();render();return;}
  if(a==="redo-errs"){qf={area:"",tema:"",status:"revisar",idx:0};location.hash="#questoes";return;}
  if(a==="flip"){flash.flip=!flash.flip;render();return;}
  if(a==="card"){const q=dueCards()[flash.i];S.cards[q.id]={due:Date.now()+(+v)*864e5};save();flash.flip=false;render();return;}
  if(a==="p-banca"){const u=S.user;u.bancas=u.bancas.includes(v)?u.bancas.filter(x=>x!==v):u.bancas.concat(v);save();render();return;}
  if(a==="p-save"){qf.foco="auto";qf.idx=0;const u=S.user;u.nome=$("#p-nome").value.trim()||u.nome;const sv=$("#p-esp").value;u.esp=sv==="Outra"?(($("#p-espx").value||"").trim()||u.esp):sv;u.tipo=PREQ(u.esp)?$("#p-tipo").value:"R1";u.data=$("#p-data").value;u.horas=+$("#p-horas").value||u.horas;save();toast("Perfil salvo");render();return;}
  if(a==="reset"){if(!t.dataset.sure){t.dataset.sure="1";t.textContent="Clique de novo pra confirmar";return;}S=blank();try{localStorage.setItem(KEY,JSON.stringify(S));}catch(e){}save();ob={step:0,nome:"",tipo:"R1",esp:"",bancas:[],data:"",horas:20,fase:"Internato"};location.hash="#home";render();return;}
});
document.addEventListener("change",e=>{
  const t=e.target;
  if(t.dataset.vesp){vesp[t.dataset.vesp]=t.value;render();return;}
  if(t.dataset.f){qf[t.dataset.f]=t.value;qf.keep=null;qf.list=null;qf.listName="";if(t.dataset.f==="area")qf.tema="";qf.idx=0;qfResume();qview={txt:"",sel:null,show:false,tutor:false,cut:qview.cut,ai:null,aiBusy:false};save();render();return;}
  if(t.dataset.act==="bib-ck"){S.bibck=S.bibck||{};const o=S.bibck[t.dataset.id]=S.bibck[t.dataset.id]||{};if(t.checked)o[t.dataset.i]=1;else delete o[t.dataset.i];save();return;}
  if(t.dataset.act==="plan-done"){S.plan.done[t.dataset.k]=t.checked;save();return;}
  if(t.id==="p-esp"){const x=$("#p-espx");if(x){x.style.display=t.value==="Outra"?"":"none";if(t.value==="Outra")x.focus();}const w=$("#p-tipo-w");if(w)w.style.display=PREQ(t.value)?"":"none";return;}
  
});
document.addEventListener("input",e=>{const t=e.target;
  if(t.id==="ob-espq"){ob.q=t.value;const qn=t.value.toLowerCase();document.querySelectorAll("#ob-esplist .chip").forEach(c=>{const v=c.dataset.v;c.style.display=(!qn||v==="Outra"||v.toLowerCase().includes(qn))?"":"none";});return;}
  if(t.id==="ob-espx"){ob.espx=t.value;ob.esp=t.value.trim();const b=document.querySelector('[data-act="ob-next"]');if(b)b.disabled=!ob.esp;return;}
  if(t.id==="ob-nome"){ob.nome=t.value;const b=document.querySelector('[data-act="ob-next"]');if(b)b.disabled=!t.value.trim();}
  if(t.id==="ob-data")ob.data=t.value;if(t.id==="ob-horas")ob.horas=t.value;});
document.addEventListener("contextmenu",e=>{const t=e.target.closest('[data-act="pick"]');if(!t||qview.show)return;e.preventDefault();const q=filteredQ()[qf.idx];const k=q.id+"_"+t.dataset.i;qview.cut[k]=!qview.cut[k];render();});
document.addEventListener("keydown",e=>{const t=e.target.closest('[data-act="flip"]');if(t&&(e.key==="Enter"||e.key===" ")){e.preventDefault();t.click();}});

/* ================= HIGHLIGHT ================= */
let selRange=null;
function hideBar(){const b=$("#hlbar");if(b)b.style.display="none";}
document.addEventListener("mouseup",e=>{
  if(e.target.closest("#hlbar"))return;
  const art=document.getElementById("doss");if(!art){hideBar();return;}
  const sel=window.getSelection();if(!sel||sel.isCollapsed||!art.contains(sel.anchorNode)||!art.contains(sel.focusNode)){hideBar();return;}
  selRange=sel.getRangeAt(0).cloneRange();const r=selRange.getBoundingClientRect();const b=$("#hlbar");
  b.style.display="flex";b.style.left=Math.max(8,r.left+r.width/2-90)+"px";b.style.top=Math.max(8,r.top-50)+"px";
});
$("#hlbar").addEventListener("mousedown",e=>e.preventDefault());
$("#hlbar").addEventListener("click",e=>{
  const btn=e.target.closest("[data-hl]");if(!btn||!selRange)return;const art=document.getElementById("doss");if(!art)return;
  let c=btn.dataset.hl,nota="";if(c==="note"){c="h1";}
  const txt=selRange.toString().trim();if(!txt){hideBar();return;}
  const mark=document.createElement("mark");mark.className=c;
  try{mark.appendChild(selRange.extractContents());selRange.insertNode(mark);}catch(err){toast("Não consegui grifar esse trecho");return;}
  window.getSelection().removeAllRanges();hideBar();
  const id=art.dataset.id;S.hl[id]=art.innerHTML.replace(/<div class="chart card" id="d-chart">[\s\S]*?<\/svg><\/div>/, '<div class="chart card" id="d-chart"></div>');
  const n={id,doss:(DOSSIES.find(d=>d.id===id)||{}).nome,txt,c,nota};
  if(btn.dataset.hl==="note"){openNote(n);}else{S.notes.push(n);save();toast("Trecho grifado");}
  afterDossie();
});
function openNote(n){
  const box=document.createElement("div");box.className="card";box.style.cssText="position:fixed;left:50%;top:30%;transform:translateX(-50%);z-index:50;width:min(420px,92vw);box-shadow:0 10px 40px rgba(6,52,63,.3)";
  box.innerHTML='<h3>Nota sobre o trecho</h3><p class="sub" style="margin:6px 0">"'+esc(n.txt.slice(0,120))+'"</p><textarea id="note-t" style="width:100%" placeholder="Escreva sua anotação"></textarea><div class="row" style="justify-content:flex-end;margin-top:10px"><button class="btn ghost sm" id="note-c">Cancelar</button><button class="btn sm" id="note-s">Salvar nota</button></div>';
  document.body.appendChild(box);box.querySelector("#note-t").focus();
  box.querySelector("#note-c").onclick=()=>{S.notes.push(n);save();box.remove();};
  box.querySelector("#note-s").onclick=()=>{n.nota=box.querySelector("#note-t").value.trim();S.notes.push(n);save();box.remove();toast("Nota salva");};
}

render();
window.__mr={Q,SIMULADOS,ESP:Object.keys(ESP_MAP),filteredQ,espPool,qById,espKw,inEspFocus,espOf,get run(){return run},get S(){return S}};
})();
