import {Component} from 'react'
import {BiArrowBack} from 'react-icons/bi'
import Modal from 'react-modal'
import {CgClose} from 'react-icons/cg'
import './index.css'

const INITIAL_TIME = 120 // 2 minutes

class CardFlipGame extends Component {
  state = {
    score: 0,
    isPlaying: true,
    selectedCard: null,
    matchedIds: [],
    flippedIds: [],
    timer: INITIAL_TIME,
    gameOver: false,
    isWon: false,
    shuffledCards: [],
    flipCount: 0,
    bestFlipCount: null,
    isModalOpen: false,
  }

  componentDidMount() {
    this.startGame()
  }

  componentWillUnmount() {
    clearInterval(this.timerInterval)
  }

  goHome = () => {
    const {history} = this.props
    history.push('/card-flip-memory-game')
  }

  openModal = () => {
    this.setState({isModalOpen: true})
  }

  closeModal = () => {
    this.setState({isModalOpen: false})
  }

  startGame = () => {
    const {cardsData} = this.props
    const shuffledCards = this.shuffleCards([...cardsData, ...cardsData])
    const storedBest = localStorage.getItem('bestFlipCount')

    this.setState(
      {
        shuffledCards,
        isPlaying: true,
        score: 0,
        matchedIds: [],
        flippedIds: [],
        selectedCard: null,
        gameOver: false,
        isWon: false,
        timer: INITIAL_TIME,
        flipCount: 0,
        bestFlipCount: storedBest ? parseInt(storedBest, 10) : null,
      },
      this.startTimer,
    )
  }

  startTimer = () => {
    clearInterval(this.timerInterval)
    this.timerInterval = setInterval(() => {
      this.setState(prevState => {
        const newTime = prevState.timer - 1
        if (newTime <= 0) {
          clearInterval(this.timerInterval)
          return {timer: 0, gameOver: true, isWon: false}
        }
        return {timer: newTime}
      })
    }, 1000)
  }

  shuffleCards = cards =>
    cards
      .map((card, index) => ({...card, id: index}))
      .sort(() => Math.random() - 0.5)

  handleCardClick = card => {
    const {selectedCard, matchedIds, flippedIds, gameOver} = this.state

    // Block invalid interactions
    if (
      gameOver ||
      flippedIds.includes(card.id) ||
      matchedIds.includes(card.name) ||
      flippedIds.length === 2
    ) {
      return
    }

    const updatedFlipped = [...flippedIds, card.id]
    this.setState({flippedIds: updatedFlipped})

    // First card selection
    if (selectedCard === null) {
      this.setState({selectedCard: card})
      return
    }

    // Handle second card selection
    const isMatch = selectedCard.name === card.name

    this.setState(prevState => ({
      flipCount: prevState.flipCount + 1, // One full comparison
    }))

    if (isMatch) {
      // Successful match
      this.setState(prevState => {
        const updatedMatched = [...prevState.matchedIds, card.name]
        const allMatched =
          updatedMatched.length === prevState.shuffledCards.length / 2

        if (allMatched) {
          clearInterval(this.timerInterval)
          const newBest =
            prevState.bestFlipCount === null ||
            prevState.flipCount < prevState.bestFlipCount
              ? prevState.flipCount
              : prevState.bestFlipCount

          if (newBest !== prevState.bestFlipCount) {
            localStorage.setItem('bestFlipCount', newBest)
          }

          return {
            matchedIds: updatedMatched,
            selectedCard: null,
            flippedIds: [],
            gameOver: true,
            isWon: true,
            bestFlipCount: newBest,
            score: prevState.score + 1,
          }
        }

        return {
          matchedIds: updatedMatched,
          selectedCard: null,
          flippedIds: [],
          score: prevState.score + 1,
        }
      })
    } else {
      // Not a match — reset after delay
      setTimeout(() => {
        this.setState({
          selectedCard: null,
          flippedIds: [],
        })
      }, 2000)
    }
  }

