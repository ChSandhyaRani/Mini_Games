import {Link} from 'react-router-dom'
import './index.css'

const Home = () => (
  <div className="home-container">
    <h1 className="home-heading">Games</h1>
    <div className="games">
      <Link to="/emoji-game" className="game-link">
        <div className="game-card">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1752858599/emoji_game_wgsslf.png"
            alt="emoji game"
            className="game-image"
          />
        </div>
      </Link>

      <Link to="/memory-matrix" className="game-link">
        <div className="game-card">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1752858617/memory_matrix_jfmnnf.png"
            alt="memory matrix"
            className="game-image"
          />
          <h4 className="game-name">Memory Matrix</h4>
        </div>
      </Link>

      <Link to="/rock-paper-scissor" className="game-link">
        <div className="game-card">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1752858616/rock_paper_scissor_x1t00k.png"
            alt="rock paper scissor"
            className="game-image"
          />
          <h4 className="game-name">Rock Paper Scissor</h4>
        </div>
      </Link>

      <Link to="/card-flip-memory-game" className="game-link">
        <div className="game-card">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1752858616/animals_tbjdse.png"
            alt="card flip memory game"
            className="game-image"
          />
          <h4 className="game-name">CardFlip Game</h4>
        </div>
      </Link>
    </div>
  </div>
)

export default Home
