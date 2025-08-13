import "../Last/Last.css";
import logo from '../../assets/last/logo.svg';
import youtube from '../../assets/last/youtube.png';
import twitter from '../../assets/last/twitter.png';
import telegram from '../../assets/last/telegram.png';

export default function Last() {
  return (
    <div className="last_main">
      <div className="last_container">
        <img className="last_background" src={logo} alt="logo-background" />
        <div className="last_header">
            <h2>JOIN OUR COMMUNITY</h2>
        </div>
        <img className="last_youtube" src={youtube} alt="youtube-logo" />
        <img className="last_twitter" src={twitter} alt="twitter_logo" />
        <img className="last_telegram" src={telegram} alt="telegram_logo" />
      </div>
    </div>
  )
}
