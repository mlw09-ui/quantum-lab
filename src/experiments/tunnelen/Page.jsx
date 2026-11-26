import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Tunnelen() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>Tunnelen</h1>
        <p>Een elektron rolt op een muur af die te hoog is om overheen te komen. Een knikker kaatst dan altijd terug. Een golf niet: de rode lijn is de golf, de gekleurde vulling de kans om het elektron daar te vinden.</p>
        <div className="stage">
          <div>
            <div className="fig" id="tfw" style={{aspectRatio:"1.6"}}><canvas id="tc" aria-label="Golfpakket dat op een barrière botst"></canvas></div>
            <div className="cap" style={{display:"block"}}>Grijs blok is de barrière, de stippellijn de energie van het elektron.</div>
          </div>
          <div className="panel">
            <div id="tpredict">
              <h2>Voorspel eerst</h2>
              <p>Het elektron heeft te weinig energie om over de muur te komen. Wat gebeurt er?</p>
              <div className="opts">
                <button className="opt" data-v="terug"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><rect x="24" y="14" width="5" height="32" fill="#5a6070"/><path d="M8 30h12M14 26l-6 4 6 4" stroke="#ff7a59" strokeWidth="2" fill="none"/></svg><span><b>Het kaatst altijd terug</b><br/><small style={{color:"var(--mute)"}}>Te weinig energie is te weinig</small></span></button>
                <button className="opt" data-v="soms"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><rect x="20" y="14" width="5" height="32" fill="#5a6070"/><path d="M6 30h11M30 30h8" stroke="#ff7a59" strokeWidth="2"/><path d="M30 30h8" stroke="#ff7a59" strokeWidth="2" opacity=".5"/></svg><span><b>Soms komt het erdoorheen</b><br/><small style={{color:"var(--mute)"}}>Met een kleine kans</small></span></button>
                <button className="opt" data-v="altijd"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><rect x="20" y="14" width="5" height="32" fill="#5a6070"/><path d="M6 30h32" stroke="#ff7a59" strokeWidth="2" strokeDasharray="3 3"/></svg><span><b>Het gaat er altijd doorheen</b><br/><small style={{color:"var(--mute)"}}>Alleen wat langzamer</small></span></button>
              </div>
            </div>
            <div id="tctrl" hidden>
              <div className="btns"><button className="b p" id="tGo">Stuur opnieuw</button><button className="b" id="tPlay">Pauze</button></div>
              <div className="live" style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}>
                <div className="hl"><small>Erdoorheen</small><b id="tT"></b></div>
                <div><small>Teruggekaatst</small><b id="tR"></b></div>
              </div>
              <div className="row"><div className="lbl"><label htmlFor="tE">Energie van het elektron</label><b id="tvE"></b></div><input type="range" id="tE" min="0.3" max="4" step="0.05" defaultValue="1.5"/></div>
              <div className="row"><div className="lbl"><label htmlFor="tV">Hoogte van de muur</label><b id="tvV"></b></div><input type="range" id="tV" min="0" max="4" step="0.05" defaultValue="2"/></div>
              <div className="row"><div className="lbl"><label htmlFor="tA">Dikte van de muur</label><b id="tvA"></b></div><input type="range" id="tA" min="0.2" max="3" step="0.1" defaultValue="1.2"/></div>
              <div className="sws"><label className="sw"><input type="checkbox" id="tDbl"/>Twee muren achter elkaar <em>(resonant tunnelen)</em></label></div>
              <div className="verdict" id="tverdict" hidden><h3></h3><p style={{margin:"0"}}></p></div>
            </div>
          </div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Hoeveel komt erdoor?</h2>
          <p>De lijn is de kans om erdoor te komen bij elke energie, exact uitgerekend. Het oranje bolletje is jouw elektron. Links van de stippellijn is de energie lager dan de muur: klassiek zou daar niets doorkomen.</p>
          <p>Zet "Twee muren" aan. De energie springt dan naar de eerste piek: daar gaat bijna alles erdoor, ook al laat één muur apart maar de helft door. In de simulatie haal je iets minder dan de piek, omdat een echt pakketje een beetje spreiding in energie heeft. De golf past dan precies tussen de muren en versterkt zichzelf. Zo werkt een resonante-tunneldiode.</p>
          <div className="formula" style={{fontSize:"clamp(20px,2.6vw,26px)",whiteSpace:"normal"}}>T ≈ e<sup>−2κa</sup>, κ = √(2m(V−E)) / ħ</div>
          <p>Elke extra dikte maakt de kans met een vaste factor kleiner. Dat exponentiële gedrag is de sleutel tot de microscoop hieronder.</p>
        </div>
        <div className="fig2" id="tgf" style={{minHeight:"320px"}}><svg id="tg" role="img" aria-label="Doorlaatkans tegen energie"></svg></div>
      </div></section>
      <section className="band"><div className="wrap two">
        <div className="fig2" id="sfw" style={{minHeight:"300px"}}><svg id="ss" role="img" aria-label="Scanning-tunnelmicroscoop die over atomen beweegt"></svg></div>
        <div>
          <h2>Atomen zien met tunnelen</h2>
          <p>Een scanning-tunnelmicroscoop houdt een naald een paar tiende nanometer boven een oppervlak. Er is geen contact, maar elektronen tunnelen door het vacuüm. Per ångström (0,1 nm) dichterbij wordt de stroom ongeveer tien keer zo groot.</p>
          <p>Daardoor voelt de stroom elk atoom onder de naald. Beweeg de naald over het oppervlak en de stroom tekent de atomen voor je uit. Binnig en Rohrer bouwden hem in 1981 bij IBM in Zürich en kregen er in 1986 de Nobelprijs voor.</p>
          <div className="row"><div className="lbl"><label htmlFor="sD">Hoogte van de naald</label><b id="svD"></b></div><input type="range" id="sD" min="0.4" max="1" step="0.02" defaultValue="0.6"/></div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1928</b><p><strong>George Gamow</strong> verklaart alfaverval met tunnelen: kerndeeltjes ontsnappen door een muur die ze klassiek niet over kunnen.</p></div>
            <div><b>1957</b><p><strong>Leo Esaki</strong> bouwt de tunneldiode. Nobelprijs in 1973.</p></div>
            <div><b>1981</b><p><strong>Binnig en Rohrer</strong> bouwen de scanning-tunnelmicroscoop.</p></div>
            <div><b>Nu</b><p>Flashgeheugen in je telefoon schrijft bits door elektronen door een dun isolatielaagje te laten tunnelen.</p></div>
          </div>
        </div>
        <div>
          <h2>Wat het níet betekent</h2>
          <div className="myth" style={{marginBottom:"12px"}}><h3><s>Het elektron leent even energie</s></h3><p style={{margin:"0",color:"var(--mute)"}}>De energie is voor en na de muur gelijk. Er is geen moment waarop het "extra" energie heeft. Het is gewoon een golf die in de muur niet meteen nul wordt.</p></div>
          <div className="myth"><h3><s>Je kunt door een deur lopen als je lang genoeg probeert</s></h3><p style={{margin:"0",color:"var(--mute)"}}>In theorie niet nul, in de praktijk wel: voor iets zo groot als jij is de kans kleiner dan één gedeeld door een getal met meer nullen dan er atomen in het heelal zijn.</p></div>
        </div>
      </div></section>
      <section className="band"><div className="wrap next panel">
        <div><h3>Volgende: spin</h3><p style={{margin:"0",color:"var(--mute)"}}>Een eigenschap die maar twee antwoorden kent.</p></div>
        <a className="b p" href="#spin">Naar experiment 6</a>
      </div></section>
    </main>
  );
}
