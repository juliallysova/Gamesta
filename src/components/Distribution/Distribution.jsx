import '../../components/Distribution/Distribution.css';
import imageone from '../../assets/distribution/80.svg';
import imagetwo from '../../assets/distribution/20.svg';
import percents from '../../assets/distribution/percent.svg';
import line from '../../assets/distribution/line.svg';

export default function Distribution() {
  return (
    <>
        <div className="distribution_main">
            <div className="container">
            <img className='distribution_line' src={line} alt="" />
                <div className="distribution_header">
                    <h3>Distribution of game rewards ($GSG):</h3>
                </div>
                <div className="distribution_image-one">
                    <img src={imageone} alt="80%" />
                    <p className='distribution_image-one-text'>of the $GSG is distributed to the <br /> player and investor in accordance  <br />with the agreed upon split.</p>
                </div>
                <div className="distribution_image-two">
                    <p className='distribution_image-two-header'>The remaining</p>
                    <img src={imagetwo} alt="20%" />
                    <p className='distribution_image-two-text'>will be divided between the 3 <br /> functions of the GAMESTA treasury:</p>
                </div>
                <div className="distribution_image-three">
                    <img src={percents} alt="percents-image" />
                </div>
            </div>  
        </div>
        
    </>
  )
}
