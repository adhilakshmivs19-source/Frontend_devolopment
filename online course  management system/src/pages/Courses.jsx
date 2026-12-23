import { useState } from "react";
import courses from "../data/courses";
import CourseCard from "../components/CourseCard";
import "../assets/styles/featuredCourses.css";

function Courses() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [sort, setSort] = useState("");

  const filteredCourses = courses
    .filter((course) => {
      const matchSearch = course.title
        .toLowerCase()
        .includes(search.toLowerCase());

      const matchCategory =
        category === "All" || course.category === category;

      return matchSearch && matchCategory;
    })
    .sort((a, b) => {
      switch (sort) {
        case "name-asc":
          return a.title.localeCompare(b.title);

        case "name-desc":
          return b.title.localeCompare(a.title);

        case "fee-low":
          return a.fee - b.fee;

        case "fee-high":
          return b.fee - a.fee;

        default:
          return 0;
      }
    });

  return (
    <section className="featured">
      <h2>All Courses</h2>

      <div className="filter-container">
        <input
          type="text"
          placeholder="Search Courses..."
          className="search-box"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          className="category-filter"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All Categories</option>
          <option value="Web Development">Web Development</option>
          <option value="Programming">Programming</option>
          <option value="Design">Design</option>
          <option value="Data Science">Data Science</option>
          <option value="AI">AI</option>
          <option value="Backend">Backend</option>
          <option value="Database">Database</option>
          <option value="Data Analytics">Data Analytics</option>
          <option value="Cloud">Cloud</option>
        </select>

        <select
          className="category-filter"
          value={sort}
          onChange={(e) => setSort(e.target.value)}
        >
          <option value="">Sort By</option>
          <option value="name-asc">Name (A - Z)</option>
          <option value="name-desc">Name (Z - A)</option>
          <option value="fee-low">Fee (Low - High)</option>
          <option value="fee-high">Fee (High - Low)</option>
        </select>
      </div>

      <div className="course-grid">
        {filteredCourses.length > 0 ? (
          filteredCourses.map((course) => (
            <CourseCard key={course.id} course={course} />
          ))
        ) : (
          <h3>No courses found.</h3>
        )}
      </div>
    </section>
  );
}

export default Courses;