import '../Applications/Applications.css';
import gpad from '../../assets/applications/Group48.svg';
import trading from '../../assets/applications/Group49.svg';
import gamedevelop from '../../assets/applications/Group47.svg';
import gavatar from '../../assets/applications/Group50.svg';
import gamestaapi from '../../assets/applications/Group46.svg';
import earntobuy from '../../assets/applications/Group52.svg';
import loantobuy from '../../assets/applications/Group51.svg';

export default function Applications() {
return (
    <div>
        <div className="applications_main">
            <div className="container">
                <div className="applications_header">
                    <h2>Future <br /> Applications</h2>
                </div>
            <button className='applications_btn'>Read more in our Whitepaper</button>
                <img className='trading-img' src={trading} alt="trading-img" />
                <img className='gpad-img' src={gpad} alt="gpad-img" />
                <img className='gamedevelop-img' src={gamedevelop} alt="gamedevelop-img" />
                <img className='gavatar-img' src={gavatar} alt="gavatar-img" />
                <img className='gamestaapi-img' src={gamestaapi} alt="gamestaapi-img" />
                <img className='earntobuy-img' src={earntobuy} alt="earntobuy-img" />
                <img className='loantobuy-img' src={loantobuy} alt="loantobuy-img" />
            </div>
        </div>
    </div>
)
}
