import {Component} from 'react'
import './index.css'
class Speedometer extends Component {
  state = {speed: 0}
  onAccelerate = () => {
    this.setState(prevState => ({
      speed: Math.min(prevState.speed + 10, 200),
    }))
  }
  OnDeAccelerate = () => {
    this.setState(prevState => ({
      speed: Math.max(prevState.speed - 10, 0),
    }))
  }
  render() {
    const {speed} = this.state
    return (
      <div className="container">
        <h1 className="heading">SPEEDOMETER</h1>
        <img
          src={'https://assets.ccbp.in/frontend/react-js/speedometer-img.png'}
          className="image"
          alt="speedometer"
        />
        <h2 className="heading">Speed is {speed}mph</h2>
        <p className="description">Min Limit is 0mph, Max Limit is 200mph</p>
        <div className="to-side">
          <button className="button" onClick={this.onAccelerate}>
            Accelerate
          </button>
          <button className="button1" onClick={this.OnDeAccelerate}>
            Apply Brake
          </button>
        </div>
      </div>
    )
  }
}
export default Speedometer
