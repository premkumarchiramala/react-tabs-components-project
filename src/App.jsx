import Tabs from "./components/Tabs";
import "./App.css";

function App() {
  const tabData = [
    {
      title: "Home",
      content: "Welcome to Home Page"
    },
    {
      title: "About",
      content: "This is About Page"
    },
    {
      title: "Services",
      content: "Our Services are listed here"
    },
    {
      title: "Contact",
      content: "Contact us anytime"
    }
  ];

  return (
    <div className="app">
      <h1>React Tabs Component</h1>
      <Tabs tabs={tabData} />
    </div>
  );
}

export default App;