import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Spin() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>Spin</h1>
        <p>Zilveratomen vliegen door een magneet die ze omhoog of omlaag duwt, afhankelijk van hun spin. Daarna gaan de omhoog-atomen door de volgende magneet, die je zelf kunt draaien. Wat komt er aan het eind uit?</p>
        <div className="stage">
          <div>
            <div className="fig sgfig" id="gfw"><svg id="gs" role="img" aria-label="Keten van Stern-Gerlach-magneten met atomen"></svg></div>
            <div className="cap" style={{display:"block"}}>Omlaag-atomen worden na elke magneet geteld en weggevangen. Alleen omhoog gaat door.</div>
            <div className="panel bl" style={{marginTop:"16px"}}>
              <div className="fig blochfig" id="gbf"><svg id="gbs" role="img" aria-label="Bloch-bol met de spin van het laatste atoom"></svg></div>
              <div>
                <h3>De spin als pijl</h3>
                <p style={{color:"var(--mute)",fontSize:"15px",margin:"0"}}>De oranje pijl is de spin van het laatste atoom, de gele stippellijn de richting van de magneet die het net mat. Een magneet kan maar twee dingen zeggen: langs zijn lijn omhoog of omlaag. Sleep om te draaien.</p>
              </div>
            </div>
          </div>
          <div className="panel">
            <div id="gpredict">
              <h2>Voorspel eerst</h2>
              <p>Magneet 1 meet langs Z en laat alleen "omhoog" door. Magneet 2 meet langs X. Magneet 3 meet weer langs Z. Hoeveel van de atomen gaan bij magneet 3 omlaag?</p>
              <div className="opts">
                <button className="opt" data-v="0"><b style={{font:"700 22px Sora",width:"44px",textAlign:"center"}}>0%</b><span><b>Niemand</b><br/><small style={{color:"var(--mute)"}}>Ze waren toch al omhoog langs Z</small></span></button>
                <button className="opt" data-v="50"><b style={{font:"700 22px Sora",width:"44px",textAlign:"center"}}>50%</b><span><b>De helft</b><br/><small style={{color:"var(--mute)"}}>De X-meting wist het geheugen</small></span></button>
                <button className="opt" data-v="100"><b style={{font:"700 22px Sora",width:"44px",textAlign:"center"}}>100%</b><span><b>Allemaal</b><br/><small style={{color:"var(--mute)"}}>X keert ze om</small></span></button>
              </div>
            </div>
            <div id="gctrl" hidden>
              <div className="btns"><button className="b p" id="gStream">Stroom uit</button><button className="b" id="g1">Stuur 1</button><button className="b" id="g100">Stuur 100</button><button className="b" id="gClr">Wis tellers</button></div>
              <div className="row"><div className="lbl"><label htmlFor="gA">Magneet 1</label><b id="gvA"></b></div><input type="range" id="gA" min="0" max="180" step="15" defaultValue="0"/></div>
              <div className="row"><div className="lbl"><label htmlFor="gB">Magneet 2</label><b id="gvB"></b></div><input type="range" id="gB" min="0" max="180" step="15" defaultValue="90"/></div>
              <div className="row"><div className="lbl"><label htmlFor="gC">Magneet 3</label><b id="gvC"></b></div><input type="range" id="gC" min="0" max="180" step="15" defaultValue="0"/></div>
              <div className="sws"><label className="sw"><input type="checkbox" id="gUseB" defaultChecked/>Magneet 2 gebruiken</label></div>
              <div className="live" style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}>
                <div className="hl"><small>Laatste magneet: omlaag</small><b id="gDown"></b></div>
                <div><small>Quantumvoorspelling</small><b id="gPred"></b></div>
              </div>
              <div className="verdict" id="gverdict" hidden><h3></h3><p style={{margin:"0"}}></p></div>
            </div>
          </div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap two">
        <div className="fig2" id="gkf" style={{minHeight:"240px"}}><svg id="gks" role="img" aria-label="Klassiek verwacht een streep, gemeten twee vlekken"></svg></div>
        <div>
          <h2>Twee vlekken, geen streep</h2>
          <p>Als atomen kleine magneetjes zijn die alle kanten op kunnen wijzen, verwacht je op het scherm een streep: sommige een beetje omhoog, sommige een beetje omlaag. Stern en Gerlach zagen in 1922 iets anders: precies twee vlekken. De spin langs een richting heeft maar twee mogelijke uitkomsten.</p>
          <p>Gerlach stuurde Niels Bohr een ansichtkaart met een foto van de twee vlekken, en een felicitatie: Bohr had zoiets voorspeld.</p>
        </div>
      </div></section>
      <section className="band"><div className="wrap">
        <h2>Wat er gebeurt</h2>
        <div className="cols">
          <div><h3>Z en dan weer Z</h3><p>Zet magneet 2 op Z. Alles wat bij 1 omhoog ging, gaat bij 2 ook omhoog. De meting is herhaalbaar.</p></div>
          <div><h3>X wist het geheugen</h3><p>Meet je ertussen langs X, dan weet het atoom niet meer dat het omhoog was langs Z. Bij magneet 3 gaat de helft weer omlaag.</p></div>
          <div><h3>De halve hoek</h3><p>De kans op omhoog is cos²(θ/2), met θ de hoek tussen twee magneten. Op de Bloch-bol is X maar 90° van Z, maar "omlaag" is 180°. Daarom staat X op de evenaar.</p></div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1922</b><p><strong>Otto Stern en Walther Gerlach</strong> doen het in Frankfurt met een bundel zilveratomen.</p></div>
            <div><b>1925</b><p><strong>George Uhlenbeck en Samuel Goudsmit</strong> in Leiden stellen voor dat het elektron spin heeft.</p></div>
            <div><b>Nu</b><p>Een <strong>MRI-scanner</strong> leest de spin van de waterstofkernen in je lichaam uit. Spin is ook de basis van veel qubits.</p></div>
          </div>
        </div>
        <div>
          <h2>Wat het níet betekent</h2>
          <div className="myth"><h3><s>Spin is een tollend balletje</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Hendrik Lorentz rekende in 1925 al uit dat het oppervlak van zo'n balletje sneller dan het licht zou moeten draaien. Spin is een eigenschap zonder klassiek plaatje, die zich gedraagt als draaiimpuls.</p></div>
        </div>
      </div></section>
      <section className="band"><div className="wrap next panel">
        <div><h3>Volgende: verstrengeling</h3><p style={{margin:"0",color:"var(--mute)"}}>Twee spins die samen één toestand zijn, en een spel dat Einstein verliest.</p></div>
        <a className="b p" href="#verstrengeling">Naar experiment 7</a>
      </div></section>
    </main>
  );
}
