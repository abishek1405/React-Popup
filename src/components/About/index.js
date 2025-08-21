// Write your code here
import {Component} from 'react'
import Header from '../Header'

class About extends Component {
  render() {
    return (
      <div className="">
        <Header />
        <div className="main">
          <img
            src="https://assets.ccbp.in/frontend/react-js/about-sm-img.png"
            alt="about"
            className="img-sm"
          />
          <img
            src="https://assets.ccbp.in/frontend/react-js/about-lg-img.png"
            alt="about"
            className="img-lg"
          />
        </div>
      </div>
    )
  }
}

export default About
