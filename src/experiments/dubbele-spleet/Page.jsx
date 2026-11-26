import useExperiment from '../../hooks/useExperiment.js';
import { mount } from './run.js';

export default function DubbeleSpleet() {
  const ref = useExperiment(mount);
  return (
    <main ref={ref}>
      <section className="band hero"><div className="wrap">
        <h1>De dubbele spleet</h1>
        <p>Richard Feynman zei dat dit ene experiment het hele mysterie van de quantummechanica bevat. Links zie je een elektron als golf op een wand met twee spleten afgaan, live doorgerekend. Rechts staat het scherm waar de elektronen één voor één landen.</p>
      
        <div className="stage">
          <div>
            <div className="lab">
              <div className="fig wave" id="fw"><canvas id="cw" aria-label="Simulatie van de golffunctie die door de spleten gaat"></canvas></div>
              <div className="fig" id="fs"><canvas id="cd"></canvas><canvas id="co" aria-label="Detectorscherm met inslagen"></canvas></div>
            </div>
            <div className="cap"><div>Golf: kleur is de fase, helderheid de kans</div><div>Detectorscherm</div></div>
          </div>
      
          <div className="panel">
            <div id="predict">
              <h2>Voorspel eerst</h2>
              <p>We schieten elektronen één voor één op de wand. Er is er telkens maar één onderweg. Wat verschijnt er na een tijdje op het scherm?</p>
              <div className="opts">
                <button className="opt" data-v="twee"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g fill="#eafff5"><rect x="6" y="16" width="32" height="6" rx="3"/><rect x="6" y="32" width="32" height="6" rx="3"/></g></svg><span><b>Twee strepen</b><br/><small style={{color:"var(--mute)"}}>Achter elke spleet één, net als bij knikkers</small></span></button>
                <button className="opt" data-v="veel"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><g fill="#eafff5"><rect x="6" y="25" width="32" height="5" rx="2.5"/><rect x="9" y="16" width="26" height="4" rx="2" opacity=".75"/><rect x="9" y="35" width="26" height="4" rx="2" opacity=".75"/><rect x="13" y="8" width="18" height="3" rx="1.5" opacity=".45"/><rect x="13" y="43" width="18" height="3" rx="1.5" opacity=".45"/></g></svg><span><b>Een heleboel strepen</b><br/><small style={{color:"var(--mute)"}}>Met donkere banden ertussen</small></span></button>
                <button className="opt" data-v="vlek"><svg viewBox="0 0 44 54"><rect width="44" height="54" rx="6" fill="#06070a"/><ellipse cx="22" cy="27" rx="14" ry="12" fill="#eafff5" opacity=".85"/></svg><span><b>Eén vlek in het midden</b><br/><small style={{color:"var(--mute)"}}>Alles smeert een beetje uit</small></span></button>
              </div>
            </div>
      
            <div id="ctrl" hidden>
              <div className="btns">
                <button className="b p" id="bStream">Stroom aan</button>
                <button className="b" id="b1">Vuur 1</button>
                <button className="b" id="b100">Vuur 100</button>
                <button className="b" id="bClr">Wis scherm</button>
              </div>
              <div className="count"><b id="nHits">0</b><span>elektronen geland</span></div>
      
              <div className="row">
                <div className="lbl">Open spleten</div>
                <div className="seg" id="mode"><button data-m="boven">Alleen boven</button><button data-m="beide" className="on">Beide</button><button data-m="onder">Alleen onder</button></div>
              </div>
              <div className="row">
                <div className="lbl"><label htmlFor="sd">Afstand tussen de spleten</label><b id="vd"></b></div>
                <input type="range" id="sd" min="14" max="48" step="2" defaultValue="24"/>
              </div>
              <div className="row">
                <div className="lbl"><label htmlFor="sw">Breedte van een spleet</label><b id="vw"></b></div>
                <input type="range" id="sw" min="2" max="10" step="2" defaultValue="6"/>
              </div>
              <div className="row">
                <div className="lbl"><label htmlFor="sk">Snelheid van het elektron</label><b id="vk"></b></div>
                <input type="range" id="sk" min="0.8" max="1.8" step="0.05" defaultValue="1.2"/>
              </div>
              <div className="sws">
                <label className="sw"><input type="checkbox" id="tCount" defaultChecked/>Telling als lijn tekenen</label>
                <label className="sw"><input type="checkbox" id="tClass"/>Klassieke verwachting <em id="eClass"></em></label>
                <label className="sw"><input type="checkbox" id="tTheory"/>Strepen volgens λL/d aanstrepen</label>
              </div>
              <div className="status" id="status"><i></i><span></span></div>
      
              <div className="verdict" id="verdict" hidden>
                <h3 id="vTitle"></h3>
                <p id="vText" style={{margin:"0 0 12px"}}></p>
                <button className="b" id="bClose">Doe de onderste spleet dicht</button>
              </div>
            </div>
          </div>
        </div>
      </div></section>
      
      <section className="band alt"><div className="wrap">
        <h2>Wat er net gebeurde</h2>
        <div className="cols">
          <div><h3>Elk elektron is een deeltje</h3><p>Het landt altijd als één scherp puntje op één plek. Nooit een half elektron, nooit een vlekje verdeeld over het scherm.</p></div>
          <div><h3>Samen tekenen ze een golf</h3><p>De puntjes vormen strepen met donkere banden ertussen. Dat patroon kan alleen ontstaan als er iets door beide spleten tegelijk ging en met zichzelf overlapte.</p></div>
          <div><h3>Ook als ze één voor één gaan</h3><p>Er is geen tweede elektron om tegenaan te botsen. Elk elektron interfereert dus met zichzelf. Waar het precies landt is puur toeval, maar de kansverdeling ligt vast.</p></div>
        </div>
      </div></section>
      
      <section className="band"><div className="wrap two">
        <div>
          <h2>Waarom strepen?</h2>
          <p>De golf gaat door beide spleten. Daarna heb je twee golven die elkaar overlappen. Waar een top op een top valt, versterken ze elkaar en landen veel elektronen. Waar een top op een dal valt, doven ze elkaar uit en komt er precies niets.</p>
          <p>Of het top-op-top is, hangt af van het verschil in afstand tot de twee spleten. Daarom liggen de strepen op vaste afstanden:</p>
          <div className="formula">Δy ≈ λ · L / d</div>
          <div className="live">
            <div><small>Golflengte λ</small><b id="fl"></b></div>
            <div><small>Afstand tot scherm L</small><b id="fL"></b></div>
            <div><small>Spleetafstand d</small><b id="fd"></b></div>
            <div className="hl"><small>Streepafstand Δy</small><b id="fy"></b></div>
          </div>
          <p>Alles in roosterpunten van de simulatie. Sleep aan de schuifjes hierboven en kijk: spleten verder uit elkaar geeft strepen dichter op elkaar. Een sneller elektron heeft een kortere golflengte (de Broglie: λ = h / p), dus ook dichtere strepen.</p>
        </div>
        <div className="fig2" id="pd"><svg id="pds" role="img" aria-label="Twee golven vanuit twee spleten die elkaar versterken en uitdoven"></svg></div>
      </div></section>
      
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>De klassieke check</h2>
          <p>Zet "Klassieke verwachting" aan. De gestippelde lijn is wat je krijgt als je eerst alleen de bovenste spleet openzet, dan alleen de onderste, en de twee patronen optelt. Zo zou het gaan als elk elektron netjes door één spleet ging.</p>
          <p>Met beide spleten open klopt dat niet. Op sommige plekken landen er nu <strong>minder</strong> elektronen dan met één spleet open. Een extra opening maakt een plek dus slechter bereikbaar. Bij knikkers kan dat niet; bij golven wel.</p>
        </div>
        <div>
          <h2>Echt gedaan</h2>
          <div className="tl">
            <div><b>1801</b><p><strong>Thomas Young</strong> laat met licht door twee spleten zien dat licht een golf is.</p></div>
            <div><b>1961</b><p><strong>Claus Jönsson</strong> doet het in Tübingen met elektronen. Ook materie blijkt golven te maken.</p></div>
            <div><b>1989</b><p><strong>Akira Tonomura</strong> en zijn team bij Hitachi sturen de elektronen één voor één, en zien het patroon puntje voor puntje ontstaan. Precies wat jij net deed.</p></div>
            <div><b>1999</b><p>Een team in <strong>Wenen</strong> rond Arndt en Zeilinger doet het met C60-moleculen: voetballetjes van 60 koolstofatomen.</p></div>
          </div>
        </div>
      </div></section>
      
      <section className="band"><div className="wrap">
        <h2>Wat het níet betekent</h2>
        <div className="cols">
          <div className="myth"><h3><s>Het elektron splitst in tweeën</s></h3><p>De golf gaat door beide spleten, maar je meet altijd één heel elektron op één plek. De golf vertelt alleen waar het waarschijnlijk landt.</p></div>
          <div className="myth"><h3><s>De elektronen botsen op elkaar</s></h3><p>Ook als er telkens maar één onderweg is, ontstaat hetzelfde patroon. Dat zag je zelf met de knop "Vuur 1".</p></div>
          <div className="myth"><h3><s>Bewustzijn laat de golf instorten</s></h3><p>Wat het patroon verandert is een meting door welke spleet het elektron ging, door een apparaat. Of er een mens kijkt maakt niet uit. Dat is experiment 2.</p></div>
        </div>
      </div></section>
      
      <section className="band alt"><div className="wrap two">
        <div>
          <h2>Onder de motorkap</h2>
          <p>Dit is geen animatie. De simulatie lost de tijdsafhankelijke Schrödingervergelijking op een rooster van 256 × 256 punten op, met de split-step Fourier-methode (ħ = m = 1). De wand is een gebied waar de golf niet mag komen, en aan de randen wordt de golf zacht weggedempt zodat hij niet terugkaatst.</p>
          <p>Het scherm telt hoeveel golf er langskomt. Daaruit volgt de kansverdeling, en elk elektron landt op een plek die met die kans getrokken wordt. Eén ding is opgepoetst: rechts van de wand is de helderheid apart geschaald, anders zie je de doorgelaten golf amper.</p>
        </div>
        <div className="next panel">
          <div><h3>Volgende: kijken verandert alles</h3><p style={{margin:"0",color:"var(--mute)"}}>Zet een detector bij de spleten en zie de strepen verdwijnen.</p></div>
          <a className="b p" href="#kijken">Naar experiment 2</a>
        </div>
      </div></section>
    </main>
  );
}
