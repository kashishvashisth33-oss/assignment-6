// FeedbackForm.jsx
import React, { useState } from "react";

const FeedbackForm = () => {
  const [name, setName] = useState("");
  const [course, setCourse] = useState("");
  const [feedback, setFeedback] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault(); // prevents page reload
    console.log("Student Feedback:");
    console.log("Name:", name);
    console.log("Course:", course);
    console.log("Feedback:", feedback);

    // Optional: clear form fields after submit
    setName("");
    setCourse("");
    setFeedback("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-md mx-auto mt-8 p-6 bg-gray-100 rounded-2xl shadow-md"
    >
      <h2 className="text-xl font-semibold text-center mb-4">
        Submit Your Feedback
      </h2>

      <label className="block mb-2 font-medium">Name:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        className="w-full p-2 border rounded-md mb-4"
        placeholder="Enter your name"
        required
      />

      <label className="block mb-2 font-medium">Course:</label>
      <input
        type="text"
        value={course}
        onChange={(e) => setCourse(e.target.value)}
        className="w-full p-2 border rounded-md mb-4"
        placeholder="Enter your course"
        required
      />

      <label className="block mb-2 font-medium">Feedback:</label>
      <textarea
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
        className="w-full p-2 border rounded-md mb-4"
        placeholder="Write your feedback"
        rows="4"
        required
      ></textarea>

      <button
        type="submit"
        className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition"
      >
        Submit Feedback
      </button>
    </form>
  );
};

export default FeedbackForm;
