import { useRef, useCallback, useEffect, useState } from "react";
import "./App.css";

function App() {
  const passwordRef = useRef();

  const [length, setLength] = useState(8);
  const [includeNumbers, setIncludeNumbers] = useState(false);
  const [includeSymbols, setIncludeSymbols] = useState(false);
  const [password, setPassword] = useState("");

  const generatePassword = useCallback(() => {
    let charset = "abcdefghijklmnopqrstuvwxyz";
    let pass = "";
    if (includeNumbers) charset += "0123456789";
    if (includeSymbols) charset += "!@#$%^&*()_+[]{}|;:,.<>?";
    for (let i = 0; i < length; i++) {
      pass += charset.charAt(Math.floor(Math.random() * charset.length));
    }
    setPassword(pass);
  }, [length, includeNumbers, includeSymbols]);

  const copyToClipboard = () => {
    window.navigator.clipboard.writeText(password);
  };

  useEffect(() => {
    generatePassword();
  }, [includeNumbers, includeSymbols, length, generatePassword]);

  return (
    <>
      <div className="container">
        <h1>Password Generator</h1>
        <div className="password-display" ref={passwordRef}>
          {password}
        </div>
        <div className="controls">
          <label>
            Length:
            <input
              type="number"
              value={length}
              onChange={(e) => {
                console.log(e);
                setLength(e.target.value);
              }}
            />
          </label>
          <button className="copy-button bg-amber-50" onClick={copyToClipboard}>
            Copy Password
          </button>
          <label>
            Include Numbers:
            <input
              type="checkbox"
              checked={includeNumbers}
              onChange={(e) => {
                console.log(e.target.checked);
                setIncludeNumbers(e.target.checked);
              }}
            />
          </label>
          <label>
            Include Symbols:
            <input
              type="checkbox"
              checked={includeSymbols}
              onChange={(e) => setIncludeSymbols(e.target.checked)}
            />
          </label>
        </div>
      </div>
    </>
  );
}

export default App;
