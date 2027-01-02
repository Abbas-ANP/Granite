import React from "react";

import Dashboard from "components/Dashboard";
import CreateTask from "components/Tasks/Create";
import { Route, Switch, BrowserRouter as Router } from "react-router-dom";
import { ToastContainer } from "react-toastify";

const App = () => (
  <Router>
    <ToastContainer />
    <Switch>
      <Route exact component={CreateTask} path="/tasks/create" />
      <Route exact component={Dashboard} path="/dashboard" />
      <Route exact component={Dashboard} path="/" />
    </Switch>
  </Router>
);

export default App;
