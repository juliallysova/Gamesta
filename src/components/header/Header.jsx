import './App.css';
import logo from "../../assets/logo.png";
import mexc from "../../assets/mexc.svg";
import quickswap from "../../assets/quickswap.svg";
import twitter from "../../assets/socialIcon/Twitter.svg";
import telegram from "../../assets/socialIcon/Telegram.svg";
import youtube from "../../assets/socialIcon/youtube.svg";
import laptop from "../../assets/laptop.svg";
import heroone from "../../assets/heroone.svg";
import herotwo from "../../assets/herotwo.svg";
import herothree from "../../assets/herothree.svg";
import herofour from "../../assets/herofour.svg";
import herofive from "../../assets/herofive.svg";
import herosix from "../../assets/herosix.svg";
import heroseven from "../../assets/heroseven.svg";
import heroeight from "../../assets/heroeight.svg";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

function Header() {
  gsap.registerPlugin(useGSAP);

  useGSAP(() => {
    gsap.to(".header__small-image.heroone", {
      scale: 1.2,
      y: -200,
      x: 450,
      duration: 1.5,
      ease: "power2.out",
      delay: 0.1,
    });
    gsap.to(".header__small-image.herotwo", {
      scale: 1.2,
      y: -40,
      x: -300,
      duration: 1.5,
      ease: "power2.out",
      delay: 0.1,
    });
    gsap.to(".header__small-image.herothree", {
      scale: 1.5,
      y: 150,
      x: 40,
      duration: 1.2,
      ease: "power2.out",
      delay: 0.1,
    });
    gsap.to(".header__small-image.herofour", {
      scale: 1.2,
      y: -100,
      x: 0,
      duration: 1.2,
      ease: "power2.out",
    });
    gsap.to(".header__small-image.herofive", {
      scale: 1.2,
      y: -250,
      x: -10,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.to(".header__small-image.herosix", {
      scale: 1.2,
      y: 30,
      x: -10,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.to(".header__small-image.heroseven", {
      scale: 1.2,
      y: -50,
      x: -20,
      duration: 0.8,
      ease: "power2.out",
    });
    gsap.to(".header__small-image.heroeight", {
      scale: 1.2,
      y: 50,
      x: 150,
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.to(".header__bg", {
      // clipPath: "polygon(0 0, 100% 0, 100% 85%, 0 100%)",
      duration: 1.5,
      ease: "power2.out",
    });
    gsap.to(".header__top", {
      opacity: 1,
      y: 0,
      duration: 1.3,
      ease: "power2.out",
      delay: 0.5,
    });
    gsap.from(".header__logo", {
      scale: 0.5,
      opacity: 0,
      duration: 1.5,
      ease: "elastic.out(1, 0.5)",
    });
    gsap.to(".header__logo", {
      x: -550,
      y: -470,
      duration: 1,
      delay: 0.5,
      scale: 0.2,
      opacity: 0,
    });
    gsap.to(".header__main-info", {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.5,
    });
    gsap.to(".header__head-heading", {
      opacity: 1,
      y: 30,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.5,
    });
    gsap.to(".header__mainimage", {
      opacity: 1,
      scale: 1,
      duration: 1.5,
      ease: "power3.out",
      delay: 0.5,
    });
  }, []);

  return (
    <>
      <header className="header">
        <div class="header__bg"></div>
        <div className="container">
          <div className="header__logo">
            <img src={logo} alt="header__logo-img" />
          </div>
          <div className="header__top">
            <div className="header__logo-img">
              <img src={logo} alt="header__logo-img" />
            </div>
            <nav className="header__nav">
              <ul className="header__menu">
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Play 2 Earn
                  </a>
                </li>
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Ecosystem
                  </a>
                </li>
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Roadmap
                  </a>
                </li>
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Roadmap
                  </a>
                </li>
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Partnership
                  </a>
                </li>
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Incubator
                  </a>
                </li>
                <li className="header__menu-item">
                  <a href="#" className="header__menu-link">
                    Contact us
                  </a>
                </li>
              </ul>
            </nav>
            <button className="header__button">Strake GSG</button>
          </div>
          <div className="header__head">
            <h1 className="header__head-heading">A.I. Guardians of GameFi</h1>
          </div>

          <div className="header__main">
            <div className="header__main-info">
              <p className="header__subtitle-text">
                The next generation of GameFi, bred through <br />
                advancing technologies to deliver solutions to, <br /> while
                building symbiotic relationships in, the <br />
                ever-expanding community.
              </p>
              <div className="header__button-group">
                <p className="header__button-caption">Buy GSG</p>
                <div className="header__exchange-buttons">
                  <button className="header__exchange-button header__exchange-button_mexc">
                    <img
                      className="header__exchange-button-img"
                      src={mexc}
                      alt="exchange-button-img"
                    />
                    <p>MEXC</p>
                  </button>
                  <button className="header__exchange-button header__exchange-button_quickswap">
                    <img
                      className="header__exchange-button-img"
                      src={quickswap}
                      alt="exchange-button-img"
                    />
                    <p>Quickswap</p>
                  </button>
                </div>
              </div>

              <div className="header__social-group">
                <p className="header__social-caption">Join our community</p>
                <div className="header__social-links">
                  <button className="header__social-link header__social-link_youtube">
                    <img
                      className="header__social-link-img"
                      src={youtube}
                      alt="youtube-icon"
                    />
                    <p>Youtube</p>
                  </button>
                  <button className="header__social-link header__social-link_twitter">
                    <img
                      className="header__social-link-img"
                      src={twitter}
                      alt="twitter-icon"
                    />
                    <p>Twitter</p>
                  </button>
                  <button className="header__social-link header__social-link_telegram">
                    <img
                      className="header__social-link-img"
                      src={telegram}
                      alt="telegram-icon"
                    />
                    <p>Telegram</p>
                  </button>
                </div>
              </div>
            </div>

            <div className="header__grafics">
              <div className="header__mainimage">
                <img src={laptop} alt="laptop" />
              </div>
              <div className="header__secondaryimage">
                <img
                  className="header__small-image heroone"
                  src={heroone}
                  alt=""
                />
                <img
                  className="header__small-image herotwo"
                  src={herotwo}
                  alt=""
                />
                <img
                  className="header__small-image herothree"
                  src={herothree}
                  alt=""
                />
                <img
                  className="header__small-image herofour"
                  src={herofour}
                  alt=""
                />
                <img
                  className="header__small-image herofive"
                  src={herofive}
                  alt=""
                />
                <img
                  className="header__small-image herosix"
                  src={herosix}
                  alt=""
                />
                <img
                  className="header__small-image heroseven"
                  src={heroseven}
                  alt=""
                />
                <img
                  className="header__small-image heroeight"
                  src={heroeight}
                  alt=""
                />
              </div>
            </div>
          </div>
        </div>
      </header>
    </>
  );
}

export default Header;
