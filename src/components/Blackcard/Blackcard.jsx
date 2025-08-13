import "../../components/Blackcard/Blackcard.css";
import leftline from "../../assets/blackcard/leftline.svg";
import rightline from "../../assets/blackcard/rightline.svg";
import hand from "../../assets/blackcard/hand.png";
import bottomside from '../../assets/blackcard/bottomside.png';

export default function Blackcard() {
  return (
    <>
    <div className="blackcard_main">
      <div className="container_blackcard">
      <img className="leftline" src={leftline} alt="leftline" />
      <img className="rightline" src={rightline} alt="rightline" />
        <div className="blackcard_content">
          <div className="blackcard_title">
            <p>BLACK</p>
            <p>GAMEX</p>
            <p>CARD</p>
          </div>
          <div className="blackcard_description">
            <p>
              GAMEX Cards are available to purchase on <a href="#">Opensea</a>
            </p>
          </div>
        </div>
        <div className="blackcard_img">
          <img src={hand} alt="hand-img" />
        </div>
          <img className="bottomside" src={bottomside} alt="bottomside" />
      </div>
</div>
    </>
  );
}
