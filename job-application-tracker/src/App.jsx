import { useSelector } from "react-redux";
import JobList from "./components/JobList";
import Login from "./components/Login";

function App() {
  const token = useSelector((state) => state.auth.token);

  return token ? <JobList /> : <Login />;
}

export default App;