  renderGameView = () => {
    const {
      score,
      timer,
      shuffledCards,
      matchedIds,
      flippedIds,
      flipCount,
      bestFlipCount,
      isModalOpen,
    } = this.state
    const minutes = Math.floor(timer / 60)
    const seconds = timer % 60

    return (
      <div className="card-flip-memory-game-container">
        <div className="card-flip-header">
          <div
            onClick={this.goHome}
            className="card-flip-memory-back-button"
            role="button"
            tabIndex={0}
          >
            <BiArrowBack size={26} className="card-flip-memory-arrow" />
            <span>Back</span>
          </div>

          <button
            type="button"
            className="card-flip-memory-rules-button"
            onClick={this.openModal}
          >
            Rules
          </button>

          <Modal
            isOpen={isModalOpen}
            onRequestClose={this.closeModal}
            contentLabel="Game Rules"
            className="card-flip-memory-modal-content"
            overlayClassName="card-flip-memory-modal-overlay"
          >
            <div className="card-flip-memory-popup-content">
              <button
                className="card-flip-memory-close-btn"
                type="button"
                onClick={this.closeModal}
                data-testid="close"
                aria-label="Close Rules Modal"
              >
                <CgClose size={24} />
              </button>
              <h2>Rules</h2>
              <div className="card-flip-memory-rules-list">
                <ul className="card-flip-memory-rule-item">
                  <li>
                    When the game is started, the users should be able to see
                    the list of Cards that are shuffled and turned face down.
                  </li>
                  <li>
                    When a user starts the game, the user should be able to see
                    the Timer running.
                  </li>
                  <li>The Timer starts from 2 Minutes.</li>
                  <li>
                    If the two cards have the same image, they remain face up.
                    If not, they should be flipped face down again after a short
                    2 seconds.
                  </li>
                </ul>
                <ul className="card-flip-memory-rule-item">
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
                    ends, then the user should be redirected to the results
                    page.
                  </li>
                </ul>
              </div>
            </div>
          </Modal>
        </div>

        <h1 className="card-flip-memory-title">Card-Flip Memory Game</h1>
        <p className="time">
          {minutes}:{seconds < 10 ? `0${seconds}` : seconds}
        </p>
        <div className="card-flip-memory-score-time">
          <p>Card flip count - {flipCount}</p>
          <p>Lowest flip count - {bestFlipCount ?? '--'}</p>
          <p>Score - {score}</p>
        </div>

        <ul className="card-flip-memory-card-grid">
          {shuffledCards.map(card => {
            const isVisible =
              matchedIds.includes(card.name) || flippedIds.includes(card.id)

            return (
              <li key={card.id}>
                <button
                  type="button"
                  className="card-flip-memory-card-button"
                  onClick={() => this.handleCardClick(card)}
                  data-testid={card.name}
                >
                  {isVisible ? (
                    <img src={card.image} alt={card.name} />
                  ) : (
                    <div className="card-flip-memory-card-back" />
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      </div>
    )
  }

  renderResultView = () => {
    const {isWon, flipCount} = this.state
    const emojiUrl = isWon
      ? 'https://res.cloudinary.com/dulamwlvj/image/upload/v1753452242/Smiling_face_phhuau.png'
      : 'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/neutral_face_y2deud.png'

    const emojiAlt = isWon ? 'grinning face with big eyes' : 'neutral face'
    const resultText = isWon ? 'You Won!' : 'Time Up!'
    const flipMessage = isWon
      ? 'You matched all of the cards in record time'
      : 'You did not match all of the cards in record time'

    const message = isWon ? 'Congratulations!' : 'Better luck next time!'

    return (
      <div className="card-flip-memory-result-view">
        <h2>{resultText}</h2>
        <img
          src={emojiUrl}
          alt={emojiAlt}
          className="card-flip-memory-result-emoji"
        />
        <h1 className="card-flip-memory-result-message">{message}</h1>
        <p>No.of Flips - {flipCount}</p>
        <h3 className="card-flip-memory-result-flipmessage">{flipMessage}</h3>

        <button
          type="button"
          className="card-flip-memory-start-button"
          onClick={this.startGame}
        >
          Play Again
        </button>
      </div>
    )
  }

  render() {
    const {gameOver, isPlaying} = this.state
    if (gameOver) return this.renderResultView()
    if (isPlaying) return this.renderGameView()
    return null
  }
}

export default CardFlipGame
