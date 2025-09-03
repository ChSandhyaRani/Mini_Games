import {Component} from 'react'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'
import Modal from 'react-modal'
import './index.css'

class RockPaperScissorPlay extends Component {
  state = {
    score: 0,
    isPlaying: true,
    myChoice: {},
    opponentChoices: {},
    resultText: '',
    isModalOpen: false,
  }

  goHome = () => {
    const {history} = this.props
    history.replace('/rock-paper-scissor')
  }

  openModal = () => {
    this.setState({isModalOpen: true})
  }

  closeModal = () => {
    this.setState({isModalOpen: false})
  }

  getResult = (myId, opponentId) => {
    if (myId === opponentId) return 'IT IS DRAW'
    if (
      (myId === 'rock' && opponentId === 'scissor') ||
      (myId === 'scissor' && opponentId === 'paper') ||
      (myId === 'paper' && opponentId === 'rock')
    ) {
      return 'YOU WON'
    }
    return 'YOU LOSE'
  }

  onSelectChoice = choice => {
    const {choicesList} = this.props
    const opponent = choicesList[Math.floor(Math.random() * choicesList.length)]
    const result = this.getResult(choice.id, opponent.id)
    this.setState(prev => {
      let newScore = prev.score
      if (result === 'YOU WON') newScore += 1
      else if (result === 'YOU LOSE') newScore -= 1
      return {
        myChoice: choice,
        opponentChoices: opponent,
        resultText: result,
        isPlaying: false,
        score: newScore,
      }
    })
  }

  onPlayAgain = () => {
    this.setState({isPlaying: true})
  }

  renderPlayingView = () => {
    const {choicesList} = this.props
    return (
      <div className="choices-container">
        <h1>Lets pick</h1>
        <div className="beats-image-wrapper">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753428229/Frame_219_u4kyhx.png"
            alt="beats"
            className="beats-image"
          />
          {choicesList.map(choice => (
            <button
              type="button"
              key={choice.id}
              data-testid={`${choice.id}Button`}
              onClick={() => this.onSelectChoice(choice)}
              className={`choice-button ${choice.id}-button`}
            >
              <img src={choice.imageUrl} alt={choice.id} />
            </button>
          ))}
        </div>
      </div>
    )
  }

  renderResultView = () => {
    const {myChoice, opponentChoices, resultText} = this.state

    const renderFaceEmoji = () => {
      if (resultText === 'YOU WON') {
        return (
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/Smiling_face_phhuau.png"
            alt="Smiling face with star eyes"
            className="result-face-emoji"
          />
        )
      }
      if (resultText === 'IT IS DRAW') {
        return (
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/Face_without_mouth_rilbqy.png"
            alt="Face without mouth"
            className="result-face-emoji"
          />
        )
      }
      return (
        <img
          src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/Frowning_face_woi8ik.png"
          alt="Frowning face"
          className="result-face-emoji"
        />
      )
    }

    const isUserWinner = resultText === 'YOU WON'
    const isOpponentWinner = resultText === 'YOU LOSE'

    return (
      <div className="rock-result-container">
        <div className={isUserWinner ? 'highlight-winner' : ''}>
          <h3>YOU</h3>
          <img src={myChoice.imageUrl} alt={myChoice.id} />
        </div>

        <div className="rock-result-emoji-center">
          {renderFaceEmoji()}
          <p className="rock-result-text">{resultText}</p>
          <button type="button" onClick={this.onPlayAgain}>
            PLAY AGAIN
          </button>
        </div>

        <div className={isOpponentWinner ? 'highlight-winner' : ''}>
          <h3>OPPONENT</h3>
          <img src={opponentChoices.imageUrl} alt={opponentChoices.id} />
        </div>
      </div>
    )
  }

