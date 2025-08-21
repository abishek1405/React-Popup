// Write your code here
import {Component} from 'react'
import {Link} from 'react-router-dom'
import {GiHamburgerMenu} from 'react-icons/gi'
import {IoMdClose} from 'react-icons/io'
import {AiFillHome} from 'react-icons/ai'
import {BsInfoCircleFill} from 'react-icons/bs'
import Popup from 'reactjs-popup'
import 'reactjs-popup/dist/index.css'

class Header extends Component {
  render() {
    const overlayStyles = {
      backgroundColor: '#ffff',
    }
    return (
      <div className="header">
        <Link className="links" to="/">
          <img
            className="header-img"
            src="https://assets.ccbp.in/frontend/react-js/hamburger-menu-website-logo.png"
            alt="website logo"
          />
        </Link>
        <Popup
          modal
          trigger={
            <button
              type="button"
              data-testid="hamburgerIconButton"
              className="trigger-button"
            >
              <GiHamburgerMenu className="header-item" />
            </button>
          }
          overlayStyle={overlayStyles}
        >
          {close => (
            <>
              <div className="pop">
                <div className="close-con">
                  <button
                    type="button"
                    className="trigger-button"
                    onClick={() => close()}
                    data-testid="closeButton"
                  >
                    <IoMdClose className="close" />
                  </button>
                </div>
                <ul className="link-con">
                  <Link className="links" to="/">
                    <li>
                      <AiFillHome className="close" /> Home
                    </li>
                  </Link>
                  <Link className="links" to="/about">
                    <li>
                      <BsInfoCircleFill className="close" /> About
                    </li>
                  </Link>
                </ul>
              </div>
            </>
          )}
        </Popup>
      </div>
    )
  }
}

export default Header
