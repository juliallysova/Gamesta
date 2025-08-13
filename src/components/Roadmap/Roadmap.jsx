import '../../components/Roadmap/Roadmap.css';
import roadmap from '../../assets/roadmap/roadmap.png';


export default function Roadmap() {
  return (
    <>
        <div className="roadmap_main">
            <div className="container_roadmap">
                <div className="roadmap_header">
                    <h3>Technical Roadmap</h3>
                </div>
                <div className="roadmap_image">
                    <img src={roadmap} alt="roadmap" />
                </div>
            </div>
        </div>
    </>
  )
}
