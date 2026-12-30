

import type { ReactNode } from "react";
import { useEffect, useState, useId } from "react";

import {
  Database,
  SlidersHorizontal,
  BarChart3,
  Layers,
  CircleCheck,
  Rocket,
} from "lucide-react";

import "./LiveDataLab.css";

const stages = [
  {
    title: "Data Collection",
    icon: Database,
    color: "#38bdf8",
  },
  {
    title: "Data Preparation",
    icon: SlidersHorizontal,
    color: "#22d3ee",
  },
  {
    title: "EDA & Insights",
    icon: BarChart3,
    color: "#a78bfa",
  },
  {
    title: "Machine Learning Engine",
    icon: Layers,
    color: "#38bdf8",
  },
  {
    title: "Model Evaluation & Optimization",
    icon: CircleCheck,
    color: "#34d399",
  },
  {
    title: "Model Deployment & MLOps",
    icon: Rocket,
    color: "#a78bfa",
  },
];


const cyan = "#67e8f9", green = "#34d399", purple = "#a78bfa";
function Panel({x,y,w,h,title}: {x:number;y:number;w:number;h:number;title:string}) {
 return <g><rect x={x} y={y} width={w} height={h} rx="12" fill="#10243a" stroke="#31516e"/><text x={x+w/2} y={y+23} textAnchor="middle" fill={cyan} fontSize="12" fontWeight="bold">{title}</text></g>;
}
function Label({x,y,children,color="#cbd5e1",size=12}: {x:number;y:number;children:ReactNode;color?:string;size?:number}) {
 return <text x={x} y={y} fill={color} fontSize={size} textAnchor="middle">{children}</text>;
}
function Flow({x,y,to,p}: {x:number;y:number;to:number;p:number}) {
 return <g><path d={`M${x} ${y}H${to}`} stroke={cyan} opacity=".6"/>{[0,.33,.66].map((v,i)=><circle key={i} cx={x+(to-x)*((p*4+v)%1)} cy={y} r="3" fill={cyan}/>)}</g>;
}
function Gear({x,y,p}: {x:number;y:number;p:number}) {
 return <g transform={`translate(${x} ${y}) rotate(${p*720})`} stroke={cyan} fill="#173b54">{Array.from({length:8},(_,i)=><rect key={i} x="-5" y="-29" width="10" height="12" rx="2" transform={`rotate(${i*45})`}/>)}<circle r="22"/><circle r="8" fill="#071321"/></g>;
}
function Store({x,y}: {x:number;y:number}) {return <g transform={`translate(${x} ${y})`} stroke={cyan}><path d="M-30 0V45Q0 65 30 45V0" fill="#153f5d"/><ellipse rx="30" ry="10" fill="#285e7d"/><path d="M-30 15Q0 35 30 15M-30 30Q0 50 30 30" fill="none"/></g>}
function PreparationStage({p}: {p:number}) {
 const width = 850;
 const center=(i:number)=>width*(i+.5)/6;
 return <div className="ldl-premium-scene"><svg viewBox={`0 0 ${width} 430`} preserveAspectRatio="xMidYMid meet" className="ldl-premium-svg" role="img" aria-label="Data preparation pipeline">
 <defs><pattern id="prepGrid" width="36" height="36" patternUnits="userSpaceOnUse"><path d="M36 0H0V36" fill="none" stroke="#38bdf8" opacity=".07"/></pattern></defs>
 <rect width={width} height="430" fill="url(#prepGrid)"/>
 <text x={width/2} y="38" textAnchor="middle" fill="#bae6fd" fontSize="24" fontWeight="bold" letterSpacing="2">DATA PREPARATION PIPELINE</text>
  <defs>
    <linearGradient id="prepStream"><stop stopColor="#22d3ee"/><stop offset=".5" stopColor="#a78bfa"/><stop offset="1" stopColor="#34d399"/></linearGradient>
    <linearGradient id="prepTile" x2="0%" y2="100%"><stop stopColor="#23445d"/><stop offset="1" stopColor="#10243a"/></linearGradient>
    <filter id="prepGlow"><feGaussianBlur stdDeviation="3"/></filter>
  </defs>
  {Array.from({length:5},(_,i)=>{const x=center(i), next=center(i+1), dx=next-x; const d=`M${x} 220 C${x+dx*.35} 220 ${x+dx*.22} 285 ${x+dx*.5} 285 S${x+dx*.65} 220 ${next} 220`;return <g key={i}><path d={d} fill="none" stroke="url(#prepStream)" strokeWidth="12" opacity=".35" filter="url(#prepGlow)"/><path d={d} fill="none" stroke="url(#prepStream)" strokeWidth="3"/>{[0,.5].map((offset,j)=>{const t=(p*4+offset+i*.13)%1; const q=t<.5?t*2:(t-.5)*2; const u=1-q; const xs=t<.5?[x,x+dx*.35,x+dx*.22,x+dx*.5]:[x+dx*.5,x+dx*.78,x+dx*.65,next]; const ys=t<.5?[220,220,285,285]:[285,285,220,220]; const bez=(v:number[])=>u**3*v[0]+3*u*u*q*v[1]+3*u*q*q*v[2]+q**3*v[3];return <circle key={j} cx={bez(xs)} cy={bez(ys)} r="4" fill="#baf6ff"/>})}</g>})}
  {['CSV','SQL','JSON'].map((v,i)=><g key={v} transform={`translate(${center(0)-42+(i===1?49:i===2?24:0)} ${i===2?173:120})`}><rect width="35" height="45" rx="4" fill="url(#prepTile)" stroke="#60a5fa"/><Label x={17.5} y={26} size={10}>{v}</Label></g>)}
  <g transform={`translate(${center(1)} 165)`} stroke={cyan} fill="#16445a"><path d="M-48 0L-15 52V90H15V52L48 0Z"/><ellipse rx="48" ry="13"/>{[0,1,2].map(i=><rect key={i} x={-20+i*18} y={18+(p*65+i*12)%36} width="8" height="8" fill={cyan} stroke="none"/>)}</g>
  <g transform={`translate(${center(2)} 220)`} stroke="#5794ae"><path d="M0-43L48-20 0 4-48-20Z" fill="#35677d"/><path d="M-48-20L0 4V65L-48 40Z" fill="#153e55"/><path d="M0 4L48-20V40L0 65Z" fill="#102b40"/>{[0,1,2].map(i=><rect key={i} x={-25+i*21} y={-40-(i===1?12:0)-Math.sin(p*12+i)*5} width="15" height="15" fill="#60a5fa"/>)}<text x="-23" y="23" fill={green} fontSize="26" stroke="none">✓</text></g>
  <g transform={`translate(${center(3)} 220)`}><rect x="-43" y="-46" width="86" height="78" rx="10" fill="url(#prepTile)" stroke="#38bdf8"/><g transform={`translate(0 -20) rotate(${p*720})`} fill={purple}>{Array.from({length:8},(_,i)=><rect key={i} x="-5" y="-29" width="10" height="12" transform={`rotate(${i*45})`}/>)}<circle r="22" fill="none" stroke={purple} strokeWidth="5"/><circle r="8"/></g></g>
  <g transform={`translate(${center(4)} 185)`}><rect x="-34" y="-50" width="68" height="108" rx="8" fill="url(#prepTile)" stroke={cyan}/><rect x="-15" y="-57" width="30" height="13" rx="4" fill="#60a5fa"/>{[0,1,2].map(i=><g key={i} opacity={p>.4+i*.13?1:.35}><text x="-25" y={-15+i*28} fill={green} fontSize="23">✓</text><path d={`M-2 ${-22+i*28}H22`} stroke="#94a3b8" strokeWidth="3"/></g>)}</g>
  <g transform={`translate(${center(5)} 220)`}><rect x="-38" y="-76" width="76" height="103" rx="8" fill="url(#prepTile)" stroke="#60a5fa"/><circle cy="-27" r="25" stroke={cyan} strokeWidth="2" fill="none"/><circle cy="-27" r="15" stroke={green} strokeWidth="3" strokeDasharray="8 5" fill="none" transform={`rotate(${p*720} 0 -27)`}/><circle cy="-27" r="6" fill={cyan}/></g>
  {['RAW DATA','INGESTION','DATA CLEANING','TRANSFORMATION','VALIDATION','PREPARED DATA'].map((v,i)=><g key={v}><Label x={center(i)} y={330} size={14}>{v}</Label><Label x={center(i)} y={350} color={cyan} size={12}>{['Multiple sources','Merge datasets','Nulls & duplicates','Normalize & scale','Quality checks','clean_data.csv'][i]}</Label></g>)}
 <rect x="20" y="380" width={width-40} height="5" rx="3" fill="#243b50"/><rect x="20" y="380" width={(width-40)*p} height="5" rx="3" fill="url(#prepStream)"/><text x="20" y="407" fill={cyan} fontSize="13" fontFamily="monospace">{'> '+['Ingesting raw data','Removing duplicates','Filling missing values','Normalizing features','Validating schema','Prepared dataset ready'][Math.min(5,Math.floor(p*6))]}</text><text x={width-20} y="407" fill={green} textAnchor="end" fontSize="14">{Math.round(p*100)}%</text>
 </svg></div>;
}

