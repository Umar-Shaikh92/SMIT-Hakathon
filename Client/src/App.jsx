import {
  Route,
  RouterProvider,
  createBrowserRouter,
  createRoutesFromElements,
} from "react-router";
import Layout from "./Layout.jsx";
import Home from "./pages/Home/Home.jsx";
import About from "./pages/About/About.jsx";
import Contact from "./pages/Contact/Contact.jsx";
import Register from "./pages/Register/Register.jsx";
import Login from "./pages/Login/Login.jsx";
import Dashboard from "./pages/Dashboard/Dashboard.jsx";
import UploadReport from "./pages/UploadReport/UploadReport.jsx";
import AddVitals from "./pages/AddVitals/AddVitals.jsx";
import ViewReport from "./pages/ViewReport/ViewReport.jsx";
import TimelineView from "./pages/TimelineView/TimelineView.jsx";
// import User from "./components/User/User.jsx";

function App() {  
  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path="/" element={<Layout />}>
        <Route path="" element={<Dashboard />} />
        <Route path="/upload" element={<UploadReport />} />
        <Route path="/vitals" element={<AddVitals />} />
        <Route path="/report/:id" element={<ViewReport />} />
                <Route path="/timeline" element={<TimelineView />} />
        {/* <Route path="" element={<Home />} /> */}
        <Route path="about" element={<About />} />
        <Route path="contact" element={<Contact />} />
        <Route path="register" element={<Register />} />
        <Route path="login" element={<Login />} />
        {/* <Route path="user/:userid" element={<User />} /> */}
      </Route>
    )
  );
  return <RouterProvider router={router} />;
}

export default App;
