import Cors from "cors";
import runMiddleware from "../../utils/runMiddleware";

const cors = Cors({
	methods: ["GET", "HEAD"],
});

/**
 * Legacy pages router API route for fetching projects data.
 * @param {Object} req - Request object
 * @param {Object} res - Response object
 * @returns {Promise<void>}
 */
export default async function handler(req, res) {
	await runMiddleware(req, res, cors);
	if (req.method === "GET") {
		const projects = [
			{
				name: "ReadWithEase",
				description:
					"A fullstack application that helps those with dyslexia improve their reading skills. AI model generates a summary of text and through microphone input, the app evaluates the user's reading speed and accurary, providing feedback to help them improve. ",
				stack: ["React", "OpenAI API", "PostgreSQL Supabase", "Supabase Auth"],
				link: "https://github.com/naifrehman/readwithease",
				image: "",
				largeImage: "",
				additionalLinks: {
					marketplace:
						"",
				},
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
		];

		return res.json(projects);
	} else {
		return res.status(400).json({ message: "Only GET request allowed" });
	}
}