function PremiumStage({stage,p}: {stage:number;p:number}) {
 const gridId = useId();
 const titles=["","DATA PREPARATION PIPELINE","EDA & INSIGHTS ENGINE","MACHINE LEARNING ENGINE","MODEL EVALUATION & OPTIMIZATION","MODEL DEPLOYMENT & MLOPS"];
 const phases=[[],["Ingesting raw data","Removing duplicates","Filling missing values","Normalizing features","Validating schema","Prepared dataset ready"],["Loading clean data","Analyzing distributions","Identifying trends","Computing correlations","Detecting outliers","Insights ready"],["Selecting features","Encoding and scaling","Splitting train / test","Training candidates","Cross-validating models","Best model selected"],["Loading baseline","Evaluating validation predictions","Analyzing ROC curve","Searching hyperparameters","Cross-validating candidates","Final test evaluation"],["Packaging model","Building container","Running CI tests","Releasing API","Serving predictions","Monitoring service"]];
 return <div className="ldl-premium-scene"><svg viewBox="0 0 850 430" preserveAspectRatio="xMidYMid meet" className="ldl-premium-svg" role="img" aria-label={titles[stage]}>
 <defs><pattern id={gridId} width="24" height="24" patternUnits="userSpaceOnUse"><path d="M24 0H0V24" fill="none" stroke="#38bdf8" opacity=".07"/></pattern></defs><rect width="850" height="430" fill={`url(#${gridId})`}/>
 <Label x={425} y={30} color={cyan} size={21}>{titles[stage]}</Label><Label x={425} y={49} size={10}>INTERACTIVE WORKFLOW • ILLUSTRATIVE DATA</Label>

 {stage===2 && <>
 <Panel x={12} y={75} w={145} h={280} title="Prepared data"/><Store x={84} y={145}/><Label x={84} y={235}>clean_data.csv</Label><Label x={84} y={260} color={green}>1,500 sample rows</Label><Flow x={157} to={174} y={210} p={p}/>
 {['Distribution','Trend analysis','Correlation','Outlier detection'].map((t,i)=><Panel key={t} x={174+(i%2)*236} y={75+Math.floor(i/2)*145} w={226} h={135} title={t}/>)}
 {[25,48,72,96,83,61,35,18].map((v,i)=><rect key={i} x={191+i*24} y={195-v*.75*Math.min(1,p*4)} width="16" height={v*.75*Math.min(1,p*4)} rx="3" fill={cyan}/>)}
 <polyline points="425,190 450,175 475,181 500,145 525,155 550,125 575,135 610,110" fill="none" stroke={green} strokeWidth="3" pathLength="100" strokeDasharray={`${Math.min(100,p*250)} 100`}/>
 {Array.from({length:16},(_,i)=><rect key={i} x={235+i%4*24} y={250+Math.floor(i/4)*22} width="20" height="18" rx="2" fill={i%5===0?cyan:purple} opacity={Math.min(1,p*3)*(.25+(i%5)*.16)}/>)}
 {Array.from({length:24},(_,i)=><circle key={i} cx={425+(i*47)%180} cy={255+(i*31)%75} r="3" fill={i>20?"#fbbf24":cyan} opacity={Math.min(1,p*2)}/>)}
 <Panel x={655} y={75} w={183} h={280} title="Key insights"/>{['Patterns found','Positive trend','Strong correlation','3 outliers found'].map((t,i)=><Label key={t} x={746} y={130+i*49} color={p>(i+1)/5?green:"#64748b"} size={11}>{p>(i+1)/5?'✓ ':'○ '}{t}</Label>)}
 </>}
 {stage===3 && <>
 <Panel x={12} y={75} w={190} h={280} title="Feature engineering"/>{['Feature selection','Categorical encoding','Scaling','Target variable'].map((t,i)=><Label key={t} x={107} y={130+i*48} color={p>i*.12?green:cyan}>{t}</Label>)}
 <Panel x={215} y={75} w={150} h={280} title="Train / test split"/><circle cx="290" cy="180" r="45" fill="none" stroke={purple} strokeWidth="15"/><circle cx="290" cy="180" r="45" fill="none" stroke={cyan} strokeWidth="15" pathLength="100" strokeDasharray={`${80*Math.min(1,p*4)} 100`} transform="rotate(-90 290 180)"/><Label x={290} y={185}>80 / 20</Label><Label x={290} y={260}>Train / held-out test</Label>
 <Panel x={378} y={75} w={275} h={280} title="Candidate training"/>{[0,1,2].flatMap(a=>[0,1,2,3].map(b=><line key={`${a}-${b}`} x1="410" y1={125+a*30} x2="510" y2={115+b*27} stroke={cyan} opacity={.2+.6*Math.abs(Math.sin(p*20+a+b))}/>))}{[0,1,2,3].flatMap(a=>[0,1].map(b=><line key={`${a}-${b}`} x1="510" y1={115+a*27} x2="610" y2={140+b*40} stroke={purple}/>))}{[[410,3,125,30],[510,4,115,27],[610,2,140,40]].flatMap(([x,n,y,d])=>Array.from({length:n},(_,i)=><circle key={`${x}-${i}`} cx={x} cy={y+i*d} r="7" fill="#173b54" stroke={cyan}/>))}
 {['Logistic regression','Random forest','Gradient boosting'].map((t,i)=><g key={t}><text x="392" y={235+i*37} fill="#cbd5e1" fontSize="10">{t}</text><rect x="392" y={242+i*37} width={240*[.88,.94,.92][i]*Math.min(1,p*2)} height="6" rx="3" fill={i===1?green:purple}/></g>)}
 <Panel x={666} y={75} w={172} h={280} title="Best model"/><Gear x={752} y={160} p={p}/><Label x={752} y={230}>Random Forest</Label><Label x={752} y={270} color={green} size={26}>{(94*Math.min(1,p*1.2)).toFixed(1)}%</Label><Label x={752} y={294} size={10}>Demo validation score</Label>
 </>}
 {stage===4 && <>
 <Panel x={12} y={75} w={135} h={280} title="Baseline model"/><Gear x={79} y={155} p={p}/><Label x={79} y={225}>Random Forest</Label><Label x={79} y={260} color={cyan} size={24}>94%</Label><Label x={79} y={280} size={10}>Baseline CV score</Label>
 <Panel x={159} y={75} w={220} h={135} title="Final test matrix"/>{[146,4,5,145].map((v,i)=><g key={i}><rect x={218+i%2*52} y={108+Math.floor(i/2)*43} width="48" height="39" rx="4" fill={i%3===0?"#155e63":"#533c66"}/><Label x={242+i%2*52} y={133+Math.floor(i/2)*43}>{v}</Label></g>)}
 <Panel x={159} y={220} w={220} h={135} title="Demo ROC • AUC 0.98"/><path d="M180 335H360M180 335V255M180 335L360 255" stroke="#64748b" fill="none"/><path d="M180 335Q185 260 215 258T360 255" stroke={green} strokeWidth="3" fill="none" pathLength="100" strokeDasharray={`${p*100} 100`}/>
 <Panel x={391} y={75} w={240} h={280} title="Hyperparameter search"/>{['Trees','Max depth','Min samples split'].map((t,i)=><g key={t}><text x="405" y={130+i*48} fill="#cbd5e1" fontSize="11">{t}: {Math.round([100,5,2][i]+p*[200,7,2][i])}</text><rect x="405" y={140+i*48} width="210" height="5" rx="2" fill="#31516e"/><rect x="405" y={140+i*48} width={210*(.2+.7*p)} height="5" rx="2" fill={cyan}/><circle cx={405+210*(.2+.7*p)} cy={142+i*48} r="5" fill={cyan}/></g>)}<Gear x={511} y={290} p={p}/><Label x={511} y={335} size={10}>Grid search • 5-fold CV</Label>
 <Panel x={643} y={75} w={195} h={280} title="Optimized model"/><circle cx="740" cy="170" r="47" stroke="#31516e" strokeWidth="10" fill="none"/><circle cx="740" cy="170" r="47" stroke={green} strokeWidth="10" fill="none" pathLength="100" strokeDasharray={`${94+3*p} 100`} transform="rotate(-90 740 170)"/><Label x={740} y={177} color={green} size={24}>{(94+3*p).toFixed(1)}%</Label>{['Precision 96.7%','Recall 97.3%','F1 97.0%'].map((t,i)=><Label key={t} x={740} y={250+i*30} color={p>.85?green:"#64748b"}>{t}</Label>)}
 </>}
 {stage===5 && <>
 {['Model package','Docker container','CI/CD pipeline','Cloud API','Live monitoring'].map((t,i)=><g key={t}><Panel x={12+i*166} y={75} w={158} h={280} title={t}/>{i<4&&<Flow x={170+i*166} to={178+i*166} y={205} p={p}/>}</g>)}
 <Gear x={91} y={155} p={p}/><Label x={91} y={225}>model.pkl</Label><Label x={91} y={250} color={green}>v1.0.0</Label><Label x={91} y={280} color={green}>97% demo accuracy</Label>
 <g transform="translate(257 165)" stroke={cyan} fill="#173b54"><path d="M-48-25L0-45 48-25V30L0 50-48 30Z M-48-25L0-5 48-25M0-5V50"/>{[-30,-15,0,15,30].map(x=><path key={x} d={`M${x} -17V22`} opacity=".5"/>)}</g><Label x={257} y={250}>Container image</Label>
 {['Build','Test','Validate','Release'].map((t,i)=><Label key={t} x={423} y={135+i*48} color={p>.15+i*.13?green:cyan}>{p>.15+i*.13?'✓':'○'} {t}</Label>)}
 <g transform="translate(589 155)">{[0,1,2].map(i=><g key={i}><rect x="-48" y={i*30-30} width="96" height="24" rx="5" fill="#173b54" stroke={cyan}/><circle cx="35" cy={i*30-18} r="4" fill={green} opacity={.5+.5*Math.abs(Math.sin(p*30+i))}/></g>)}</g><Label x={589} y={250}>REST /predict</Label><Label x={589} y={280} color={green}>{p>.6?'● ONLINE':'STARTING'}</Label>
 <Label x={755} y={135} color={green} size={25}>{Math.floor(p*48)}</Label><Label x={755} y={153} size={10}>Demo requests</Label><polyline points={Array.from({length:16},(_,i)=>`${688+i*9},${210-25*Math.sin(i*.8+p*10)-i}`).join(' ')} stroke={cyan} fill="none" strokeWidth="2"/>{['Latency 24 ms','Uptime 99.9%','Drift stable','System healthy'].map((t,i)=><Label key={t} x={755} y={245+i*25} color={green} size={11}>{t}</Label>)}
 </>}
 <rect x="16" y="380" width="818" height="5" rx="3" fill="#243b50"/><rect x="16" y="380" width={818*p} height="5" rx="3" fill={cyan}/><text x="16" y="407" fill={cyan} fontSize="11" fontFamily="monospace">{'> '+phases[stage][Math.min(5,Math.floor(p*6))]}</text><text x="834" y="407" fill={green} textAnchor="end" fontSize="12">{Math.round(p*100)}%</text>
 </svg></div>;
}




