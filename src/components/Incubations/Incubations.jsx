import React from 'react';
import '../Incubations/Incubations.css';
import line from '../../assets/incubations/line.svg';
import check from '../../assets/incubations/check.svg';

export default function Incubations() {
  return (
    <>
        <div className="incubations_main">
            <div className="container">
            <img className="incubations_line" src={line} alt="line-img" />
                <div className="incubations_header">
                    <h3>Incubation & Advisory</h3>
                </div>
                <div className="incubations_content">
                    <div className="incubations_content-text">
                        <p>GAMESTA brings value to new crypto projects through its experience in <br /> Gaming, P2E, Metaverse, and Blockchain. Through previous success, <br /> connections, and experience we are able to add unique value add <br /> propositions, allowing developers and creatives to concentrate on their skills. </p>
                    </div>
                    <div className="incubations_content-items">
                        <p>Services include:</p>
                        <ul>
                            <li> <img src={check} alt="check" /> Tokenomics & Strategy</li>
                            <li> <img src={check} alt="check" /> GAMESTA Investor Network</li>
                            <li> <img src={check} alt="check" /> Brand Association</li>
                            <li> <img src={check} alt="check" /> CEX, DEX, & Launchpad</li>
                        </ul>
                </div>
                </div>

            </div>
        </div>
        
    </>
  )
}
