import {Component} from 'react'

const appLogo =
  'https://assets.ccbp.in/frontend/react-js/password-manager-logo-img.png'
const websiteImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-website-img.png'
const usernameImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-username-img.png'
const passwordImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-password-img.png'
const passwordManagerImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-sm-img.png'
const starsImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-stars-img.png'
const deleteImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-delete-img.png'
const noPasswordsImg =
  'https://assets.ccbp.in/frontend/react-js/no-passwords-img.png'
const searchImg =
  'https://assets.ccbp.in/frontend/react-js/password-manager-search-img.png'

class PasswordManager extends Component {
  state = {
    website: '',
    username: '',
    password: '',
    passwordsList: [],
    showPasswords: false,
    searchInput: '',
  }

  handleInputChange = event => {
    this.setState({[event.target.name]: event.target.value})
  }

  handleAddPassword = event => {
    event.preventDefault()
    const {website, username, password, passwordsList} = this.state
    if (website && username && password) {
      const newPassword = {
        id: Date.now(),
        website,
        username,
        password,
      }
      this.setState({
        passwordsList: [...passwordsList, newPassword],
        website: '',
        username: '',
        password: '',
      })
    }
  }

  handleToggleShowPasswords = () => {
    this.setState(prevState => ({
      showPasswords: !prevState.showPasswords,
    }))
  }

  handleSearchInput = event => {
    this.setState({searchInput: event.target.value})
  }

  handleDeletePassword = id => {
    this.setState(prevState => ({
      passwordsList: prevState.passwordsList.filter(
        password => password.id !== id,
      ),
    }))
  }

  render() {
    const {
      website,
      username,
      password,
      passwordsList,
      showPasswords,
      searchInput,
    } = this.state

    const filteredPasswords = passwordsList.filter(item =>
      item.website.toLowerCase().includes(searchInput.toLowerCase()),
    )

    const noPasswordsToShow = filteredPasswords.length === 0

    return (
      <div
        className="app-container"
        style={{maxWidth: '600px', margin: 'auto'}}
      >
        {/* App Logo */}
        <img
          src={appLogo}
          alt="app logo"
          style={{width: '150px', margin: '20px 0'}}
        />

        {/* Add New Password Heading */}
        <h1>Add New Password</h1>

        <form onSubmit={this.handleAddPassword} style={{marginBottom: '20px'}}>
          {/* Website Input */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            <img
              src={websiteImg}
              alt="website"
              style={{width: '25px', marginRight: '10px'}}
            />
            <input
              type="text"
              placeholder="Enter Website"
              name="website"
              value={website}
              onChange={this.handleInputChange}
              required
              style={{flex: 1, padding: '8px'}}
            />
          </div>

          {/* Username Input */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            <img
              src={usernameImg}
              alt="username"
              style={{width: '25px', marginRight: '10px'}}
            />
            <input
              type="text"
              placeholder="Enter UserName"
              name="username"
              value={username}
              onChange={this.handleInputChange}
              required
              style={{flex: 1, padding: '8px'}}
            />
          </div>

          {/* Password Input */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '10px',
            }}
          >
            <img
              src={passwordImg}
              alt="password"
              style={{width: '25px', marginRight: '10px'}}
            />
            <input
              type="password"
              placeholder="Enter Password"
              name="password"
              value={password}
              onChange={this.handleInputChange}
              required
              style={{flex: 1, padding: '8px'}}
            />
          </div>

          <button
            type="submit"
            style={{padding: '10px 15px', cursor: 'pointer'}}
          >
            Add
          </button>
        </form>

        {/* Password Manager Small Image */}
        <img
          src={passwordManagerImg}
          alt="password manager"
          style={{width: '100px'}}
        />

        {/* Search and Show Passwords Section */}
        <div style={{margin: '20px 0', display: 'flex', alignItems: 'center'}}>
          <img
            src={searchImg}
            alt="search"
            style={{width: '25px', marginRight: '10px'}}
          />
          <input
            type="search"
            placeholder="Search"
            value={searchInput}
            onChange={this.handleSearchInput}
            style={{flex: 1, padding: '8px'}}
          />
          <label
            htmlFor="showPasswordsCheckbox"
            style={{marginLeft: '20px', cursor: 'pointer', userSelect: 'none'}}
          >
            <input
              id="showPasswordsCheckbox"
              type="checkbox"
              checked={showPasswords}
              onChange={this.handleToggleShowPasswords}
              style={{marginRight: '5px'}}
            />
            Show passwords
          </label>
        </div>

        {/* Your Passwords Heading and Count */}
        <h1>Your Passwords</h1>
        <p>{filteredPasswords.length}</p>

        {/* Passwords List or No Passwords View */}
        {noPasswordsToShow ? (
          <div style={{textAlign: 'center', marginTop: '30px'}}>
            <img
              src={noPasswordsImg}
              alt="no passwords"
              style={{width: '150px', marginBottom: '15px'}}
            />
            <p>No Passwords</p>
          </div>
        ) : (
          <ul style={{listStyleType: 'none', padding: 0}}>
            {filteredPasswords.map(item => (
              <li
                key={item.id}
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  border: '1px solid #ddd',
                  padding: '10px',
                  borderRadius: '5px',
                  marginBottom: '10px',
                }}
              >
                <div>
                  <p>{item.website}</p>
                  <p>{item.username}</p>
                  <p>
                    {showPasswords ? (
                      item.password
                    ) : (
                      <img src={starsImg} alt="stars" style={{width: '80px'}} />
                    )}
                  </p>
                </div>
                <button
                  type="button"
                  data-testid="delete"
                  onClick={() => this.handleDeletePassword(item.id)}
                  style={{
                    background: 'none',
                    border: 'none',
                    cursor: 'pointer',
                    padding: 0,
                  }}
                >
                  <img src={deleteImg} alt="delete" style={{width: '20px'}} />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    )
  }
}

export default PasswordManager
