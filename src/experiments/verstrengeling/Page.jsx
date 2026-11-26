import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Verstrengeling() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>Verstrengeling</h1>
        <p>Alice en Bob krijgen elk een deeltje en elke ronde een willekeurige vraag: 1 of 2. Ze antwoorden + of −, zonder te mogen overleggen. Ze winnen als hun antwoorden gelijk zijn, behalve als ze allebei vraag 2 krijgen: dan moeten ze verschillen.</p>
        <div className="stage">
          <div>
            <div className="fig" id="bfw" style={{aspectRatio:"2"}}><svg id="bsc" role="img" aria-label="Bron die deeltjesparen naar Alice en Bob stuurt"></svg></div>
            <div className="panel" style={{marginTop:"16px"}}>
              <div className="score"><div><small>Gewonnen</small><b id="bWin">—</b></div><div><small>Rondes</small><b id="bN">0</b></div><div><small>Bell-score S</small><b id="bS">—</b></div></div>
              <div className="track" id="btrack"><i id="bfill"></i><span style={{left:"62.5%"}}><em>75%: max met afspraken</em></span><span className="q" style={{left:"88.5%"}}><em>85%: quantum</em></span></div>
              <div className="scroll"><table className="tab" id="btab"></table></div>
            </div>
          </div>
          <div className="panel">
            <div id="bpredict">
              <h2>Voorspel eerst</h2>
              <p>Stel dat Alice en Bob vooraf een afspraak mogen maken, een spiekbriefje met hun antwoorden. Kunnen ze dan net zo vaak winnen als met verstrengelde deeltjes?</p>
              <div className="opts">
                <button className="opt" data-v="ja"><b style={{font:"700 20px Sora",width:"44px",textAlign:"center"}}>Ja</b><span><b>Met een slimme afspraak</b><br/><small style={{color:"var(--mute)"}}>Alles is vooraf te regelen</small></span></button>
                <button className="opt" data-v="nee"><b style={{font:"700 20px Sora",width:"44px",textAlign:"center"}}>Nee</b><span><b>Afspraken halen het nooit</b><br/><small style={{color:"var(--mute)"}}>De natuur scoort hoger</small></span></button>
                <button className="opt" data-v="alles"><b style={{font:"700 20px Sora",width:"44px",textAlign:"center"}}>100%</b><span><b>Ze kunnen altijd winnen</b><br/><small style={{color:"var(--mute)"}}>Met het perfecte briefje</small></span></button>
              </div>
            </div>
            <div id="bctrl" hidden>
              <div className="seg" id="bmode" style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}><button data-m="k" className="on">Afspraak (klassiek)</button><button data-m="q">Verstrengeld</button></div>
              <div id="bK" className="row">
                <p style={{color:"var(--mute)",fontSize:"15px",margin:"0 0 10px"}}>Jullie spiekbriefje: wat antwoordt iedereen bij elke vraag?</p>
                <div className="sheet" id="bsheet"></div>
                <label className="sw" style={{marginTop:"6px"}}><input type="checkbox" id="bRand"/>Elke ronde een willekeurig briefje</label>
              </div>
              <div id="bQ" className="row" hidden>
                <p style={{color:"var(--mute)",fontSize:"15px",margin:"0 0 6px"}}>Bij elke vraag meet je je deeltje onder een hoek. Hoe dichter de hoeken van Alice en Bob bij elkaar liggen, hoe vaker hun antwoorden gelijk zijn.</p>
                <div className="row" style={{marginTop:"8px"}}><div className="lbl"><label htmlFor="ba1">Alice, vraag 1</label><b id="bva1"></b></div><input type="range" id="ba1" min="0" max="360" step="7.5" defaultValue="0"/></div>
                <div className="row" style={{marginTop:"4px"}}><div className="lbl"><label htmlFor="ba2">Alice, vraag 2</label><b id="bva2"></b></div><input type="range" id="ba2" min="0" max="360" step="7.5" defaultValue="0"/></div>
                <div className="row" style={{marginTop:"4px"}}><div className="lbl"><label htmlFor="bb1">Bob, vraag 1</label><b id="bvb1"></b></div><input type="range" id="bb1" min="0" max="360" step="7.5" defaultValue="0"/></div>
                <div className="row" style={{marginTop:"4px"}}><div className="lbl"><label htmlFor="bb2">Bob, vraag 2</label><b id="bvb2"></b></div><input type="range" id="bb2" min="0" max="360" step="7.5" defaultValue="0"/></div>
                <button className="b" id="bBest" style={{marginTop:"10px"}}>Beste hoeken</button>
              </div>
              <div className="btns" style={{marginTop:"16px"}}><button className="b p" id="bRun">Speel 1000 rondes</button><button className="b" id="bOne">Speel 1 ronde</button><button className="b" id="bClr">Wis score</button></div>
              <p id="bAl" style={{fontSize:"14px",color:"var(--mute)",margin:"12px 0 0"}}></p>
              <div className="verdict" id="bverdict" hidden><h3></h3><p style={{margin:"0"}}></p></div>
            </div>
          </div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Waarom 75% de grens is</h2>
          <p>Een briefje legt vier antwoorden vast. Probeer ze allemaal: je wint hooguit 3 van de 4 vraagcombinaties, dus 75%. Willekeurige briefjes helpen niet; dat is gemiddeld nooit beter dan het beste briefje.</p>
          <p>Verstrengelde deeltjes hebben geen briefje. Hun antwoorden ontstaan pas bij de meting, en toch zijn ze sterker gecorreleerd dan elk briefje toelaat: 85,4%. John Bell bewees in 1964 dat geen enkele verborgen afspraak dat kan nadoen.</p>
          <div className="formula">S ≤ 2 &nbsp;tegen&nbsp; S = 2√2 ≈ 2,83</div>
          <p>Dat is dezelfde ongelijkheid in getallen. Winstkans = ½ + S/8.</p>
        </div>
        <div>
          <h2>Gelijk antwoorden, per hoekverschil</h2>
          <div className="fig2" id="bcf" style={{minHeight:"300px"}}><svg id="bcs" role="img" aria-label="Correlatie tegen hoekverschil, quantum tegen beste afspraak"></svg></div>
          <p style={{color:"var(--mute)",fontSize:"14px",marginTop:"8px"}}>Blauw: verstrengeld (cos van het hoekverschil). Grijs: het beste wat een afspraak kan, een rechte zaagtand. Het verschil tussen die twee bij 45° is waar de extra punten vandaan komen.</p>
        </div>
      </div></section>
      <section className="band"><div className="wrap two">
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1935</b><p><strong>Einstein, Podolsky en Rosen</strong> denken dat de deeltjes een verborgen afspraak moeten hebben.</p></div>
            <div><b>1964</b><p><strong>John Bell</strong> laat zien dat je dat kunt testen.</p></div>
            <div><b>1982</b><p><strong>Alain Aspect</strong> in Parijs meet het met fotonen. De natuur wint.</p></div>
            <div><b>2015</b><p>Het team van <strong>Ronald Hanson</strong> aan de TU Delft doet de eerste test zonder mazen, met elektronspins op 1,3 km afstand.</p></div>
            <div><b>2022</b><p>Nobelprijs voor <strong>Aspect, Clauser en Zeilinger</strong>.</p></div>
          </div>
        </div>
        <div>
          <h2>Wat het níet betekent</h2>
          <div className="myth" style={{marginBottom:"12px"}}><h3><s>Je kunt sneller dan licht berichten sturen</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Kijk naar de regel onder de knoppen: Alice ziet altijd 50% plus, wat Bob ook doet. Pas als ze hun lijstjes vergelijken, via een gewone verbinding, zien ze de correlatie.</p></div>
          <div className="myth"><h3><s>Ze hadden het gewoon vooraf afgesproken</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Dat is precies wat de 75%-grens uitsluit. Probeer het zelf maar met alle 16 briefjes.</p></div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap next panel">
        <div><h3>Laatste: de qubit</h3><p style={{margin:"0",color:"var(--mute)"}}>Draai zelf aan de pijl op de Bloch-bol, met de poorten van een quantumcomputer.</p></div>
        <a className="b p" href="#qubit">Naar experiment 8</a>
      </div></section>
    </main>
  );
}
