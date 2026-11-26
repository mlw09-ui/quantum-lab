import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Doos() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>Deeltje in een doos</h1>
        <p>Sluit een elektron op tussen twee muren. De golf moet dan precies passen, net als een gitaarsnaar. Bovenaan zie je de toegestane energieën met hun golf erop, onderaan waar het elektron nu waarschijnlijk is.</p>
        <div className="stage">
          <div>
            <div className="fig" id="dfw" style={{aspectRatio:"1.1"}}><canvas id="dc" aria-label="Energieniveaus en golffuncties in een doos"></canvas></div>
            <div className="cap" style={{display:"block"}}>Balkjes rechts tellen hoe vaak je elke energie meet.</div>
          </div>
          <div className="panel">
            <div id="dpredict">
              <h2>Voorspel eerst</h2>
              <p>Het elektron zit opgesloten in een doosje. Welke energieën mag het hebben?</p>
              <div className="opts">
                <button className="opt" data-v="alles"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><rect x="10" y="8" width="24" height="38" fill="#ff7a59" opacity=".5"/></svg><span><b>Elke energie</b><br/><small style={{color:"var(--mute)"}}>Het kan net zo snel gaan als je wil</small></span></button>
                <button className="opt" data-v="gelijk"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g stroke="#ff7a59" strokeWidth="2"><path d="M10 44h24M10 35h24M10 26h24M10 17h24M10 8h24"/></g></svg><span><b>Vaste treden, gelijk verdeeld</b><br/><small style={{color:"var(--mute)"}}>Als een trap</small></span></button>
                <button className="opt" data-v="kwadraat"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g stroke="#ff7a59" strokeWidth="2"><path d="M10 46h24M10 41h24M10 33h24M10 21h24M10 6h24"/></g></svg><span><b>Vaste treden, steeds verder uit elkaar</b><br/><small style={{color:"var(--mute)"}}>Hoe hoger, hoe grotere sprong</small></span></button>
              </div>
            </div>
            <div id="dctrl" hidden>
              <div className="lbl"><span>Toestanden in de superpositie (tik aan of uit)</span></div>
              <div className="chips" id="dchips"></div>
              <div className="btns" style={{marginTop:"14px"}}>
                <button className="b p" id="dMeas">Meet de energie</button>
                <button className="b" id="dMeas100">Meet 100 kopieën</button>
                <button className="b" id="dClr">Wis telling</button>
              </div>
              <p id="dout" style={{margin:"12px 0 0",color:"var(--mute)",minHeight:"1.5em"}}></p>
              <div className="row">
                <div className="lbl"><label htmlFor="dL">Breedte van de doos</label><b id="dvL"></b></div>
                <input type="range" id="dL" min="0.5" max="1.5" step="0.02" defaultValue="0.8"/>
              </div>
              <div className="live" style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}>
                <div><small>Laagste energie E₁</small><b id="dE1"></b></div>
                <div><small>Sprong van 2 naar 1</small><b id="dlam"></b></div>
              </div>
              <div className="swatch"><i id="dsw"></i><span id="dswt"></span></div>
              <div className="verdict" id="dverdict" hidden><h3></h3><p style={{margin:"0"}}></p></div>
            </div>
          </div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap">
        <h2>Wat er gebeurt</h2>
        <div className="cols">
          <div><h3>De golf moet passen</h3><p>Aan de muren moet de golf nul zijn. Dus er passen alleen hele halve golven in de doos: 1, 2, 3, enzovoort. Elke extra halve golf is een kortere golflengte en dus meer energie.</p></div>
          <div><h3>Energie gaat met n²</h3><p>De energieën zijn E₁, 4·E₁, 9·E₁, 16·E₁… De treden worden steeds groter. Meet je de energie, dan krijg je altijd precies één van die waardes, nooit iets ertussen.</p></div>
          <div><h3>Superpositie klotst</h3><p>Zet twee toestanden aan en het elektron klotst heen en weer in de doos. Meet je de energie, dan kiest het er één, met een kans die je in de balkjes ziet groeien.</p></div>
        </div>
      </div></section>
      <section className="band"><div className="wrap two">
        <div>
          <h2>Kleiner doosje, blauwer licht</h2>
          <div className="formula">Eₙ = n² · h² / (8 m L²)</div>
          <p>Hoe kleiner de doos L, hoe groter de sprongen. Als het elektron van trede 2 naar trede 1 valt, komt er een foton vrij met precies die energie. Een kleinere doos geeft dus blauwer licht.</p>
          <p>Dit gebeurt echt in <strong>quantum dots</strong>: piepkleine kristalletjes van een paar nanometer die van kleur veranderen als je hun grootte verandert. Ze zitten in QLED-tv's, en ze leverden in 2023 de Nobelprijs voor scheikunde op (Bawendi, Brus en Ekimov). Een echte quantum dot is geen perfecte doos, dus de kleuren hier zijn een benadering.</p>
        </div>
        <div>
          <h2>Wat het níet betekent</h2>
          <div className="myth" style={{marginBottom:"12px"}}><h3><s>Het elektron springt rond tussen de treden</s></h3><p style={{margin:"0",color:"var(--mute)"}}>In een superpositie heeft het geen van de energieën, tot je meet. Het "springen" is de meting zelf.</p></div>
          <div className="myth"><h3><s>De laagste energie is nul</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Zelfs op trede 1 beweegt het nog. Stilliggen op een vaste plek zou Δx · Δp = 0 betekenen, en dat mag niet.</p></div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap next panel">
        <div><h3>Volgende: tunnelen</h3><p style={{margin:"0",color:"var(--mute)"}}>Door een muur heen die je niet over kunt.</p></div>
        <a className="b p" href="#tunnelen">Naar experiment 5</a>
      </div></section>
    </main>
  );
}
