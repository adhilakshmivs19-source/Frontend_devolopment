import "./App.css";
import CourseCard from "./CourseCard";

function App() {
  const courses = [
    {
      image: "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=600",
      name: "UI/UX Design",
      duration: "3 Months",
      description: "Learn UI and UX Design using Figma."
    },
    {
      image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=600",
      name: "Graphic Design",
      duration: "2 Months",
      description: "Learn Photoshop, Illustrator and Branding."
    },
    {
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600",
      name: "Full Stack Development",
      duration: "6 Months",
      description: "Learn HTML, CSS, JavaScript, React and Node.js."
    },
    {
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600",
      name: "Data Analytics",
      duration: "4 Months",
      description: "Learn Excel, SQL, Python and Power BI."
    }
  ];

  return (
    <div>
      <h1 className="title">Our Courses</h1>

      <div className="container">
        {courses.map((course, index) => (
          <CourseCard
            key={index}
            image={course.image}
            name={course.name}
            duration={course.duration}
            description={course.description}
          />
        ))}
      </div>
    </div>
  );
}

export default App;