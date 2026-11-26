import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Golfpakket() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>Het golfpakket</h1>
        <p>Een elektron dat je loslaat is een klein golfpakketje. Het grote vlak is de faseruimte: waar het elektron is en hoe snel het gaat, tegelijk. Onderaan lees je de plaats af, rechts de impuls.</p>
      
        <div className="stage">
          <div>
            <div className="fig wp" id="wfw"><canvas id="wc" aria-label="Faseruimte van het golfpakket met plaats en impuls"></canvas></div>
            <div className="cap" style={{display:"block"}}>Oranje is een positieve Wigner-waarde, blauw een negatieve. Witte puntjes zijn gewone, klassieke deeltjes met dezelfde start. Grijze lijnen zijn de banen die een klassiek deeltje zou volgen.</div>
          </div>
      
          <div className="panel">
            <div id="wpredict">
              <h2>Voorspel eerst</h2>
              <p>We maken het pakketje heel smal: we weten bijna precies waar het elektron is. Daarna laten we het los. Wat gebeurt er?</p>
              <div className="opts">
                <button className="opt" data-v="blijft"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><path d="M6 44h32" stroke="#4a5060"/><path d="M14 44C19 44 19 14 22 14S25 44 30 44" fill="#ff7a59" opacity=".85"/></svg><span><b>Het blijft netjes smal</b><br/><small style={{color:"var(--mute)"}}>Niets duwt het uit elkaar</small></span></button>
                <button className="opt" data-v="snel"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><path d="M6 44h32" stroke="#4a5060"/><path d="M4 44C14 44 14 34 22 34S30 44 40 44" fill="#ff7a59" opacity=".85"/></svg><span><b>Het smeert juist extra snel uit</b><br/><small style={{color:"var(--mute)"}}>Smaller is sneller breed</small></span></button>
                <button className="opt" data-v="gelijk"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><path d="M6 44h32" stroke="#4a5060"/><path d="M10 44C16 44 16 26 22 26S28 44 34 44" fill="#ff7a59" opacity=".85"/></svg><span><b>Net zo snel als een breed pakket</b><br/><small style={{color:"var(--mute)"}}>Breedte maakt niet uit</small></span></button>
              </div>
            </div>
      
            <div id="wctrl" hidden>
              <div className="btns">
                <button className="b p" id="wPlay">Pauze</button>
                <button className="b" id="wReset">Opnieuw</button>
              </div>
              <div className="row">
                <div className="lbl"><span>Omgeving</span></div>
                <div className="seg" id="wpot"><button data-p="vrij" className="on">Vrij</button><button data-p="veer">Veer</button><button data-p="barriere">Barrière</button></div>
              </div>
              <div className="row">
                <div className="lbl"><label htmlFor="wS">Breedte bij de start σ</label><b id="wvS"></b></div>
                <input type="range" id="wS" min="0.5" max="4" step="0.1" defaultValue="1.5"/>
              </div>
              <div className="row">
                <div className="lbl"><label htmlFor="wP">Impuls bij de start</label><b id="wvP"></b></div>
                <input type="range" id="wP" min="0" max="4" step="0.1" defaultValue="2"/>
              </div>
              <div className="sws">
                <label className="sw"><input type="checkbox" id="wCat"/>Twee pakketten tegelijk <em>(kattoestand)</em></label>
                <label className="sw"><input type="checkbox" id="wCl" defaultChecked/>Klassieke wolk tonen</label>
              </div>
              <div className="meter"><div className="lbl"><span>Onzekerheid in plaats Δx</span><b id="wmX"></b></div></div>
              <div className="meter" style={{marginTop:"4px"}}><div className="lbl"><span>Onzekerheid in impuls Δp</span><b id="wmP"></b></div></div>
              <div className="meter" id="wform" style={{marginTop:"4px"}}><div className="lbl"><span>Δx volgens de formule</span><b id="wmF"></b></div></div>
              <div className="meter"><div className="lbl"><span>Δx · Δp</span><b id="wmU"></b></div>
                <div className="bar ub"><i id="wbU"></i><s></s></div>
                <p style={{fontSize:"13px",color:"var(--mute)",margin:"6px 0 0"}}>Het streepje is ħ/2 = 0,5. Daar kom je nooit onder.</p></div>
              <div className="verdict" id="wverdict" hidden>
                <h3 id="wvTitle"></h3>
                <p id="wvText" style={{margin:"0 0 12px"}}></p>
                <button className="b" id="wWide">Maak het pakket breed</button>
              </div>
            </div>
          </div>
        </div>
      </div></section>
      
      <section className="band alt"><div className="wrap">
        <h2>Wat er net gebeurde</h2>
        <div className="cols">
          <div><h3>Smal betekent veel snelheden</h3><p>Een smal pakketje bestaat uit golven met heel veel verschillende golflengtes, dus heel veel verschillende snelheden. Rechts zie je dat: hoe smaller het pakket, hoe breder de impuls.</p></div>
          <div><h3>De snelle delen lopen weg</h3><p>Die snelheden lopen uit elkaar, dus het pakket smeert uit. In de faseruimte zie je de vlek scheef trekken: bovenin (snel) loopt hij vooruit, onderin (langzaam) blijft hij achter.</p></div>
          <div><h3>Gewone deeltjes doen hetzelfde</h3><p>De witte puntjes zijn klassieke deeltjes met dezelfde spreiding. Vrij en in de veer volgen ze de quantumvlek precies. Het verschil zit in het begin: kleiner dan ħ/2 kan die vlek nooit worden.</p></div>
        </div>
      </div></section>
      
      <section className="band"><div className="wrap two">
        <div>
          <h2>Hoe snel smeert het uit?</h2>
          <p>Voor een vrij elektron is er een exacte formule (in eenheden waar ħ = m = 1):</p>
          <div className="formula">σ(t) = σ₀ · √(1 + (t / 2σ₀²)²)</div>
          <p>Hoe kleiner σ₀, hoe groter het tweede stuk, dus hoe sneller het uitsmeert. In het paneel zie je de formule naast de simulatie meelopen. Ze komen overeen tot op de afronding.</p>
          <div className="formula">Δx · Δp ≥ ħ / 2</div>
          <p>Dit is de onzekerheidsrelatie van Heisenberg. Het is geen beperking van je meetapparaat. Een golf kan gewoon niet tegelijk een scherpe plek en een scherpe golflengte hebben.</p>
        </div>
        <div>
          <h2>Negatieve kansen?</h2>
          <p>Zet de kattoestand aan: twee pakketten tegelijk, die naar elkaar toe bewegen. Tussen de twee vlekken verschijnen strepen in de faseruimte, en een deel daarvan is <strong>blauw</strong>: negatief.</p>
          <p>Een gewone kansverdeling kan nooit negatief zijn. Die blauwe plekken zijn de handtekening van quantum-interferentie. Klassieke deeltjes kunnen dit niet nadoen: de witte wolk heeft geen strepen.</p>
          <p>Kies daarna Barrière. Daar laat het pakket de klassieke wolk achter zich: een deel komt erdoor waar geen enkel wit puntje komt. Dat is tunnelen, experiment 5.</p>
        </div>
      </div></section>
      
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1927</b><p><strong>Werner Heisenberg</strong> publiceert de onzekerheidsrelatie.</p></div>
            <div><b>1932</b><p><strong>Eugene Wigner</strong> bedenkt de functie in dit plaatje: een "kansverdeling" over plaats en impuls die negatief mag worden.</p></div>
            <div><b>1996</b><p>Een team bij <strong>NIST</strong> in de VS meet de Wigner-functie van een gevangen ion, inclusief negatieve stukken.</p></div>
            <div><b>2008</b><p>Het team van <strong>Serge Haroche</strong> in Parijs fotografeert kattoestanden van licht en ziet de negatieve strepen langzaam verdwijnen.</p></div>
          </div>
        </div>
        <div>
          <h2>Wat het níet betekent</h2>
          <div className="myth" style={{marginBottom:"12px"}}><h3><s>Je meetapparaat is te grof</s></h3><p style={{margin:"0",color:"var(--mute)"}}>De onzekerheid zit in de golf zelf. Ook met een perfect apparaat krijg je Δx · Δp niet onder ħ/2.</p></div>
          <div className="myth"><h3><s>Het elektron heeft stiekem een precieze plek</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Dat is precies de vraag die verstrengeling beantwoordt. Spoiler voor experiment 7: met verborgen precieze waardes klopt de natuur niet.</p></div>
        </div>
      </div></section>
      
      <section className="band"><div className="wrap next panel">
        <div><h3>Volgende: deeltje in een doos</h3><p style={{margin:"0",color:"var(--mute)"}}>Waarom een opgesloten elektron maar een paar energieën mag hebben.</p></div>
        <a className="b p" href="#doos">Naar experiment 4</a>
      </div></section>
    </main>
  );
}
