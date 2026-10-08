/**
 * API route for fetching projects data.
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function GET(request) {
  const projects = [
    {
      name: "ReadWithEase",
      description:
        "A fullstack application that helps those with dyslexia improve their reading skills. AI model generates a summary of text and through microphone input, the app evaluates the user's reading speed and accurary, providing feedback to help them improve. ",
      stack: ["React", "OpenAI API", "PostgreSQL Supabase", "Supabase Auth"],
      link: "https://github.com/naifrehman/readwithease",
      image: "",
      largeImage: "",
    },
    {
      name: "SportSync - Software Management Application built for Coaches, Student-Athletes, and in hopes to improve student engagement with school games",
      description:
        "SportSync is a software management application designed to enhance the experience of coaches, student-athletes, and fans. It provides a platform for coaches to manage their teams, communicate with players, and track performance. Student-athletes can access schedules, training resources, and connect with their teammates. The app also aims to improve student engagement with school games by providing real-time updates, scores, and interactive features for fans.",
      stack: ["Qt C++ UI", "Crow C++ Backend", "PostgreSQL"],
      link: "https://github.com/naifrehman/SportSync",
      image: "",
      largeImage: "",
    },
    {
      name: "Walking vs Running Classifier",
      description:
          "Built and collaborated with 3+ other students to gather walking and running data from accelerometer and gyroscope sensors on a smartphone. The data was then used to train a machine learning model to classify whether the user is walking or running based on the sensor data. The model was deployed on a mobile application that can be used to track the user's activity.",
      stack: ["Python", "Numpy", "Pandas", "PyQt5", "Logistic Regression"],
      link: "https://github.com/naifrehman/Walking-vs-Running-Classifier",
      image: "",
      largeImage: "",
    },
  ];

  return Response.json(projects, {
    status: 200,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
    },
  });
}
