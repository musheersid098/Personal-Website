import { Routes, Route, Link } from 'react-router-dom';
import Projects from './pages/Projects';
import CourseReviews from './pages/CourseReviews';
import Travel from './pages/Travel';
import Resume from './pages/Resume';
import Home from './pages/Home';



function App() {
  return (
    <Routes>
      <Route path = "/" element = {<Home />} />
      <Route path = "/projects" element = {<Projects />} />
      <Route path = "/course-reviews" element = {<CourseReviews />} />
      <Route path = "/travel" element = {<Travel />} />
      <Route path = "/resume" element = {<Resume />} />
    </Routes>
  );

}

export default App;
