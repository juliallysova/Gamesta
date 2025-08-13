import '../Agency/Agency.css'
import agency from '../../assets/agency/agency.svg';
import mainimage from '../../assets/agency/main.svg'; 
import leftblock from '../../assets/agency/leftblock.svg';
import rightblock from '../../assets/agency/rightblock.svg';
import lineleft from '../../assets/agency/lineleft.svg';
import lineright from '../../assets/agency/lineright.svg';



export default function Agency() {
return (
    <>
    <div className="agency_main">
        <div className="container">
            <img className="agency_line-left" src={lineleft} alt="line-left" />
            <img className="agency_line-right" src={lineright} alt="line-right" />
            <div className="agency_mainimage">
                <img src={mainimage} alt="" />
            </div>
            <div className="agency_header">
                <img src={agency} alt="agncy-name" />
                <div className="agency_header-content">
                    <p className="agency_header-name">Marketing solutions to navigate you through the metaverse and beyond.</p>
                    <p className="agency_header-text">Having performed in-house marketing for our own projects and incubations, we realised what could be done with strategic thinking, connections and hard work.</p>
                    <button className='agency_btn'>Go to G Agency site</button>
                </div>
            </div>
            <div className="agency_leftblock">
                <img src={leftblock} alt="left-block" />
            </div>
            <div className="agency_rightblock">
                <img src={rightblock} alt="" />
            </div>
        </div>
    </div>
    </>
)
}
