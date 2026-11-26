import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function Kijken() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>Kijken verandert alles</h1>
        <p>Dezelfde twee spleten, maar nu met een detector die meet door welke spleet elk elektron gaat. Onder het lab zie je de weg van het elektron als pijl op een Bloch-bol. Dat is dezelfde bol waarmee je later een qubit beschrijft.</p>
      
        <div className="stage2">
          <div className="g-lab">
            <div className="lab">
              <div className="fig wave" id="kfw"><canvas id="kcw" aria-label="Simulatie van de golf met detector bij de spleten"></canvas></div>
              <div className="fig" id="kfs"><canvas id="kcd"></canvas><canvas id="kco" aria-label="Detectorscherm met inslagen"></canvas></div>
            </div>
            <div className="cap"><div>Golf: hoe valer de kleur, hoe meer fase de detector heeft weggelekt</div><div>Scherm</div></div>
          </div>
      
          <div className="panel g-ctrl">
            <div id="kpredict">
              <h2>Voorspel eerst</h2>
              <p>We zetten een detector bij de spleten die bij elk elektron registreert of het door boven of onder ging. Er kijkt niemand naar de meter. Wat gebeurt er met de strepen?</p>
              <div className="opts">
                <button className="opt" data-v="blijven"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g fill="#eafff5"><rect x="6" y="25" width="32" height="5" rx="2.5"/><rect x="9" y="16" width="26" height="4" rx="2" opacity=".75"/><rect x="9" y="35" width="26" height="4" rx="2" opacity=".75"/><rect x="13" y="8" width="18" height="3" rx="1.5" opacity=".45"/><rect x="13" y="43" width="18" height="3" rx="1.5" opacity=".45"/></g></svg><span><b>De strepen blijven</b><br/><small style={{color:"var(--mute)"}}>Er kijkt toch niemand</small></span></button>
                <button className="opt" data-v="weg"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g fill="#eafff5" opacity=".85"><ellipse cx="22" cy="27" rx="15" ry="17"/></g></svg><span><b>De strepen verdwijnen</b><br/><small style={{color:"var(--mute)"}}>Er blijft één gladde vlek over</small></span></button>
                <button className="opt" data-v="meer"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g fill="#eafff5"><rect x="8" y="9" width="28" height="3" rx="1.5"/><rect x="8" y="17" width="28" height="3" rx="1.5"/><rect x="8" y="25" width="28" height="3" rx="1.5"/><rect x="8" y="33" width="28" height="3" rx="1.5"/><rect x="8" y="41" width="28" height="3" rx="1.5"/></g></svg><span><b>Scherpere strepen</b><br/><small style={{color:"var(--mute)"}}>De meting maakt het preciezer</small></span></button>
              </div>
            </div>
      
            <div id="kctrl" hidden>
              <div className="btns">
                <button className="b p" id="kStream">Stroom aan</button>
                <button className="b" id="kb1">Vuur 1</button>
                <button className="b" id="kb100">Vuur 100</button>
                <button className="b" id="kClr">Wis scherm</button>
              </div>
              <div className="count"><b id="kn">0</b><span>elektronen geland</span></div>
              <div className="row">
                <div className="lbl"><label htmlFor="kD">Hoe goed meet de detector</label><b id="kvD"></b></div>
                <input type="range" id="kD" min="0" max="100" step="5" defaultValue="0"/>
              </div>
              <div className="row">
                <div className="lbl"><label htmlFor="kP">Faseplaatje in de onderste spleet</label><b id="kvP"></b></div>
                <input type="range" id="kP" min="0" max="360" step="15" defaultValue="0"/>
              </div>
              <div className="row">
                <div className="lbl"><span>Detector uitlezen</span><b id="kvR"></b></div>
                <div className="seg" id="kread" style={{gridTemplateColumns:"repeat(2,minmax(0,1fr))"}}><button data-r="pad" className="on">Welke spleet</button><button data-r="gum">Quantumgum</button></div>
              </div>
              <div className="row">
                <div className="lbl"><span>Toon op het scherm</span></div>
                <div className="seg" id="kshow"><button data-s="0" className="on">Alles</button><button data-s="1">Boven</button><button data-s="2">Onder</button></div>
              </div>
              <div className="sws"><label className="sw"><input type="checkbox" id="kCount" defaultChecked/>Telling als lijn tekenen</label></div>
              <div className="status" id="kstatus"><i></i><span></span></div>
              <div className="verdict" id="kverdict" hidden>
                <h3 id="kvTitle"></h3>
                <p id="kvText" style={{margin:"0 0 12px"}}></p>
                <button className="b" id="kHalf">Zet de detector op 50%</button>
              </div>
            </div>
          </div>
      
          <div className="panel g-bloch bl">
            <div className="fig blochfig" id="kbf"><svg id="kbs" role="img" aria-label="Bloch-bol met de toestand van het pad van het elektron"></svg></div>
            <div>
              <h3>Het pad als qubit</h3>
              <p style={{color:"var(--mute)",fontSize:"15px"}}>Noordpool is "door boven", zuidpool "door onder". Op de evenaar gaat het elektron door beide tegelijk. Hoe korter de pijl, hoe vager de strepen. Sleep aan de bol om hem te draaien.</p>
              <div className="meter"><div className="lbl"><span>Zichtbaarheid strepen V</span><b id="kmV"></b></div><div className="bar v"><i id="kbV"></i></div></div>
              <div className="meter"><div className="lbl"><span>Weten welke spleet D</span><b id="kmD"></b></div><div className="bar"><i id="kbD"></i></div></div>
              <p style={{color:"var(--mute)",fontSize:"14px",margin:"12px 0 0"}}>V² + D² = <b id="kmS" style={{color:"var(--ink)"}}></b>. Meer weten kost strepen, altijd.</p>
            </div>
          </div>
        </div>
      </div></section>
      
      <section className="band alt"><div className="wrap">
        <h2>Wat er net gebeurde</h2>
        <div className="cols">
          <div><h3>Een gladde vlek in plaats van strepen</h3><p>Zodra de detector weet welke spleet, is het patroon precies de som van "alleen boven" en "alleen onder". Die twee liggen op het scherm bijna over elkaar, dus je ziet één brede vlek zonder donkere banden. Zet het scherm op Boven of Onder: elke groep is zo'n vlek.</p></div>
          <div><h3>Niemand hoeft te kijken</h3><p>Of iemand de meter afleest maakt niets uit. Het gaat erom dat de informatie ergens bestaat. Dan kan het elektron niet meer met zichzelf interfereren.</p></div>
          <div><h3>Half meten geeft halve strepen</h3><p>Zet de detector op 50% en de strepen komen deels terug. Het is geen aan/uit-schakelaar maar een schuif: hoe beter je weet welke weg, hoe vager de strepen.</p></div>
        </div>
      </div></section>
      
      <section className="band"><div className="wrap two">
        <div>
          <h2>Waarom de pijl krimpt</h2>
          <p>Twee mogelijkheden, boven en onder, werken precies als de 0 en 1 van een qubit. Zonder detector staat de pijl op de evenaar: het elektron gaat door allebei, met een vaste fase ertussen. Draai aan het faseplaatje en de pijl draait rond de evenaar, terwijl de strepen over het scherm schuiven.</p>
          <p>De detector raakt <strong>verstrengeld</strong> met het elektron: de detectorstand voor "boven" verschilt van die voor "onder". De fase tussen boven en onder lekt dan weg naar de detector. Voor het elektron alleen krimpt de pijl naar het midden van de bol. In het midden heb je geen superpositie meer, alleen nog "het is boven óf onder, 50/50".</p>
          <div className="formula">V² + D² ≤ 1</div>
          <p>Hoe goed je de weg weet (D) en hoe scherp de strepen zijn (V) zijn samen begrensd. In deze simulatie geldt precies het gelijkteken, omdat er geen ruis is.</p>
        </div>
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1927</b><p><strong>Niels Bohr</strong> noemt het complementariteit: golf- en deeltjesgedrag zie je nooit tegelijk volledig.</p></div>
            <div><b>1996</b><p><strong>Berthold-Georg Englert</strong> bewijst de ongelijkheid V² + D² ≤ 1.</p></div>
            <div><b>1998</b><p><strong>Dürr, Nonn en Rempe</strong> in Konstanz meten het met atomen. De strepen verdwijnen, terwijl de detector het atoom geen merkbare duw geeft. Het is de informatie, niet de klap.</p></div>
            <div><b>2002</b><p><strong>Walborn en collega's</strong> in Brazilië doen de quantumgum met fotonen: weg-informatie uitwissen en de strepen komen terug.</p></div>
          </div>
        </div>
      </div></section>
      
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>De quantumgum</h2>
          <p>Zet de detector op 100% en kies bij "Detector uitlezen" voor Quantumgum. Nu lezen we de detector zo uit dat de uitkomst niets meer zegt over boven of onder. Elk elektron krijgt een label: groep plus of groep min.</p>
          <p>Kijk eerst naar alles: een gladde vlek, geen strepen. Zet het scherm dan op één groep. Ineens zijn er strepen. De andere groep heeft strepen precies op de gaten ertussen. Samen vullen ze elkaar aan tot de gladde vlek.</p>
        </div>
        <div>
          <h2>Wat het níet betekent</h2>
          <div className="myth" style={{marginBottom:"12px"}}><h3><s>Een mens moet kijken</s></h3><p style={{margin:"0",color:"var(--mute)"}}>Een apparaat dat de weg vastlegt is genoeg, ook als niemand de uitslag ooit leest.</p></div>
          <div className="myth"><h3><s>De gum verandert het verleden</s></h3><p style={{margin:"0",color:"var(--mute)"}}>De strepen zie je alleen als je de puntjes sorteert met de uitkomsten van de detector. Op het scherm zelf verandert er niets. Er gaat geen signaal terug in de tijd.</p></div>
        </div>
      </div></section>
      
      <section className="band"><div className="wrap next panel">
        <div><h3>Volgende: het golfpakket</h3><p style={{margin:"0",color:"var(--mute)"}}>Waarom een elektron uitsmeert als je het laat gaan, en wat dat met onzekerheid te maken heeft.</p></div>
        <a className="b p" href="#golfpakket">Naar experiment 3</a>
      </div></section>
    </main>
  );
}
