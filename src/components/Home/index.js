// Write your code here
import {Component} from 'react'
import Header from '../Header'

class Home extends Component {
  render() {
    return (
      <div>
        <Header />
        <div className="main">
          <img
            src="https://assets.ccbp.in/frontend/react-js/home-sm-img.png"
            alt="home"
            className="img-sm"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/home-lg-img.png"
            alt="home"
            className="img-lg"
          />
        </div>
      </div>
    )
  }
}

export default Home
