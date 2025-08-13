import "../Partners/Partners.css";
import bca from "../../assets/partners/bca.svg";
import novabit from "../../assets/partners/novabit.svg";
import oxball from "../../assets/partners/oxball.svg";
import bluewheel from "../../assets/partners/bluewheel.svg";
import dao from "../../assets/partners/dao.svg";
import quinox from "../../assets/partners/quinox.svg";
import vmg from "../../assets/partners/vmg.svg";
import legion from "../../assets/partners/legion.svg";
import ghaf from "../../assets/partners/ghaf.svg";
import game from "../../assets/partners/game.svg";
import dope from "../../assets/partners/dope.svg";
import criterion from "../../assets/partners/criterion.svg";
import brotherhood from "../../assets/partners/brotherhood.svg";
import maven from "../../assets/partners/maven.svg";
import grizzly from "../../assets/partners/grizzly.svg";

export default function Partners() {
  return (
    <div className="partners_main">
      <div className="partners_container">
        <div className="partners_header">
          <h3>Partners &  <br />Investors</h3>
        </div>
        <div className="partners_items">
          <div className="partners_item">
            <img src={dope} alt="Dope" />
          </div>
          <div className="partners_item">
            <img src={game} alt="Game" />
          </div>
          <div className="partners_item">
            <img src={vmg} alt="VMG" />
          </div>
          <div className="partners_item">
            <img src={quinox} alt="Quinox" />
          </div>
          <div className="partners_item">
            <img src={oxball} alt="Oxball" />
          </div>

          <div className="partners_item">
            <img src={novabit} alt="Novabit" />
          </div>
          <div className="partners_item">
            <img src={criterion} alt="Criterion" />
          </div>
          <div className="partners_item">
            <img src={ghaf} alt="Ghaf" />
          </div>
          <div className="partners_item">
            <img src={legion} alt="Legion" />
          </div>
          <div className="partners_item">
            <img src={dao} alt="DAO" />
          </div>
          <div className="partners_item">
            <img src={bluewheel} alt="Bluewheel" />
          </div>

          <div className="partners_item">
            <img src={bca} alt="BCA" />
          </div>
          <div className="partners_item">
            <img src={brotherhood} alt="Brotherhood" />
          </div>
          <div className="partners_item">
            <img src={maven} alt="Maven" />
          </div>
          <div className="partners_item">
            <img src={grizzly} alt="Grizzly" />
          </div>
        </div>
      </div>
    </div>
  );
}
