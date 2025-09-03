import {Component} from 'react'
import {BiArrowBack} from 'react-icons/bi'
import {CgClose} from 'react-icons/cg'
import {Line} from 'rc-progress'
import Modal from 'react-modal'
import './index.css'

const MAX_LEVEL = 15

const emojisArray = [
  {
    id: 1,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/neutral_face_y2deud.png',
    alt: 'neutral face',
  },
  {
    id: 2,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514433/grimacing_driie9.png',
    alt: 'grimacing face',
  },
  {
    id: 3,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514433/slightly_smiling_face_aemfq5.png',
    alt: 'slightly smiling face',
  },
  {
    id: 4,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/grinning_face_with_big_eyes_jh7iy1.png',
    alt: 'grinning face with big eyes',
  },
  {
    id: 5,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/grinning_face_with_smiling_aa4vga.png',
    alt: 'grinning face with smiling eyes',
  },
  {
    id: 6,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/beaming_face_dnwftu.png',
    alt: 'beaming face with smiling eyes',
  },
  {
    id: 7,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/grinning_face_wiefq4.png',
    alt: 'grinning face',
  },
  {
    id: 8,
    emojiUrl:
      'https://res.cloudinary.com/dulamwlvj/image/upload/v1753514432/smiling_face_with_sunglasses_diya9s.png',
    alt: 'smiling face with sunglasses',
  },
]

class MemoryMatrixGame extends Component {
  state = {
    gridSize: 3,
    highlightedBoxes: [],
    selectedBoxes: [],
    isClickable: false,
    currentLevel: 1,
    gameStatus: 'playing',
    wrongBox: null,
    isModalOpen: false,
    correctSelections: 0,
  }

  componentDidMount() {
    this.startLevel()
  }

  componentWillUnmount() {
    clearTimeout(this.timeoutId)
  }

  startLevel = () => {
    const {currentLevel, selectedBoxes} = this.state
    const gridSize = Math.min(3 + currentLevel - 1, 6)
    const totalBoxes = gridSize * gridSize
    const highlightedCount = currentLevel
    const highlightedBoxes = this.getRandomHighlightedBoxes(
      totalBoxes,
      highlightedCount,
    )

    this.setState(
      {
        gridSize,
        highlightedBoxes,
        selectedBoxes: [],
        isClickable: false,
        wrongBox: null,
        gameStatus: 'playing',
        correctSelections: 0,
      },
      () => {
        this.timeoutId = setTimeout(() => {
          this.setState({isClickable: true})

          // If user takes no action after highlight hides, show result (timeout fail)
          this.timeoutId = setTimeout(() => {
            if (selectedBoxes.length === 0) {
              this.setState({gameStatus: 'lost'})
            }
          }, currentLevel * 5000)
        }, currentLevel * 2000)
      },
    )
  }

  getRandomHighlightedBoxes = (total, count) => {
    const set = new Set()
    while (set.size < count) {
      set.add(Math.floor(Math.random() * total))
    }
    return Array.from(set)
  }

  onBoxClick = id => {
    const {
      isClickable,
      highlightedBoxes,
      selectedBoxes,
      currentLevel,
      correctSelections,
    } = this.state
    if (!isClickable || selectedBoxes.includes(id)) return

    if (highlightedBoxes.includes(id)) {
      const newSelectedBoxes = [...selectedBoxes, id]
      const newCorrect = correctSelections + 1
      this.setState(
        {selectedBoxes: newSelectedBoxes, correctSelections: newCorrect},
        () => {
          if (newCorrect === highlightedBoxes.length) {
            if (currentLevel < MAX_LEVEL) {
              this.setState(
                prev => ({
                  currentLevel: prev.currentLevel + 1,
                  isClickable: false,
                }),
                this.startLevel,
              )
            } else {
              this.setState({gameStatus: 'won', isClickable: false})
            }
          }
        },
      )
    } else {
      this.setState({isClickable: false, wrongBox: id})
      setTimeout(() => {
        this.setState({gameStatus: 'lost'})
      }, 500)
    }
  }

  onPlayAgain = () => {
    this.setState(
      {
        currentLevel: 1,
        gameStatus: 'playing',
        isClickable: false,
        selectedBoxes: [],
        highlightedBoxes: [],
        wrongBox: null,
        correctSelections: 0,
      },
      this.startLevel,
    )
  }

  goHome = () => {
    const {history} = this.props
    history.replace('/memory-matrix')
  }

  openModal = () => this.setState({isModalOpen: true})

  closeModal = () => this.setState({isModalOpen: false})

