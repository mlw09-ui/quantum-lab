import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Qubit() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>De qubit</h1>
        <p>Een qubit is een pijl op de Bloch-bol. Boven is 0, onder is 1, en alles daartussen is een superpositie. Quantumpoorten draaien de pijl. Meten dwingt hem naar boven of naar onder.</p>
        <div className="stage">
          <div>
            <div className="fig blochfig" id="qbf" style={{maxWidth:"640px",marginInline:"auto"}}><svg id="qbs" role="img" aria-label="Interactieve Bloch-bol"></svg></div>
            <div className="cap" style={{display:"block",textAlign:"center"}}>Sleep om te draaien. De gele stippellijn is de as waar de laatste poort om draaide.</div>
          </div>
          <div className="panel">
            <div id="qpredict">
              <h2>Voorspel eerst</h2>
              <p>De pijl staat op |0⟩. We gebruiken twee keer de Hadamard-poort H, die een superpositie maakt. Waar eindigt de pijl?</p>
              <div className="opts">
                <button className="opt" data-v="0"><b style={{font:"700 18px Sora",width:"44px",textAlign:"center"}}>|0⟩</b><span><b>Terug bij 0</b><br/><small style={{color:"var(--mute)"}}>Twee keer is weer heen en terug</small></span></button>
                <button className="opt" data-v="1"><b style={{font:"700 18px Sora",width:"44px",textAlign:"center"}}>|1⟩</b><span><b>Helemaal bij 1</b><br/><small style={{color:"var(--mute)"}}>Twee kwartslagen is een halve slag</small></span></button>
                <button className="opt" data-v="eq"><b style={{font:"700 18px Sora",width:"44px",textAlign:"center"}}>50/50</b><span><b>Op de evenaar</b><br/><small style={{color:"var(--mute)"}}>Superpositie blijft superpositie</small></span></button>
              </div>
            </div>
            <div id="qctrl" hidden>
              <div className="gates" id="qgates"></div>
              <div className="row"><div className="lbl"><span>Zelf draaien om een as</span><b id="qvR"></b></div>
                <div className="seg" id="qax"><button data-a="x" className="on">X-as</button><button data-a="y">Y-as</button><button data-a="z">Z-as</button></div>
                <input type="range" id="qR" min="-180" max="180" step="15" defaultValue="45" style={{marginTop:"6px"}}/>
                <button className="b" id="qRot" style={{marginTop:"4px"}}>Draai</button></div>
              <div className="btns" style={{marginTop:"14px"}}><button className="b p" id="qM">Meet</button><button className="b" id="qM100">Meet 100 kopieën</button><button className="b" id="qUndo">Ongedaan</button><button className="b" id="qReset">Terug naar |0⟩</button></div>
              <div className="amps"><div><small>Kans op 0</small><b id="qp0"></b><div className="bar v"><i id="qb0"></i></div></div><div><small>Kans op 1</small><b id="qp1"></b><div className="bar"><i id="qb1"></i></div></div></div>
              <p className="state" id="qstate"></p>
              <div className="circ" id="qcirc"></div>
              <p id="qhist" style={{fontSize:"14px",color:"var(--mute)",margin:"8px 0 0"}}></p>
              <div className="verdict" id="qverdict" hidden><h3></h3><p style={{margin:"0"}}></p></div>
            </div>
          </div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Uitdagingen</h2>
          <p style={{color:"var(--mute)"}}>Gebruik alleen de poorten. Een vinkje verschijnt zodra je pijl op de goede plek staat.</p>
          <ul className="ch" id="qch"></ul>
        </div>
        <div>
          <h2>De poorten</h2>
          <div className="scroll"><table className="tab">
            <thead><tr><th>Poort</th><th>Wat de pijl doet</th></tr></thead>
            <tbody>
              <tr><td><b>X</b></td><td>Halve slag om de X-as. Wisselt 0 en 1, de quantum-NOT.</td></tr>
              <tr><td><b>Y</b></td><td>Halve slag om de Y-as.</td></tr>
              <tr><td><b>Z</b></td><td>Halve slag om de Z-as. Kansen blijven gelijk, de fase klapt om.</td></tr>
              <tr><td><b>H</b></td><td>Halve slag om de as tussen X en Z. Maakt van 0 een gelijke superpositie.</td></tr>
              <tr><td><b>S</b></td><td>Kwartslag om de Z-as.</td></tr>
              <tr><td><b>T</b></td><td>Achtste slag om de Z-as.</td></tr>
            </tbody></table></div>
        </div>
      </div></section>
      <section className="band"><div className="wrap two">
        <div>
          <h2>Waarom quantumcomputers werken</h2>
          <p>Eén qubit is niet bijzonder. De kracht zit in veel qubits die verstrengeld zijn: n qubits hebben samen 2ⁿ getallen nodig om te beschrijven. Bij 300 qubits zijn dat er meer dan er atomen in het zichtbare heelal zijn.</p>
          <p>Het lastige: bij meten krijg je maar één antwoord. Een quantumalgoritme draait de pijlen daarom zo dat foute antwoorden elkaar uitdoven en het goede antwoord versterkt wordt. Interferentie dus, net als bij de dubbele spleet. Twee keer H is daar het kleinste voorbeeld van.</p>
        </div>
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1985</b><p><strong>David Deutsch</strong> beschrijft een universele quantumcomputer.</p></div>
            <div><b>1994</b><p><strong>Peter Shor</strong> vindt een algoritme dat grote getallen veel sneller ontbindt, en dus veel versleuteling zou kraken.</p></div>
            <div><b>1995</b><p><strong>Ben Schumacher</strong> bedenkt het woord qubit.</p></div>
            <div><b>2019</b><p><strong>Google</strong> claimt met 53 qubits een rekentaak te doen die voor gewone computers onhaalbaar is.</p></div>
          </div>
        </div>
      </div></section>
      <section className="band alt"><div className="wrap">
        <h2>Wat het níet betekent</h2>
        <div className="cols">
          <div className="myth"><h3><s>Een quantumcomputer probeert alle antwoorden tegelijk</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Dan zou je bij meten een willekeurig antwoord krijgen. Het werkt alleen als interferentie de foute antwoorden uitdooft, en dat lukt maar voor sommige problemen.</p></div>
          <div className="myth"><h3><s>Een qubit is 0 en 1 tegelijk, dus twee bits</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Bij meten krijg je één bit eruit. De pijl beschrijft kansen en fase, niet twee verborgen waardes.</p></div>
          <div className="myth"><h3><s>Een quantumcomputer is gewoon een snellere pc</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Voor de meeste taken, zoals mail, games en video, is hij niet sneller. Hij wint alleen bij specifieke problemen.</p></div>
        </div>
      </div></section>
      <section className="band"><div className="wrap next panel">
        <div><h3>Dat was het hele lab</h3><p style={{margin:"0",color:"var(--mute)"}}>Van één spleet naar een qubit, in acht experimenten.</p></div>
        <a className="b p" href="#dubbele-spleet">Terug naar het begin</a>
      </div></section>
    </main>
  );
}
