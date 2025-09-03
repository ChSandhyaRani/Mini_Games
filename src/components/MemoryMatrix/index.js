import {withRouter} from 'react-router-dom'
import {BiArrowBack} from 'react-icons/bi'
import './index.css'

const MemoryMatrix = props => {
  const {history} = props

  const onClickStart = () => {
    console.log('clicked')
    history.replace('/memory-matrix/play')
  }

  const goHome = () => {
    history.replace('/')
  }

  return (
    <div className="matrix-container">
      <button className="matrix-back-button" onClick={goHome} type="button">
        <BiArrowBack size={26} />
        <span>Back</span>
      </button>

      <div className="matrix-body-container">
        <h1 className="matrix-paper">Memory Matrix</h1>
        <div className="matrix-image-container">
          <img
            src="https://res.cloudinary.com/dulamwlvj/image/upload/v1753462654/memory_qxityr.png"
            alt="memory matrix"
            className="matrix-image"
          />
        </div>

        <div className="matrix-rules-container">
          <h1 className="matrix-rules-title">Rules</h1>
          <div>
            <ul className="matrix-rules-list">
              <diV className="matrix-rule-item">
                <li>
                  In each level of the Game, Users should be able to see the
                  Grid with (N X N) size starting from 3 and the grid will
                  highlight N cells in Blue, the N highlighted cells will be
                  picked randomly.
                </li>
                <li>
                  The highlighted cells will remain N seconds for the user to
                  memorize the cells. At this point, the user should not be able
                  to perform any action.
                </li>
                <li>
                  After N seconds, the grid will clear the N highlighted cells.
                </li>
              </diV>
              <diV className="matrix-rule-item">
                <li>
                  At N seconds, the user can click on any cell. Clicking on a
                  cell that was highlighted before it will turn blue. Clicking
                  on the other cells that were not highlighted before then will
                  turn to red.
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
                  If the user completed all the levels, then the user should be
                  taken to the results page.
                </li>
              </diV>
            </ul>
          </div>
          <button
            type="button"
            className="matrix-start-button"
            onClick={onClickStart}
          >
            Start Playing
          </button>
        </div>
      </div>
    </div>
  )
}

export default withRouter(MemoryMatrix)
