import logo from './logo.svg';
import UserForm  from './screen/SignUp';
import './App.css';
import LoginForm from './screen/login';

function App() {
  return (
    <div className="App">
      {/* <header className="App-header">
        <img src={logo} className="App-logo" alt="logo" />
        <p>
          Edit <code>src/App.js</code> and save to reload  my name is shubham.
        </p>
        <a
          className="App-link"
          href="https://reactjs.org"
          target="_blank"
          rel="noopener noreferrer"
        >
          Learn React
        </a>
      </header> */}

      <UserForm/>
      <LoginForm/>
      
      
    </div>
  );
}

export default App;