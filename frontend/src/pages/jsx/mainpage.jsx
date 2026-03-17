import "../css/maimpage.css";
import sampleMap from "../../assets/map/samplemap.png";
import Header from "../../components/jsx/Header.jsx";

export default function MainPage() {
  return (
    <div className="mainpage">
      <Header />

      <main className="mainpage__body">
        <img className="mainpage__map" src={sampleMap} alt="지도" />
      </main>
    </div>
  );
}