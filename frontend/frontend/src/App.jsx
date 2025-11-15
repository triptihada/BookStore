import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./component/Navbar/Navbar";
import Footer from "./component/Footer/Footer";
import Home from "./pages/Home";
import AllBooks from "./pages/AllBooks";
import Cart from "./pages/Cart";
import Profile from "./pages/Profile";
import LogIn from "./pages/Login";
import SignUp from "./pages/SignUp";

const App = () => {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/all-books" element={<AllBooks />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/profile" element={<Profile />} />
        <Route path="/LogIn" element={<LogIn />} />
        <Route path="/SignUp" element={<SignUp />} />
      </Routes>
      <Footer />
    </Router>
  );
};

export default App;











































// // app

// import React from "react";
// import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import Navbar from "./component/Navbar/Navbar";
// import Footer from "./component/Footer/Footer";
// import Home from "./pages/Home";
// import AllBooks from "./pages/AllBooks";
// import Cart from "./pages/Cart";
// import Profile from "./pages/Profile";
// import LogIn from "./pages/Login";
// import SignUp from "./pages/SignUp";

// const App = () => {
//   return (
//     <Router>
//       <Navbar />
//       <Routes>
//         <Route path="/" element={<Home />} />
//         <Route path="/all-books" element={<AllBooks />} />
//         <Route path="/cart" element={<Cart />} />
//         <Route path="/profile" element={<Profile />} />
//         <Route path="/LogIn" element={<LogIn />} />
//         <Route path="/SignUp" element={<SignUp />} />
//       </Routes>
//       <Footer />
//     </Router>
//   );
// };

// export default App;



























// import React from "react";
// import Home from "./pages/Home";
// import Navbar from "./component/Navbar/Navbar";
// import Footer from "./component/Footer/Footer";
// import {BrowserRouter as Router, Routes, Route } from "react-router-dom";
// import AllBooks from "./pages/AllBooks";
// import LogIn from "./pages/Login";
// import SignUp from "./pages/SignUp";
// import Cart from "./pages/Cart";
// const App=()=> {
// return (
// <div>
// <Router>
// <Navbar />
// <Routes>
//   <Route exact path="/" element={<Home />} />
//     <Route path="/all-books" element= {<AllBooks />} />
//       <Route path="/cart" element={<Cart />} />
//       <Route path="/profile" element={<LogIn />} />
//     <Route path="/signup" element ={<SignUp />} />
//   <Route path="/login" element={<LogIn />} />
// </Routes>
// <Footer />
// </Router>
// </div>
// );
// };

// export default App;








