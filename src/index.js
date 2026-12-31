import React from 'react'
import ReactDOM from 'react-dom'
import {
  BrowserRouter as Router,
  Route,
  Switch,
  Redirect,
} from 'react-router-dom'

import './style.css'
import EventsPage from './views/events-page'
import ClassesPage from './views/classes-page'
import ContactPage from './views/contact-page'
import Home from './views/home'
import ComingSoonPage from './views/coming-soon-page'
import AboutPage from './views/about-page'
import GalleryPage from './views/gallery-page'
import MerchPage from './views/merch-page'
import AdminPage from './views/admin-page'
import StatusPage from './views/status-page'

import './studio-theme.css'


const App = () => {
  return (
    <Router>
      <Switch>
        <Route component={EventsPage} exact path="/event-page" />
        <Route component={ClassesPage} exact path="/classes-page" />
        <Route component={ContactPage} exact path="/contact-page" />
        <Route component={Home} exact path="/" />
        <Route component={ComingSoonPage} exact path="/coming-soon-page" />
        <Route component={AboutPage} exact path="/about-page" />
        <Route component={GalleryPage} exact path="/gallery-page" /> 
        <Route component={MerchPage} exact path="/merch-page" />
        <Route component={AdminPage} exact path="/admin" />
        <Route component={StatusPage} path="**" />
        <Redirect to="**" />
      </Switch>
    </Router>
  )
}

ReactDOM.render(<App />, document.getElementById('app'))
