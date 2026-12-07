import Books from "../components/home/Books";
import Hero from "../components/home/Hero";
import Courses from "../components/home/Courses";
import SpecialCourses from "../components/home/SpecialCourses";
import Method from "../components/home/Method";
import LevelTest from "../components/home/LevelTest";

export default function Home() {
  return (
    <main>
      <Hero />
      <Courses />
      <SpecialCourses />
      <Method />
      <LevelTest />
      <Books />
    </main>
  );
}
