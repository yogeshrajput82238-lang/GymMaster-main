import { BrowserRouter, Routes, Route } from "react-router-dom";
import {
  Header,
  Footer,
  ScrollButton,
  PrivateRoute,
  AdminRoute,
  Modal,
} from "./components";

import {
  Register,
  Login,
  ForgotPassword,
  Home,
  PlanSubscription,
  Error,
  Exercise,
  ExerciseDetail,
  Profile,
  UserDashBoard,
  PlanDetail,
  AdminDashBoard,
  CreatePlan,
  UpdatePlan,
  Plans,
  SubscriberList,
  UserList,
  FavouriteExercises,
  PlanDetails,
  PlanFullDetail,
  ContactUs,
  TrainerDetails,
  Feedback,
  Feedbacks,
  FeedbackList,
  WorkoutPlanner,
  DietPlanner,
  Calendar,
} from "./pages";

import { Toaster } from "react-hot-toast";
import { useAuth } from "./context/auth";

const App = () => {
  const { auth } = useAuth();

  return (
    <BrowserRouter>
      <ScrollButton />
      <Header />
      <Toaster />
      <Modal />

      <Routes>
        {/* PUBLIC ROUTES */}
        <Route path="/" element={<Home />} />
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />
      <Route path="/exercise" element={<PrivateRoute />}>
  <Route path=":id" element={<ExerciseDetail />} /></Route>
  
        <Route path="/plan-subscribe/:planid" element={<PlanSubscription />} />
        <Route path="/plan-detail/:planid" element={<PlanDetails />} />
        <Route path="/trainer/:trainerId" element={<TrainerDetails />} />
        <Route path="/feedback" element={<Feedback />} />

        {/* ✅ NEW ROUTES ADDED HERE */}
        <Route path="/workout" element={<WorkoutPlanner />} />
        <Route path="/diet" element={<DietPlanner />} />
        <Route path="/calendar" element={<Calendar />} />

        <Route path="*" element={<Error />} />

        {/* USER DASHBOARD */}
        <Route path="/dashboard" element={<PrivateRoute />}>
          <Route path="user" element={<UserDashBoard />} />
          <Route path="user/profile" element={<Profile />} />
          <Route path="user/plan-detail" element={<PlanDetail />} />
          <Route
            path="user/plan-detail-full/:planid"
            element={<PlanFullDetail />}
          />
          <Route
            path="user/favourite-exercises"
            element={<FavouriteExercises />}
          />
          <Route path="user/feedbacks" element={<Feedbacks />} />
        </Route>

        {/* ADMIN DASHBOARD */}
        <Route path="/dashboard" element={<AdminRoute />}>
          <Route path="admin" element={<AdminDashBoard />} />
          <Route path="admin/profile" element={<Profile />} />
          <Route path="admin/create-plane" element={<CreatePlan />} />
          <Route path="admin/plan/:planid" element={<UpdatePlan />} />
          <Route path="admin/plans" element={<Plans />} />
          <Route path="admin/user-list" element={<UserList />} />
          <Route path="admin/contact-us" element={<ContactUs />} />
          <Route path="admin/subscriber-list" element={<SubscriberList />} />
          <Route path="admin/feedbacks" element={<FeedbackList />} />
        </Route>
      </Routes>

      <Footer />
    </BrowserRouter>
  );
};

export default App;