# CS465-fullstack
CS465-Full Stack Development with MEAN
# Full Stack Development Reflection

## Architecture

In this project, I worked with both **traditional Express-based frontend development** and an **Angular single-page application (SPA)**. The Express portion used HTML templates and basic JavaScript for rendering pages directly from the server. This approach is simple and effective for smaller applications but requires a full page reload whenever the user interacts with new data. In contrast, the Angular SPA dynamically updates the view without reloading the page, offering a smoother and more interactive experience. Angular’s component-based architecture provided better scalability, modularity, and reusability of UI components. 

The backend used a **NoSQL MongoDB database** because of its flexibility and scalability. MongoDB stores data in JSON-like documents, making it easy to map JavaScript objects directly to the database. This schema-less design made it convenient to handle dynamic data structures and integrate smoothly with the RESTful API and the Angular frontend.

---

## Functionality

**JSON (JavaScript Object Notation)** is different from JavaScript in that it’s purely a data-interchange format, not a programming language. It represents structured data using key-value pairs but doesn’t contain functions or logic. JSON acts as the “bridge” between the frontend and backend by transferring data in a consistent, lightweight format that both sides can easily read and parse. For example, when the Angular SPA fetches data from the Express API, it receives the data in JSON format to display on the page.

During development, I **refactored code** in multiple areas to improve functionality and performance. One example was simplifying repeated API calls into a single reusable service in Angular, which reduced redundancy and made the code easier to maintain. Additionally, I reused UI components like the Trip Card and Navbar to maintain consistency across views and reduce development time. Reusable components improve scalability, simplify debugging, and make future updates easier.

---

## Testing

Testing in a full stack environment involves verifying that each **API endpoint** correctly handles requests and responses. I used methods like **GET** and **PUT** to test data retrieval and updates in the database, ensuring the SPA correctly communicated with the API. I also had to account for **authentication and authorization**, as secure endpoints required valid tokens before granting access. This added layer of security made testing slightly more complex but also more realistic, reflecting how production systems protect data. Understanding methods, endpoints, and security helped ensure that the frontend, backend, and database communicated reliably and safely.

---

## Reflection

This course has helped me make significant progress toward my **career goals in data and software engineering**. I’ve gained a deeper understanding of how frontend and backend systems connect, how APIs operate, and how databases integrate into full stack applications. I developed hands-on experience with frameworks like **Express** and **Angular**, improved my debugging and refactoring skills, and learned how to structure and test a full stack project from start to finish. These skills have made me a more **confident and marketable candidate**, capable of working across multiple layers of a modern application and contributing to both frontend and backend development in a professional environment.
