import "../Footer/Footer.css";
import logo from '../../assets/footer/logo.svg';
import youtube from '../../assets/footer/youtube.svg';
import twitter from '../../assets/footer/twitter.svg';
import telegram from '../../assets/footer/telegram.svg';
import background from '../../assets/footer/backgroundfooter.svg'

export default function Footer() {
  return (
      <div className="footer_main">
      <div className="footer_container">
        <div className="footer_leftside">
            <img className="laftside_logo" src={logo} alt="" />
            <p>© 2022 Gamesta.</p>
            <p>All rights reserved.</p>
        </div>
        <div className="footer_center">
            <div className="footer_center-one">
                <ul>
                    <li><a href="#">Play 2 Earn</a></li>
                    <li><a href="#">Ecosystem</a> </li>
                    <li><a href="#">Roadmap</a></li>
                </ul>
            </div>
            <div className="footer_center-two">
                <ul>
                    <li><a href="#">Team</a></li>
                    <li><a href="#">Partnership</a></li>
                    <li><a href="#">Contact us</a></li>
                </ul>
            </div>
            <div className="footer_center-three">
            <ul>
                <li><a href="#">Terms of service</a></li>
                <li><a href="#">Privacy policy</a></li>
                <li><a href="#">Whitepaper</a></li>
            </ul>
            </div>

        </div>
        <div className="footer_rightside">
            <div className="footer_rightside-btn">
                <button className="footer_rightside-btn">Stake GSG</button>
            </div>
            <div className="footer_rightside-content">
                <p>Join us</p>
                <img src={youtube} alt="youtube-logo" />
                <img src={twitter} alt="twitter_logo" />
                <img src={telegram} alt="telegram-logo" />
            </div>
        </div>
      </div>
    </div>
  )
}