// Pass progress (0–1) from LiveDataLab to synchronize with its six-stage clock.
function DataCollection({ progress, paused = false }: { progress?: number; paused?: boolean }) {
  const uid = useId().replace(/:/g, "");
  const [elapsed, setElapsed] = useState(0);
  useEffect(() => {
    if (paused || progress !== undefined) return;
    let frame = 0, last = performance.now();
    const animate = (now: number) => {
      const delta = Math.min(now - last, 100); last = now;
      setElapsed(t => (t + delta) % 6000);
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused, progress]);
  const p = Math.max(0, Math.min(1, progress ?? elapsed / 6000));
  return (
<div className="dc-scene">
              <svg
                viewBox="0 0 850 430" preserveAspectRatio="xMidYMid meet"
                className="dc-svg"
                role="img"
                aria-label="Intelligent data collection hub"
              >
                <defs>
                  <linearGradient id={uid + "-dcLine"}>
                    <stop stopColor="#818cf8" />
                    <stop offset=".5" stopColor="#22d3ee" />
                    <stop offset="1" stopColor="#34d399" />
                  </linearGradient>

                  <linearGradient id={uid + "-dcPanel"} x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop stopColor="#142f49" />
                    <stop offset="1" stopColor="#09192c" />
                  </linearGradient>

                  <radialGradient id={uid + "-dcCore"}>
                    <stop stopColor="#38bdf8" stopOpacity=".35" />
                    <stop offset="1" stopColor="#0c2039" />
                  </radialGradient>

                  <filter id={uid + "-dcGlow"}>
                    <feGaussianBlur stdDeviation="3" result="blur" />
                    <feMerge>
                      <feMergeNode in="blur" />
                      <feMergeNode in="SourceGraphic" />
                    </feMerge>
                  </filter>

                  <pattern
                    id={uid + "-dcGrid"}
                    width="24"
                    height="24"
                    patternUnits="userSpaceOnUse"
                  >
                    <path
                      d="M24 0H0V24"
                      fill="none"
                      stroke="#38bdf8"
                      strokeOpacity=".07"
                    />
                  </pattern>
                </defs>

                <rect width="850" height="430" fill={`url(#${uid}-dcGrid)`} />

                <text
                  x="425"
                  y="29"
                  textAnchor="middle"
                  fill="#bae6fd"
                  fontSize="21"
                  fontWeight="bold"
                  letterSpacing="2"
                >
                  INTELLIGENT DATA COLLECTION HUB
                </text>

                <text
                  x="425"
                  y="48"
                  textAnchor="middle"
                  fill="#648ca9"
                  fontSize="10"
                  letterSpacing="3"
                >
                  MULTI-SOURCE DATA INGESTION SYSTEM
                </text>

                {/* DATA SOURCES */}

                {[
                  {
                    name: "REST APIs",
                    sub: "JSON / HTTP",
                    color: "#22d3ee",
                    icon: "M-5-7L-12 0-5 7M5-7L12 0 5 7M2-10L-2 10",
                  },
                  {
                    name: "SQL Databases",
                    sub: "Structured records",
                    color: "#60a5fa",
                    icon: "M-12-7A12 5 0 1 0 12-7A12 5 0 1 0-12-7M-12-7V9Q0 19 12 9V-7M-12 1Q0 11 12 1",
                  },
                  {
                    name: "CSV / Excel",
                    sub: "Tabular datasets",
                    color: "#34d399",
                    icon: "M-11-13H11V13H-11ZM-11-4H11M-11 4H11M-3-13V13M4-13V13",
                  },
                  {
                    name: "Web Scraping",
                    sub: "HTML extraction",
                    color: "#a78bfa",
                    icon: "M-13-11H13V11H-13ZM-13-4H13M-7 3L-3 7 7-1",
                  },
                  {
                    name: "Cloud Storage",
                    sub: "Files and objects",
                    color: "#38bdf8",
                    icon: "M-10 8C-23 8-20-8-10-7C-8-21 10-17 10-5C24-8 24 8 10 8Z",
                  },
                  {
                    name: "Streaming Data",
                    sub: "Real-time events",
                    color: "#fbbf24",
                    icon: "M-14 0H-8L-3-11 3 11 8 0H14",
                  },
                ].map((source, i) => {
                  const y = 71 + i * 48;
                  const active = p * 36 >= i;
                  const endY = 205 + (i - 2.5) * 18;

                  return (
                    <g
                      key={source.name}
                      opacity={active ? 1 : 0.25}
                    >
                      <rect
                        x="16"
                        y={y}
                        width="186"
                        height="41"
                        rx="7"
                        fill={`url(#${uid}-dcPanel)`}
                        stroke={source.color}
                        strokeOpacity=".6"
                      />

                      <rect
                        x="24"
                        y={y + 5}
                        width="32"
                        height="31"
                        rx="6"
                        fill={source.color}
                        fillOpacity=".1"
                      />

                      <path
                        d={source.icon}
                        transform={`translate(40 ${y + 20})`}
                        stroke={source.color}
                        strokeWidth="1.6"
                        fill="none"
                      />

                      <text
                        x="65"
                        y={y + 16}
                        fill="#e2e8f0"
                        fontSize="12"
                        fontWeight="bold"
                      >
                        {source.name}
                      </text>

                      <text
                        x="65"
                        y={y + 30}
                        fill="#8faec6"
                        fontSize="9"
                      >
                        {source.sub}
                      </text>

                      <circle
                        cx="190"
                        cy={y + 20}
                        r="3"
                        fill={source.color}
                        filter={`url(#${uid}-dcGlow)`}
                      />

                      {/* GLOWING DATA STREAM */}

                      <path
                        d={`M202 ${y + 20}
                            C260 ${y + 20}
                            280 ${endY}
                            348 ${endY}`}
                        stroke={source.color}
                        strokeWidth="7"
                        strokeOpacity=".08"
                        fill="none"
                      />

                      <path
                        d={`M202 ${y + 20}
                            C260 ${y + 20}
                            280 ${endY}
                            348 ${endY}`}
                        stroke={source.color}
                        strokeWidth="1.5"
                        strokeOpacity=".8"
                        fill="none"
                      />

                      {/* MOVING DATA PARTICLES */}

                      {active && p >= 1/6 &&
                        [0, 1, 2, 3].map((j) => {
                          const t = (p * 4 + j / 4) % 1;
                          const u = 1 - t;

                          const px =
                            u ** 3 * 202 +
                            3 * u ** 2 * t * 260 +
                            3 * u * t ** 2 * 280 +
                            t ** 3 * 348;

                          const py =
                            u ** 3 * (y + 20) +
                            3 * u ** 2 * t * (y + 20) +
                            3 * u * t ** 2 * endY +
                            t ** 3 * endY;

                          return (
                            <circle
                              key={j}
                              cx={px}
                              cy={py}
                              r={j % 2 ? 2 : 3}
                              fill={source.color}
                              filter={`url(#${uid}-dcGlow)`}
                              className="dc-particle"
                            />
                          );
                        })}
                    </g>
                  );
                })}

                {/* CENTRAL HOLOGRAPHIC GLOBE */}

                <g transform="translate(423 205)">
                  <ellipse
                    cy="108"
                    rx="110"
                    ry="21"
                    fill="#22d3ee"
                    opacity=".06"
                  />

                  <ellipse
                    cy="108"
                    rx="90"
                    ry="15"
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity=".5"
                  />

                  <ellipse
                    cy="108"
                    rx="64"
                    ry="9"
                    fill="none"
                    stroke="#818cf8"
                    strokeOpacity=".6"
                  />

                  <circle
                    r="102"
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity=".14"
                  />

                  {/* ROTATING ENERGY RINGS */}

                  <circle
                    r="91"
                    fill="none"
                    stroke="#818cf8"
                    strokeWidth="2"
                    strokeDasharray="30 12 5 12"
                    transform={`rotate(${p * 360})`}
                  />

                  <circle
                    r="78"
                    fill="none"
                    stroke="#22d3ee"
                    strokeDasharray="3 9"
                    transform={`rotate(${-p * 360})`}
                  />

                  <circle
                    r="64"
                    fill={`url(#${uid}-dcCore)`}
                    stroke="#67e8f9"
                    strokeWidth="1.5"
                    filter={`url(#${uid}-dcGlow)`}
                  />

                  {/* GLOBE GRID */}

                  <g
                    fill="none"
                    stroke="#38bdf8"
                    strokeOpacity=".6"
                  >
                    <ellipse rx="64" ry="23" />
                    <ellipse rx="64" ry="44" />
                    <ellipse rx="24" ry="64" />
                    <ellipse rx="45" ry="64" />
                    <path d="M-64 0H64M0-64V64" />
                  </g>

                  {/* DIGITAL GLOBE NODES */}

                  {Array.from({ length: 18 }, (_, i) => {
                    const angle = i * 2.39996 + p * 6.28;
                    const radius = 18 + (i % 5) * 10;

                    return (
                      <circle
                        key={i}
                        cx={Math.cos(angle) * radius}
                        cy={Math.sin(angle) * radius}
                        r="1.8"
                        fill="#a5f3fc"
                        opacity={
                          0.55 + Math.sin(p * 25 + i) * 0.4
                        }
                        filter={`url(#${uid}-dcGlow)`}
                      />
                    );
                  })}

                  {/* CENTRAL SERVER */}

                  {[-30, -8, 14].map((y, i) => (
                    <g key={i}>
                      <rect
                        x="-27"
                        y={y}
                        width="54"
                        height="17"
                        rx="4"
                        fill="#102d48"
                        stroke="#67e8f9"
                        strokeWidth="1.5"
                      />

                      <path
                        d={`M-18 ${y + 8}H4`}
                        stroke="#60a5fa"
                        strokeWidth="2"
                      />

                      <circle
                        cx="17"
                        cy={y + 8}
                        r="2.5"
                        fill="#34d399"
                        opacity={
                          0.6 + Math.sin(p * 38 + i) * 0.4
                        }
                        filter={`url(#${uid}-dcGlow)`}
                      />
                    </g>
                  ))}
                </g>

                <text
                  x="423"
                  y="342"
                  fill="#a5f3fc"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                  letterSpacing="1"
                >
                  CENTRAL INGESTION ENGINE
                </text>

                <text
                  x="423"
                  y="359"
                  fill="#34d399"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {p >= 5/6
                    ? "INGESTION COMPLETE"
                    : p > 1/6
                    ? "PROCESSING DATA STREAMS"
                    : "CONNECTING SOURCES"}
                </text>

                {/* OUTPUT DATA STREAMS */}

                {[156, 205, 254].map((endY, i) => (
                  <g key={i}>
                    <path
                      d={`M525 ${194 + i * 11}
                          C570 ${194 + i * 11}
                          570 ${endY}
                          619 ${endY}`}
                      stroke="#38bdf8"
                      strokeWidth="1.5"
                      fill="none"
                    />

                    {[0, 1, 2].map((j) => {
                      const t = (p * 5 + j / 3) % 1;
                      const u = 1 - t;
                      const startY = 194 + i * 11;

                      return (
                        <circle
                          key={j}
                          cx={
                            u ** 3 * 525 +
                            3 * u ** 2 * t * 570 +
                            3 * u * t ** 2 * 570 +
                            t ** 3 * 619
                          }
                          cy={
                            u ** 3 * startY +
                            3 * u ** 2 * t * startY +
                            3 * u * t ** 2 * endY +
                            t ** 3 * endY
                          }
                          r="3"
                          fill="#a5f3fc"
                          opacity={p > 1/6 ? 1 : 0}
                          filter={`url(#${uid}-dcGlow)`}
                        />
                      );
                    })}
                  </g>
                ))}

                {/* RAW DATA REPOSITORY */}

                <rect
                  x="619"
                  y="72"
                  width="215"
                  height="290"
                  rx="12"
                  fill={`url(#${uid}-dcPanel)`}
                  stroke="#315a77"
                />

                <text
                  x="726"
                  y="94"
                  fill="#bae6fd"
                  fontSize="12"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  RAW DATA REPOSITORY
                </text>

                <g transform="translate(726 150)">
                  <path
                    d="M-43 0V55C-43 75 43 75 43 55V0"
                    fill="#153f5d"
                    stroke="#67e8f9"
                  />

                  <ellipse
                    rx="43"
                    ry="15"
                    fill="#285e7d"
                    stroke="#67e8f9"
                    strokeWidth="1.5"
                  />

                  <path
                    d="M-43 18C-43 38 43 38 43 18
                       M-43 37C-43 57 43 57 43 37"
                    fill="none"
                    stroke="#38bdf8"
                  />

                  {[23, 42, 60].map((y, i) => (
                    <circle
                      key={i}
                      cx="27"
                      cy={y}
                      r="3"
                      fill="#34d399"
                      opacity={
                        0.6 + Math.sin(p * 30 + i) * 0.4
                      }
                      filter={`url(#${uid}-dcGlow)`}
                    />
                  ))}
                </g>

                <text
                  x="726"
                  y="236"
                  fill="#e2e8f0"
                  fontSize="13"
                  textAnchor="middle"
                >
                  raw_dataset.csv
                </text>

                <text
                  x="726"
                  y="265"
                  fill="#67e8f9"
                  fontSize="27"
                  fontWeight="bold"
                  textAnchor="middle"
                >
                  {Math.round(
                    Math.max(
                      0,
                      Math.min(1, (p - 0.5) / (1/3))
                    ) * 1500
                  ).toLocaleString()}
                </text>

                <text
                  x="726"
                  y="280"
                  fill="#94a3b8"
                  fontSize="10"
                  textAnchor="middle"
                >
                  RECORDS INGESTED
                </text>

                <g fill="#cbd5e1" fontSize="10">
                  <text x="635" y="302">
                    Sources connected
                  </text>
                  <text x="635" y="319">
                    Data volume
                  </text>
                </g>

                <g
                  fill="#34d399"
                  fontSize="11"
                  textAnchor="end"
                >
                  <text x="818" y="302">
                    {Math.min(6, Math.floor(p * 36) + 1)} / 6
                  </text>

                  <text x="818" y="319">
                    {Math.round(
                      Math.max(
                        0,
                        Math.min(1, (p - 0.5) / (1/3))
                      ) * 768
                    )}{" "}
                    KB
                  </text>
                </g>

                <rect
                  x="635"
                  y="332"
                  width="183"
                  height="20"
                  rx="5"
                  fill="#0b393c"
                  stroke="#34d399"
                  strokeOpacity=".5"
                />

                <text
                  x="726"
                  y="346"
                  fill="#34d399"
                  fontSize="10"
                  textAnchor="middle"
                >
                  {p >= 5/6
                    ? "✓ DATASET READY"
                    : "COLLECTING DATA..."}
                </text>

                {/* STAGE PROGRESS */}

                <rect
                  x="16"
                  y="380"
                  width="818"
                  height="5"
                  rx="2.5"
                  fill="#243b50"
                />

                <rect
                  x="16"
                  y="380"
                  width={818 * p}
                  height="5"
                  rx="2.5"
                  fill={`url(#${uid}-dcLine)`}
                  filter={`url(#${uid}-dcGlow)`}
                />

                {/* LIVE TERMINAL STATUS */}

                <text
                  x="16"
                  y="407"
                  fontFamily="monospace"
                  fontSize="11"
                  fill="#67e8f9"
                >
                  {"> "}
                  {
                    [
                      "Establishing data source connections...",
                      "Fetching API and database records...",
                      "Streaming files and web data...",
                      "Aggregating multi-source records...",
                      "Writing consolidated raw dataset...",
                      "Collection complete. Dataset ready.",
                    ][Math.min(5, Math.floor(p * 6))]
                  }
                </text>

                <text
                  x="834"
                  y="407"
                  textAnchor="end"
                  fill="#34d399"
                  fontSize="12"
                >
                  {Math.round(p * 100)}%
                </text>
              </svg>
            </div>
  );
}


export default function LiveDataLab() {
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(() => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (paused) return;
    let frame = 0;
    let last: number | null = null;
    const animate = (now: number) => {
      if (Number.isFinite(now)) {
        const delta = last === null ? 0 : Math.max(0, now - last);
        last = now;
        setElapsed(t => ((Number.isFinite(t) ? t : 0) + delta) % 6000);
      }
      frame = requestAnimationFrame(animate);
    };
    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [paused]);
  const safe = Number.isFinite(elapsed) ? Math.max(0, elapsed % 6000) : 0;
  const p = Math.min(1, safe / 5600);
  const complete = p >= 1;
  const state = complete ? "done" : "active";
  return <section className="ldl" aria-label="Data science workflow simulation">
    <header className="ldl-header"><div><small>MY APPROACH / INTERACTIVE LAB</small><h2>From Raw Data to Intelligence</h2><p>Watch an end-to-end machine learning pipeline in action.</p></div>
      <div className="ldl-controls"><button type="button" onClick={() => setPaused(v => !v)}>{paused ? "▶ Resume" : "Ⅱ Pause"}</button></div>
    </header>
    <nav className="ldl-nav" aria-label="Workflow stages">{stages.map((s,i) => {const Icon=s.icon;return <button type="button" key={s.title} onClick={() => setElapsed(0)} className={`ldl-step ${state}`}><Icon size={22} style={{color:s.color}}/><span>{complete?'✓':i+1+'.'} {s.title}</span></button>;})}</nav>
    <div className="ldl-screen">
      <div className="ldl-board">{stages.map((s,i) => {
        return <article key={s.title} className={`ldl-card ${state}`} aria-label={s.title}>
          <div className="ldl-card-head"><span>{String(i+1).padStart(2,'0')} / 0–6s</span><span>{complete?'✓ COMPLETE':paused?'PAUSED':'PROCESSING'}</span></div>
          {i===0?<DataCollection progress={p} paused={paused}/>:i===1?<PreparationStage p={p}/>:<PremiumStage stage={i} p={p}/>}
        </article>;
      })}</div>
      <div className="ldl-progress"><i style={{width:`${safe/60}%`}}/></div>
    </div>
  </section>;
}
