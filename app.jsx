// App.jsx
import React from "react";
import Header from "./Header";
import FeedbackForm from "./FeedbackForm";
import Card from "./Card";

const App = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <Header />

      {/* Feedback Form */}
      <FeedbackForm />

      {/* Sample Card for Testing */}
      <div className="mt-8 flex justify-center">
        <Card
          name="Kashish Vashisth"
          course="React Basics"
          feedback="This app helped me understand components and props easily!"
        />
      </div>
    </div>
  );
};

export default App;
