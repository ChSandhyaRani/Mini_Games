import {withRouter} from 'react-router-dom'
import {BiArrowBack} from 'react-icons/bi'
import './index.css'

const EmojiGame = props => {
  const {history} = props

  const onClickStart = () => {
    history.replace('/emoji-game/play')
  }

  const goHome = () => {
    history.replace('/')
  }

  return (
    <div className="container">
      <button className="back-button" onClick={goHome} type="button">
        <BiArrowBack size={26} />
        <span>Back</span>
      </button>

      <div className="body-container">
        <div className="image-container">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1752858599/emoji_game_wgsslf.png"
            alt="Emoji Game"
            className="emoji game"
          />
          <h1>Emoji Game</h1>
        </div>

        <div className="rules-container">
          <h1 className="rules-title">Rules</h1>
          <ul className="rules-list">
            <li className="rule-item">
              User should be able to see the list of Emojis
            </li>
            <li className="rule-item">
              When the user clicks any one of the Emoji for the first time, then
              the score should increase by 1, and the emoji list should shuffle.
            </li>
            <li className="rule-item">
              This process should be repeat every time the user clicks an emoji
            </li>
            <li className="rule-item">
              If the user clicks all emojis once without repeating, they win the
              game
            </li>
            <li className="rule-item">
              If the user clicks the same emoji again, they lose
            </li>
            <li className="rule-item">
              Once the game is over, the user will be redirected to the results
              page
            </li>
          </ul>
          <button type="button" className="start-button" onClick={onClickStart}>
            Start Playing
          </button>
        </div>
      </div>
    </div>
  )
}

export default withRouter(EmojiGame)