  renderResultEmojis = () => {
    const {resultText} = this.state
    if (resultText === 'YOU WON') {
      return (
        <div className="emoji-wrapper">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/won_emoji_ywh2xj.png"
            alt="won emoji"
          />
        </div>
      )
    }
    if (resultText === 'IT IS DRAW') {
      return (
        <div className="emoji-wrapper">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/draw_emoji_voippq.png"
            alt="draw emoji"
          />
        </div>
      )
    }
    return (
      <div className="emoji-wrapper">
        <img
          src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/lose_emoji_mkrn2s.png"
          alt="lose emoji"
        />
      </div>
    )
  }

  render() {
    const {score, isPlaying, isModalOpen} = this.state
    return (
      <div className="rock-game-container">
        {isPlaying && (
          <div className="rock-controls">
            <div
              onClick={this.goHome}
              className="rock-back-button"
              role="button"
              tabIndex={0}
            >
              <BiArrowBack size={26} className="rock-arrow" />
              <span>Back</span>
            </div>

            <button
              type="button"
              className="rock-rules-button"
              onClick={this.openModal}
            >
              Rules
            </button>

            <Modal
              isOpen={isModalOpen}
              onRequestClose={this.closeModal}
              contentLabel="Rules"
              className="rock-modal-content"
              overlayClassName="rock-modal-overlay"
            >
              <button
                className="rock-close-btn"
                type="button"
                onClick={this.closeModal}
                data-testid="close"
                aria-label="Close Rules Modal"
              >
                <CgClose size={24} />
              </button>
              <h2>Rules</h2>
              <div>
                <ul
                  className="rock-paper-rules-list"
                  aria-label="First set of rules"
                >
                  <div className="rock-paper-rule-item">
                    <li>
                      The game result should be based on user and user opponent
                      choices
                    </li>
                    <li>
                      When the user choice is rock and his opponent choice is
                      rock then the result will be <span>IT IS DRAW</span>
                    </li>
                    <li>
                      When the user choice is paper and his opponent choice is
                      rock then the result will be <span>YOU WON</span>
                    </li>
                    <li>
                      When the user choice is a scissor and his opponent choice
                      is rock then the result will be <span>YOU LOSE</span>
                    </li>
                    <li>
                      When the user choice is paper and his opponent choice is
                      paper then the result will be <span>IT IS DRAW</span>
                    </li>
                    <li>
                      When the user choice is scissors and his opponent choice
                      is paper then the result will be <span>YOU WON</span>
                    </li>
                  </div>
                  <div className="rock-paper-rule-item">
                    <li>
                      When the user choice is rock and his opponent choice is
                      scissors then the result will be <span>YOU WON</span>
                    </li>
                    <li>
                      When the user choice is paper and his opponent choice is
                      scissors then the result will be <span>YOU LOSE</span>
                    </li>
                    <li>
                      When the user choice is scissors and his opponent choice
                      is scissors then the result will be{' '}
                      <span>IT IS DRAW</span>
                    </li>
                    <li>
                      When the result is <span>YOU WON</span>, then the count of
                      the score should be incremented by 1
                    </li>
                    <li>
                      When the result is <span>IT IS DRAW</span>, then the count
                      of the score should be the same
                    </li>
                    <li>
                      When the result is <span>YOU LOSE</span>, then the count
                      of the score should be decremented by 1.
                    </li>
                  </div>
                </ul>
              </div>
            </Modal>
          </div>
        )}

        {!isPlaying && (
          <div className="rock-score-board">
            <h1>ROCK PAPER SCISSOR</h1>
            <div className="rock-score-container">
              <h1>
                ROCK <br /> PAPER <br /> SCISSOR
              </h1>
              {this.renderResultEmojis()}
              <div className="rock-total-score">
                <p>Score</p>
                <p>{score}</p>
              </div>
            </div>
          </div>
        )}

        <div className="rock-game-content">
          {isPlaying ? this.renderPlayingView() : this.renderResultView()}
        </div>
      </div>
    )
  }
}

export default RockPaperScissorPlay
