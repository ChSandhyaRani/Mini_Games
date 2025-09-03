import {withRouter} from 'react-router-dom'
import {BiArrowBack} from 'react-icons/bi'
import './index.css'

const CardFlip = props => {
  const {history} = props

  const onClickStart = () => {
    console.log('clicked')
    history.replace('/card-flip-memory-game/play')
  }

  const goHome = () => {
    history.replace('/')
  }

  return (
    <div className="Card-Flip-container">
      <button className="Card-Flip-back-button" onClick={goHome} type="button">
        <BiArrowBack size={26} />
        <span>Back</span>
      </button>

      <div className="Card-Flip-body-container">
        <div className="Card-Flip-image-container">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1752858616/animals_tbjdse.png"
            alt="card flip memory game"
            className="Card-Flip-image"
          />
        </div>

        <div className="Card-Flip-rules-container">
          <h1 className="Card-Flip-rules-title">Rules</h1>
          <div>
            <ul className="Card-Flip-rules-list">
              <div className="Card-Flip-rule-item">
                <li>
                  When the game is started, the users should be able to see the
                  list of Cards that are shuffled and turned face down.
                </li>
                <li>
                  When a user starts the game, the user should be able to see
                  the Timer running.
                </li>
                <li>The Timer starts from 2 Minutes.</li>
                <li>
                  If the two cards have the same image, they remain face up. If
                  not, they should be flipped face down again after a short 2
                  seconds.
                </li>
              </div>
              <div className="Card-Flip-rule-item">
                <li>
                  Users should be able to compare only two cards at a time.
                </li>
                <li>
                  When the user is not able to find all the cards before the
                  timer ends then the game should end and redirect to the Time
                  Up Page.
                </li>
                <li>
                  If the user finds all the matching cards before the timer
                  ends, then the user should be redirected to the results page.
                </li>
              </div>
            </ul>
          </div>
          <button
            type="button"
            className="Card-Flip-start-button"
            onClick={onClickStart}
          >
            Start Playing
          </button>
        </div>
      </div>
    </div>
  )
}

export default withRouter(CardFlip)
