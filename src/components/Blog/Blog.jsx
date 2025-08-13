import "../Blog/Blog.css";
import one from '../../assets/blog/one.svg';
import two from '../../assets/blog/two.svg';
import three from '../../assets/blog/three.svg';
import logo from '../../assets/blog/logo.svg'

export default function Blog() {
  return (
    <div className="blog_main">
      <div className="blog_container">
      <div className="blog_img">
        <img src={logo} alt="logo-img" />
      </div>
        <div className="blog_header">
            <p>Blog</p>
        </div>
        <div className="blog_items">
            <div className="blog_item">
                <img className="item_img" src={one} alt="" />
                <p className="item_head">Introducing Gamesta <br /> — A.I. Powered Guild</p>
                <p className="item_text">4 days ago</p>
                <p className="item_content">Gamesta Guild believes the value of any game is created by the network of players playing it. </p>
            </div>
            <div className="blog_item">
                <img className="item_img" src={two} alt="" />
                <p className="item_head">Gamesta, A.I. powered Game-Fi guild announce private round sale</p>
                <p className="item_text">4 days ago</p>
                <p className="item_content">Vous Media Group to launch A.I. Powered Game-Fi Guild; GAMESTA. Private round sale has commenced.</p>
            </div>
            <div className="blog_item">
                <img className="item_img" src={three} alt="" />
                <p className="item_head">Gamesta, A.I. powered Game-Fi guild partner with Legion Ventures</p>
                <p className="item_text">4 days ago</p>
                <p className="item_content">Gamesta ally with Venture Capitalist, ‘Meme-Masters’, Legion Ventures for marketing and community support.</p>
            </div>
        </div>
      </div>
    </div>
  )
}