  renderBoxes = () => {
    const {
      gridSize,
      highlightedBoxes,
      selectedBoxes,
      isClickable,
      wrongBox,
    } = this.state
    const totalBoxes = gridSize * gridSize

    return Array.from({length: totalBoxes}).map((_, i) => {
      const isHighlighted = highlightedBoxes.includes(i)
      const isSelected = selectedBoxes.includes(i)
      const isWrong = wrongBox === i

      let testId = null
      if (!isClickable && isHighlighted) {
        testId = 'highlighted'
      } else if (isClickable && !highlightedBoxes.includes(i)) {
        testId = 'notHighlighted'
      }

      let boxClass = 'box'
      if (!isClickable && isHighlighted) boxClass += ' highlighted'
      if (isClickable && isSelected) boxClass += ' selected'
      if (isWrong) boxClass += ' wrong'

      return (
        <button
          type="button"
          className={boxClass}
          onClick={() => this.onBoxClick(i)}
          aria-label={`Box ${i + 1}`}
          data-testid={testId}
          disabled={!isClickable}
        />
      )
    })
  }

  renderGamePlayingView = () => {
    const {currentLevel, gridSize, isModalOpen} = this.state

    return (
      <div className="matrix-game-playing-container">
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
            className="matrix-play-modal-content"
            overlayClassName="matrix-play-modal-overlay"
          >
            <button
              type="button"
              className="matrix-close-btn"
              onClick={this.closeModal}
              aria-label="Close Modal"
            >
              <CgClose size={24} />
            </button>

            <div>
              <ul className="matrix-play-rules-list">
                <div className="matrix-play-rule-item">
                  <li>
                    In each level of the Game, Users should be able to see the
                    Grid with (N X N) size starting from 3 and the grid will
                    highlight N cells in Blue, the N highlighted cells will be
                    picked randomly.
                  </li>
                  <li>
                    The highlighted cells will remain N seconds for the user to
                    memorize the cells. At this point, the user should not be
                    able to perform any action.
                  </li>
                  <li>
                    After N seconds, the grid will clear the N highlighted
                    cells.
                  </li>
                </div>
                <div className="matrix-rule-item">
                  <li>
                    At N seconds, the user can click on any cell. Clicking on a
                    cell that was highlighted before it will turn blue. Clicking
                    on the other cells that were not highlighted before then
                    will turn to red.
                  </li>
                  <li>
                    The user should be promoted to the next level if they guess
                    all N cells correctly in one attempt.
                  </li>
                  <li>
                    The user should be taken to the results page if the user
                    clicks on the wrong cell.
                  </li>
                  <li>
                    If the user completed all the levels, then the user should
                    be taken to the results page.
                  </li>
                </div>
              </ul>
            </div>
          </Modal>
        </div>

        <h1 className="matrix-title" data-testid="game-title">
          Memory Matrix
        </h1>
        <p data-testid="level-indicator" className="levels">
          Level - {currentLevel}
        </p>
        <div
          className="grid-container"
          style={{gridTemplateColumns: `repeat(${gridSize}, 1fr)`}}
        >
          {this.renderBoxes()}
        </div>
      </div>
    )
  }

  renderGameResultView = () => {
    const {currentLevel, correctSelections} = this.state

    // Progress rules
    let progress = 0
    if (currentLevel === MAX_LEVEL && correctSelections === MAX_LEVEL) {
      progress = 100
    } else if (currentLevel === 10 && correctSelections === 1) {
      progress = 60
    } else if (currentLevel > 1) {
      progress = ((currentLevel - 1) / MAX_LEVEL) * 100
    }

    return (
      <div className="matrix-game-result-container">
        <div className="matrix-emoji-row">
          <img
            src={emojisArray[0].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="neutral face"
          />
          <img
            src={emojisArray[1].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="grimacing face"
          />
          <img
            src={emojisArray[2].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="slightly smiling face"
          />
          <img
            src={emojisArray[3].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="grinning face with big eyes"
          />
          <img
            src={emojisArray[4].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="grinning face with smiling eyes"
          />
          <img
            src={emojisArray[5].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="beaming face with smiling eyes"
          />
          <img
            src={emojisArray[6].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="grinning face"
          />
          <img
            src={emojisArray[7].emojiUrl}
            data-testid="notHighlighted"
            className="matrix-result-emoji"
            alt="smiling face with sunglasses"
          />
        </div>

        <div className="progress-bar-container" data-testid="progress-bar">
          <Line
            percent={progress}
            strokeWidth={4}
            strokeColor="#4caf50"
            trailWidth={4}
            trailColor="#ddd"
          />
        </div>

        <div className="matrix-levels">
          <p data-testid="notHighlighted">Level 1</p>
          <p data-testid="notHighlighted">Level 5</p>
          <p data-testid="notHighlighted">Level 10</p>
          <p data-testid="notHighlighted">Level 15</p>
        </div>

        <h1 className="congratulations">Congratulations</h1>
        <h1 data-testid="result-heading">
          You have reached level {Math.min(currentLevel, MAX_LEVEL)}
        </h1>

        <button
          type="button"
          className="play-again-btn"
          onClick={this.onPlayAgain}
          data-testid="play-again-button"
          aria-label="Play Again"
        >
          Play Again
        </button>
      </div>
    )
  }

  render() {
    const {gameStatus} = this.state
    return gameStatus === 'playing'
      ? this.renderGamePlayingView()
      : this.renderGameResultView()
  }
}

export default MemoryMatrixGame
