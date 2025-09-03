import {withRouter} from 'react-router-dom'
import {BiArrowBack} from 'react-icons/bi'
import './index.css'

const RockPaperScissor = props => {
  const {history} = props

  const onClickStart = () => {
    console.log('clicked')
    history.replace('/rock-paper-scissor/play')
  }

  const goHome = () => {
    history.replace('/')
  }

  return (
    <div className="rock-container">
      <button className="rock-back-button" onClick={goHome} type="button">
        <BiArrowBack size={26} />
        <span>Back</span>
      </button>

      <div className="rock-body-container">
        <h1 className="rock-paper">Rock Paper Scissor</h1>
        <div className="rock-image-container">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753424928/rockpaperscLogo_fq5egr.png"
            alt="rock paper scissor"
            className="rock-image"
          />
        </div>

        <div className="rock-rules-container">
          <h1 className="rock-rules-title">Rules</h1>
          <div>
            <ul className="rock-rules-list">
              <div className="rock-rule-item">
                <li>
                  The game result should be based on user and user opponent
                  choices
                </li>
                <li>
                  When the user choice is rock and his opponent choice is rock
                  then the result will be <span>IT IS DRAW</span>
                </li>
                <li>
                  When the user choice is paper and his opponent choice is rock
                  then the result will be <span>YOU WON</span>
                </li>
                <li>
                  When the user choice is a scissor and his opponent choice is
                  rock then the result will be <span>YOU LOSE</span>
                </li>
                <li>
                  When the user choice is paper and his opponent choice is paper
                  then the result will be <span>IT IS DRAW</span>
                </li>
                <li>
                  When the user choice is scissors and his opponent choice is
                  paper then the result will be <span>YOU WON</span>
                </li>
              </div>
              <div className="rock-rule-item">
                <li>
                  When the user choice is rock and his opponent choice is
                  scissors then the result will be <span>YOU WON</span>
                </li>
                <li>
                  When the user choice is paper and his opponent choice is
                  scissors then the result will be <span>YOU LOSE</span>
                </li>
                <li>
                  When the user choice is scissors and his opponent choice is
                  scissors then the result will be <span>IT IS DRAW</span>
                </li>
                <li>
                  When the result is <span>YOU WON</span>, then the count of the
                  score should be incremented by 1
                </li>
                <li>
                  When the result is <span>IT IS DRAW</span>, then the count of
                  the score should be the same
                </li>
                <li>
                  When the result is <span>YOU LOSE</span>, then the count of
                  the score should be decremented by 1.
                </li>
              </div>
            </ul>
          </div>
          <button
            type="button"
            className="rock-start-button"
            onClick={onClickStart}
          >
            Start Playing
          </button>
        </div>
      </div>
    </div>
  )
}

export default withRouter(RockPaperScissor)
