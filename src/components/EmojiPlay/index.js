import {Component} from 'react'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'
import Modal from 'react-modal'

import './index.css'

class EmojiPlay extends Component {
  state = {
    clickedEmojiList: [],
    isGameProgress: true,
    topScore: 0,
    isModalOpen: false,
  }

  resetGame = () => {
    this.setState({clickedEmojiList: [], isGameProgress: true})
  }

  goHome = () => {
    const {history} = this.props
    history.push('/')
  }

  openModal = () => {
    this.setState({isModalOpen: true})
  }

  closeModal = () => {
    this.setState({isModalOpen: false})
  }

  renderScoreCard = () => {
    const {emojisList} = this.props
    const {clickedEmojiList} = this.state
    const isWon = clickedEmojiList.length === emojisList.length
    const score = clickedEmojiList.length

    return (
      <div className="emoji-score-card">
        <div className="emoji-result-container">
          <div className="emoji-result-text">
            {isWon ? <h1>You Won</h1> : <h1>You Lose</h1>}
          </div>
          <p>Best Score</p>
          <h1>
            <p>{score}/12</p>
          </h1>
          <button type="button" onClick={this.resetGame}>
            Play Again
          </button>
        </div>
        <div className="emoji-result-image">
          {isWon ? (
            <img
              src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753377160/won_mahttc.png"
              alt="won"
            />
          ) : (
            <img
              src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753377160/lose_fqqaac.png"
              alt="lose"
            />
          )}
        </div>
      </div>
    )
  }

  finishGameAndSetScore = currentScore => {
    const {topScore} = this.state
    const newTopScore = currentScore > topScore ? currentScore : topScore
    this.setState({topScore: newTopScore, isGameProgress: false})
  }

  clickEmoji = id => {
    const {emojisList} = this.props
    const {clickedEmojiList} = this.state
    const isEmojiPresent = clickedEmojiList.includes(id)

    if (isEmojiPresent) {
      this.finishGameAndSetScore(clickedEmojiList.length)
    } else {
      if (clickedEmojiList.length + 1 === emojisList.length) {
        this.finishGameAndSetScore(emojisList.length)
      }
      this.setState(prev => ({
        clickedEmojiList: [...prev.clickedEmojiList, id],
      }))
    }
  }

  getShuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  renderEmojisList = () => {
    const shuffledEmojisList = this.getShuffledEmojisList()

    return (
      <ul className="emoji-list">
        {shuffledEmojisList.map(emojiObject => (
          <button type="button" className="emoji-btn">
            <li
              key={emojiObject.id}
              onClick={() => this.clickEmoji(emojiObject.id)}
              className="emoji-card"
            >
              <img
                src={emojiObject.emojiUrl}
                alt={emojiObject.emojiName}
                className="emoji-image"
              />
            </li>
          </button>
        ))}
      </ul>
    )
  }

  render() {
    const {isGameProgress, topScore, isModalOpen} = this.state

    return (
      <div className="emoji-game-container">
        <nav className="navbar">
          <div className="nav-left">
            <img
              src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753375856/wink_1_aek3iq.png"
              alt="emoji logo"
              className="logo"
            />
            <h1>Emoji Game</h1>
          </div>
          <div className="nav-right">
            <p>Score: {topScore}</p>
          </div>
        </nav>

        {isGameProgress && (
          <div className="emoji-controls">
            <div
              onClick={this.goHome}
              className="emoji-back-button"
              role="button"
              tabIndex={0}
            >
              <BiArrowBack size={26} className="emoji-arrow" />
              <span>Back</span>
            </div>
            <button
              type="button"
              className="emoji-rules-button"
              onClick={this.openModal}
            >
              Rules
            </button>

            <Modal
              isOpen={isModalOpen}
              onRequestClose={this.closeModal}
              contentLabel="Game Rules"
              className="emoji-modal-content"
              overlayClassName="emoji-modal-overlay"
            >
              <button
                className="emoji-close-btn"
                type="button"
                onClick={this.closeModal}
                data-testid="close"
                aria-label="Close Rules Modal"
              >
                <CgClose size={24} />
              </button>
              <h2>Rules</h2>
              <ul>
                <li>User should be able to see the list of Emojis</li>
                <li>
                  When the user clicks any one of the Emoji for the first time,
                  then the score should increase by 1, and the emoji list should
                  shuffle.
                </li>
                <li>
                  This process should repeat every time the user clicks an emoji
                </li>
                <li>
                  If the user clicks <strong>all emojis once</strong> without
                  repeating, they win the game
                </li>
                <li>
                  If the user clicks the <strong>same emoji again</strong>, they
                  lose
                </li>
                <li>
                  Once the game is over, the user will be redirected to the
                  results page
                </li>
              </ul>
            </Modal>
          </div>
        )}

        <div className="emoji-main-content">
          {isGameProgress ? this.renderEmojisList() : this.renderScoreCard()}
        </div>
      </div>
    )
  }
}

export default EmojiPlay
