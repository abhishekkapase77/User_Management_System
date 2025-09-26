import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";

import HeaderComponent from "./components/HeaderComponent";
import FooterComponent from "./components/FooterComponent";
import ListUserComponent from "./components/ListUserComponent";
import CreateUserComponent from "./components/CreateUserComponent";
import ViewUserComponent from "./components/ViewUserComponent";

function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Router>
        <HeaderComponent />

        <main className="flex-grow container mx-auto px-4 py-6">
          <Routes>
            <Route path="/" element={<ListUserComponent />} />
            <Route path="/users" element={<ListUserComponent />} />
            <Route path="/add-user/:id" element={<CreateUserComponent />} />
            <Route path="/view-user/:id" element={<ViewUserComponent />} />
          </Routes>
        </main>

        <FooterComponent />
      </Router>
    </div>
  );
}

export default App;
