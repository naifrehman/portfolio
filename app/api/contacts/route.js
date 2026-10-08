/**
 * API route for fetching contact information.
 * @param {Request} request
 * @returns {Promise<Response>}
 */
export async function GET(request) {
	const contactMediums = [
		{
			medium: "github",
			username: "naifrehman",
			link: "https://github.com/naifrehman",
		},
		{
			medium: "email",
			username: "23kh45@queensu.ca",
			link: "mailto:23kh45@queensu.ca",
		},
		{
			medium: "linkedin",
			username: "nrehman19",
			link: "https://www.linkedin.com/in/nrehman19/",
		},
	];

	return Response.json(contactMediums, {
		status: 200,
		headers: {
			"Access-Control-Allow-Origin": "*",
			"Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
			"Access-Control-Allow-Headers": "Content-Type, Authorization",
		},
	});
}
