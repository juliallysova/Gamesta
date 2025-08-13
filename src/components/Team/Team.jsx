import '../../components/Team/Team.css';
import david from '../../assets/team/david.svg';
import james from '../../assets/team/james.svg';
import jody from '../../assets/team/jody.svg';
import sanjay from '../../assets/team/sanjay.svg';
import spencer from '../../assets/team/spencer.svg';


export default function Team() {
  return (
    <>
        <div className="team_main">
            <div className="team_container">
                <div className="team_items">
                    <div className="team_header">
                    <h3>Gamesta Team</h3>
                </div>
                    <div className="team_item">
                        <img src={jody} alt="jody" />
                        <p className='item_name'>Jody Taylor</p>
                        <p className='item_profession'>COO</p>
                        <p className='item_info'>Chief Operating Officer Jody Taylor brings a world of experience and intuitive skills to the G A M E S T A group. Strength in strategic planning and a strong compulsion to create working solutions in all aspects of operations are well characterized by years of strategy consulting, change management and custom operational architectures. Though Jody is an avid investor in private companies, he is no stranger to the power of blockchain technologies and their influential potential over the entertainment sector.</p>
                    </div>
                    <div className="team_item">
                        <img src={james} alt="james" />
                        <p className='item_name'>James Rodd</p>
                        <p className='item_profession'>CMO</p>
                        <p className='item_info'>James joins GAMESTA with two decades of marketing experience, beginning in international sports and music festivals. This was followed by a period across South East Asia and beyond with the pinnacle of luxury hospitality, Four Seasons, before establishing his lux-brand marketing agency which transitioned into technology and GAMESTA.</p>
                    </div>
                    <div className="team_item">
                        <img src={spencer} alt="spencer" />
                        <p className='item_name'>Spencer Tarring </p>
                        <p className='item_profession'>CEO</p>
                        <p className='item_info'>Founder of VMG & DopeWarz, Spencer comes with a wealth of experience in both startups & crypto, having exited 5+ businesses in a 20 year career of entrepreneurship. He also is an internationally renowned DJ and runs a successful youtube channel called Crypto Money Life. A regular guest on Bitboys ATB show, he is well connected within the crypto & influencer community.</p>
                    </div>
                    <div className="team_item">
                        <img src={david} alt="david" />
                        <p className='item_name'>David Silvester</p>
                        <p className='item_profession'>Head of Research & BD</p>
                        <p className='item_info'>David has 8 years experience developing and consulting businesses in the global start-up scene. He’s an active crypto trader and VC founder, with a passionate focus on the power of Blockchain to connect, entertain, and solve world problems. He has a wealth of academic and business research experience, a Masters in Service Design (UX/CX), an Oxford University certification in Blockchain development and an MBA.</p>
                    </div>
                    <div className="team_item sanjay">
                        <img src={sanjay} alt="sanjay" />
                        <p className='item_name'>Sanjay Jadhav</p>
                        <p className='item_profession'>CTO</p>
                        <p className='item_info'>Sanjay is a serial techpreneur with 20+ years’ expertise in building scalable disruptive products $MMM honing in on Blockchain, AI, AR & Big Data. He is a visionary and had his Augmented Reality SaaS platform in 2012 serving DIY AR Apps & AR Ecommerce for bluechips. He is passionate about solving real world problems with a customer-centric approach and excels in developing & leading high performance, collaborative and distributed multicultural teams. He is an avid M&A strategist and crypto trader/investor.</p>
                    </div>
                </div>
            </div>
        </div>
    </>
  )
}
