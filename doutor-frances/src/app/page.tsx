import Books from "../components/home/Books";
import Hero from "../components/home/Hero";
import Founder from "../components/home/Founder";
import Courses from "../components/home/Courses";
import SpecialCourses from "../components/home/SpecialCourses";
import Method from "../components/home/Method";
import LevelTest from "../components/home/LevelTest";

export default function Home() {
  return (
    <main>

      <Hero />

      <Founder />

      <div
        id="escolha-seu-curso"
        className="df-course-videos scroll-mt-24"
      >
        <Courses />
      </div>

      <div className="df-course-catalog">
        <SpecialCourses />
      </div>

      <Method />
      <div className="df-level-environment">
        <LevelTest />
      </div>
      <Books />

    </main>
  );
}
