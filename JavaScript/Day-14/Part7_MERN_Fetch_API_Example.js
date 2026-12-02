/**
 * 7. Real-world MERN example: Fetch API
    Imagine you're developing a real estate marketplace.
    Your React frontend needs to fetch properties from your Express backend.
 */
// Example:

async function getProperties() {
  try {
    const response = await fetch("https://jsonplaceholder.typicode.com/posts");

    if (!response.ok) {
      throw new Error("Failed fetch properties");
    }

    const properties = await response.json();

    console.log(properties);
  } catch (error) {
    console.log("API Error:", error.message);
  }
}
getProperties();

/**
 * Let's understand the execution:
1. fetch() sends an HTTP request.
2. await waits for the response.
3. response.ok checks whether the HTTP status is successful.
4. response.json() reads and parses the response body.
5. catch handles errors.
 */