import '../Playearn/Playearn.css';
import artboard from '../../assets/playearn/artboard.svg';
import coin from '../../assets/playearn/coin.svg';
import gamepad from '../../assets/playearn/gamepad.svg';
import piechart from '../../assets/playearn/piechart.svg';

export default function Playearn() {
return (
    <>
    <div className="playearn_main">
    <div className="container">
    <div className='playearn__header'>
        <h2>Play 2 earn</h2>
    </div>
    <div className="playearn_subheader">
        <p>Play 2 Earn</p>
    </div>
    <div className="playearn_content">
        <h3 className='playearn_content-head'>Play to Earn is flipping the gaming industry on its head</h3>
        <div className='playearn_content-text'>
            <p>With the introduction of blockchain technology and the ability to create trustless networks, gaming developers are now able to reward and incentivise the players that make up the core value of the game.</p>
        </div>
    </div>
    <div className="playearn_items">
        <div className='playearn_item'>
            <div className="playearn_item-img-icon">
                <img className='playearn_item-img'  src={artboard} alt="artboard-icon" />
            </div>
            <div className="playearn_item-content">         
                <h3 className='playearn_item-title'>NFT’s</h3>
                <p className='playearn_item-text'>In-game asset ownership through the use of NFT’s provides additional value to the players when the asset is used in the game. 
                As they increase the XP of an asset, its value increases, meaning players are incentivized to spend time in the game, cashing out by selling their assets whenever they wish.</p>
            </div>
        </div>
            <div className='playearn_item'>
            <div className="playearn_item-img-icon">
                <img className='playearn_item-img'  src={piechart} alt="piechart-icon" />
            </div>
            <div className="playearn_item-content">         
                <h3 className='playearn_item-title'>Token Dynamics</h3>
                <p className='playearn_item-text'>The play 2 earn model enables game developers to create value in unique tokens associated with the game. 
                These tokens provide utility, and therefore value to the players that earn them.</p>
            </div>
        </div>
        <div className='playearn_item'>
            <div className="playearn_item-img-icon">
                <img className='playearn_item-img'  src={gamepad} alt="gamepad-icon" />
            </div>
            <div className="playearn_item-content">         
                <h3 className='playearn_item-title'>Empowerment</h3>
                <p className='playearn_item-text'>Play 2 Earn is revolutionary as it debases the value of a player's time regardless of their means, wealth and location. All players are equal. 
                That means players from under-privileged countries such as Vietnam, Philippines, & Thailand can make relatively high full time incomes from playing the games.</p>
            </div>
        </div>

        <div className='playearn_item'>
            <div className="playearn_item-img-icon">
                <img className='playearn_item-img'  src={coin} alt="coin-icon" />
            </div>
            <div className="playearn_item-content">         
                <h3 className='playearn_item-title'>Scholarships</h3>
                <p className='playearn_item-text'>Due to the play 2 earn models’ effectiveness, NFT values are high, meaning barriers of entry exist for those with no capital. 
                Scholarships such as Gamesta’s enable the distribution of these assets to players that can use them in game in exchange for a profit sharing model.</p>
            </div>
        </div>                     
    </div>
    </div>
    </div>
    </>
  )
}

