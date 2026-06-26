import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link
} from "react-router-dom";

import { FixedSizeList as List } from "react-window";

import Home from "./components/Home";
import About from "./components/About";

// Memoization
const UserItem = React.memo(({ user }) => {
  return (
    <div
      style={{
        padding: "8px",
        borderBottom: "1px solid #ccc"
      }}
    >
      {user}
    </div>
  );
});

// Pure Component
class AddUserButton extends React.PureComponent {
  render() {
    return (
      <button onClick={this.props.onClick}>
        Adicionar
      </button>
    );
  }
}

function UserList() {
  const [users, setUsers] = useState([
    "Alice",
    "Bob",
    "Charlie"
  ]);

  const [newUser, setNewUser] = useState("");

  const addUser = () => {
    if (newUser.trim() === "") return;

    setUsers([...users, newUser]);
    setNewUser("");
  };

  return (
    <div style={{ padding: 20 }}>

      <h2>Lista de Usuários</h2>

      <input
        type="text"
        value={newUser}
        placeholder="Digite um usuário"
        onChange={(e) => setNewUser(e.target.value)}
      />

      <AddUserButton onClick={addUser} />

      <br />
      <br />

      <List
        height={200}
        width={350}
        itemCount={users.length}
        itemSize={40}
      >
        {({ index, style }) => (
          <div style={style}>
            <UserItem user={users[index]} />
          </div>
        )}
      </List>

    </div>
  );
}

function App() {
  return (
    <Router>

      <nav
        style={{
          padding: 15,
          background: "#282c34"
        }}
      >
        <Link
          to="/"
          style={{ color: "white", marginRight: 20 }}
        >
          Home
        </Link>

        <Link
          to="/about"
          style={{ color: "white" }}
        >
          About
        </Link>
      </nav>

      <Routes>

        <Route
          path="/"
          element={
            <>
              <Home />
              <UserList />
            </>
          }
        />

        <Route path="/about" element={<About />} />

      </Routes>

    </Router>
  );
}

export default App;