import React, { Component } from 'react'
import { StoreProvider } from './store'
import './app.scss'

class App extends Component {
  render() {
    return React.createElement(StoreProvider, null, this.props.children)
  }
}

export default App
