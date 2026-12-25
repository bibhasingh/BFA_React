import Header from "./Header";
import Menu from "./Menu";
import Footer from "./Footer";
import { MyProvider } from "./Lang";
import { ContentProvider } from "./Content";
import "./style.css";

function App() {
  return (
    <MyProvider>
      <ContentProvider>
        <div className="site-shell">
        <Header />
        <Menu />
        <Footer />
        </div>
      </ContentProvider>
    </MyProvider>
  );
}

export default App;
