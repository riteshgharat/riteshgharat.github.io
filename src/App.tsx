import Location from "./components/Location";
import StudyAt from "./components/StudyAt";
import LinkedIn from "./components/LinkedIn";
import Github from "./components/Github";
import Twitter from "./components/Twitter";
import { Link } from "react-router-dom";

import Footer from "./components/Footer";

function App() {
  return (
    <>
      <section className="w-full min-h-lvh flex items-center justify-center flex-col py-16 font-mono">
        <div className="max-w-3xl h-auto p-10">
          <h1 className="text-5xl">रितेश घरत</h1>
          <span className="text-lg font-extralight italic">
            ri-tesh gha-rat
          </span>
          <p className="my-5 text-base">
            Builder, maker, indi-hacker. I work at the edge of systems,
            intelligence and real-world impact.
            <br />
            <br />
            I'm a software engineer based out of{" "}
            <Location
              location="Mumbai"
              mapLink="https://maps.google.com/?q=Mumbai"
            />
            , currently studying computer engineering at{" "}
            <StudyAt university="VCET, Mumbai" />. I build across AI, embedded
            devices and full-stack systems things that are practical,
            efficient, and actually run outside a notebook. Lately I've been exploring edge AI and on-device inference, AI
            tooling, and hardware experimentation on the ESP32.
          </p>

          <p className="my-5 text-base text-justify">
            Reach out to me on <LinkedIn username="riteshgharat" />,{" "}
            <Twitter username="hsetir_0" /> or check out my code on{" "}
            <Github username="riteshgharat" />.
            <br />
            <br /> Read my{" "}
            <Link to="/blogs/" className="underline hover:opacity-70">
              blogs
            </Link>{" "}
            or browse my{" "}
            <Link to="/projects/" className="underline hover:opacity-70">
              projects
            </Link>
            .
          </p>
        </div>
        <Footer />
      </section>
    </>
  );
}

export default App;
