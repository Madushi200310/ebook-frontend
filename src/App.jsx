import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import { AuthProvider } from "./context/AuthContext";
import Navbar from "./components/Navbar";
import PrivateRoute from "./components/PrivateRoute";
import Register from "./pages/auth/Register";
import Login from "./pages/auth/Login";
import VerifyOtp from "./pages/auth/VerifyOtp";
import Home from "./pages/reader/Home";
import ReadStory from "./pages/reader/ReadStory";
import MyPurchases from "./pages/reader/MyPurchases";
import Dashboard from "./pages/author/Dashboard";
import CreateStory from "./pages/author/CreateStory";
import MyStories from "./pages/author/MyStories";
import StoryFeedbacks from "./pages/author/StoryFeedbacks";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster position="top-right" />
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/verify-otp" element={<VerifyOtp />} />
          <Route path="/story/:id" element={<ReadStory />} />

          <Route element={<PrivateRoute role="READER" />}>
            <Route path="/my-purchases" element={<MyPurchases />} />
          </Route>

          <Route element={<PrivateRoute role="AUTHOR" />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/create-story" element={<CreateStory />} />
            <Route path="/my-stories" element={<MyStories />} />
            <Route path="/story-feedbacks/:storyId" element={<StoryFeedbacks />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}