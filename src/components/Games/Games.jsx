import React from "react";
import "../../components/Games/Games.css";
import axie from '../../assets/games/image1.svg';
import stars from '../../assets/games/image2.svg';
import crypto from '../../assets/games/image3.svg';
import plant from '../../assets/games/image4.svg';
import farmers from '../../assets/games/image5.svg';
import forest from '../../assets/games/image6.svg';
import dope from '../../assets/games/image7.svg';
import splint from '../../assets/games/image8.svg';

export default function Games() {
  return (
    <>
      <div className="games_main">
        <div className="container">
            <div className="games_head">
                <p>Play 2 Earn Games</p>
            </div>
            <div className="games_content">
                <img className="games_content-item" src={axie} alt="axie-img" />
                <img className="games_content-item" src={stars} alt="stars-img" />
                <img className="games_content-item" src={crypto} alt="crypto-img" />
                <img className="games_content-item" src={plant} alt="plant-img" />
                <img className="games_content-item" src={farmers} alt="farmers-img" />
                <img className="games_content-item" src={forest} alt="forest-img" />
                <img className="games_content-item" src={dope} alt="dope-img" />
                <img className="games_content-item" src={splint} alt="splint-img" />
            </div>
        </div>
      </div>
    </>
  );
}
