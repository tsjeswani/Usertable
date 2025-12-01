// App.js
import { useContext } from "react";
import { ThemeContext } from "./ThemeContext";
import ThemeButtons from "./ThemeButtons";
import RecipeBook from "./Recipe/RecipeBook";
import AllUsersComponent from "./User/AllUsersComponent";


function App() {
  // const { theme } = useContext(ThemeContext);

  // const styles = {
  //   height: "100vh",
  //   padding: "20px",
  //   transition: "0.3s",
  //   backgroundColor: theme === "light" ? "#ffffff" : "#222",
  //   color: theme === "light" ? "#000" : "#fff",
  // };

  return (
    <div>
      <AllUsersComponent></AllUsersComponent>
    </div>
  );
}

export default App;
