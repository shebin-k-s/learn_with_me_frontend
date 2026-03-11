import { Navbar, Footer } from "@/components/layout";
import { CourseRoadmap } from "@/components/roadmap";

const Course = () => (
  <div className="min-h-screen">
    <Navbar />
    <CourseRoadmap />
    <Footer />
  </div>
);

export default Course;
