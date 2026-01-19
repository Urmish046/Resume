import Sidebar from "./components/Sidebar";
import Header from "./components/Header";
import About from "./components/About";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";

export default function Resume() {
  return (
    <div className="min-h-screen flex justify-center items-center bg-gray-100 p-6">
      <div className="w-full max-w-5xl bg-white shadow-lg rounded-lg grid grid-cols-3 overflow-hidden">
        <div className="col-span-1 bg-slate-900 text-white p-6">
          <Header />
          <Sidebar />
        </div>

        <div className="col-span-2 p-8 text-gray-800">
          <About />
          <Skills />
          <Experience />
          <Education />
        </div>
      </div>
    </div>
  );
}
