import '../Advisors/Advisors.css';
import alex from '../../assets/advisors/alex.svg';
import sam from '../../assets/advisors/sam.svg';
import sundeep from '../../assets/advisors/sundeep.svg';
import willy from '../../assets/advisors/willy.svg';


export default function Advisors() {
  return (
    <>
        <div className="advisors_main">
            <div className="advisors_container">
            <div className="advisors_header">
                <h2>Advisors</h2>
            </div>
                <div className="advisors_items">
                    <div className="advisors_item">
                        <img src={sam} alt="sam" />
                        <p className="item_name">Sam Maz</p>
                        <p className="item_profession">Vespertine Capital</p>
                        <p className="item_info">Master Nomad holds a Ph.D. and currently works as a senior data scientist, having honed an expertise in AI and machine-learning techniques across numerous industries, including healthcare, regulatory services, and M&A investment banking. He is also an experienced crypto advisor who has gained trust and established relationships with numerous entities across the crypto landscape.</p>
                    </div>
                    <div className="advisors_item">
                        <img src={alex} alt="alex" />
                        <p className="item_name">Alex Philippine</p>
                        <p className="item_profession">Samurai Launch Pad</p>
                        <p className="item_info">Alex is currently Head of the Samurai Launchpad and Head of BD at CyberFi which offer an Asset Management Platform fully automated and cross-chained. Currently advising Dehealth on go to the Market strategies, he was an early consultant in many current top 100 projects such as Elrond and Terra.</p>
                    </div>
                    <div className="advisors_item">
                        <img src={sundeep} alt="sundeep" />
                        <p className="item_name">Sundeep</p>
                        <p className="item_profession">Trustswap</p>
                        <p className="item_info">Core Team Member of TrustSwap. Designed tokenomics for various projects and/or serving as a strategic advisor/consultant for multiple projects spanning across DeFi and GameFi like QANX, BlockBank, LedgerScore, Carbon, ISPOLINK, Fidira, Sekuritance, Oneto11, etc. Has a professional background in Engineering with multiple graduate degrees. Has 5+ years experience in the cryptocurrency space</p>
                    </div>
                    <div className="advisors_item">
                        <img src={willy} alt="willy" />
                        <p className="item_name">Willy</p>
                        <p className="item_profession">Equinox</p>
                        <p className="item_info">CEO of Equinox. Willy is more than 10 years an experienced Chief Executive Officer. Entrepreneur in the field of blockchain and cryptocurrency since 2011, Fund Manager at Cryptokerr VC (now Equinox VC Studio) and Advisor and Investor involved in launching over 80 projects in the space.</p>
                    </div>
                </div>
            </div>
            </div>
    </>
  )
}
