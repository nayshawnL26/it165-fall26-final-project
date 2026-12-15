# Techtronics Repair Management System

## About My Project

I created the Techtronics Repair Management System as my final project for IT165. The idea behind this project actually stemmed from a group project I worked on in my System Analysis and Design class.

One of our main themes were to match the color of the actual business that is located in Manhattan. One of my group members conducted a interview and we used that data to come up with a business proposal that would help the business run efficient and in a more organized way.

That original group project gave me the idea to take the business concept and develop an actual application. I wanted to create something practical that could help an electronics repair business manage its daily operations, keep customer information organized, track repairs, and manage inventory in one place.
This was one of my favorite projects to do because i was able to create my own templates to refrence from and it was a easy proccess when it came to choosing a topic.

## What the Application Does

I designed the application around the main activities of an electronics repair business.

- **Dashboard:** Shows live totals for customers, active repairs, completed repairs, and inventory.
- **Customer Management:** Allows users to add and view customer information.
- **Repair Tickets:** Allows users to create repair tickets, assign customers, update repair statuses, and delete tickets.
- **Inventory Management:** Helps track replacement parts, quantities, and prices.
- **GitHub Updates:** Connects to the GitHub REST API to display public technology-related projects.

## Technologies I Used

For this project, I used the MERN stack and additional tools to build the application.

- MongoDB Atlas – Stores application data.
- Express.js – Handles backend routes and API requests.
- React.js – Builds the frontend interface.
- Node.js – Runs the backend application.
- Bootstrap – Helps create a clean and responsive design.
- Axios – Connects the React frontend to the backend.
- GitHub REST API – Provides external technology-related information.


I separated the application into two main folders:

- `backend/` – Contains the Express server, database connection, models, and API routes.
- `frontend/` – Contains the React application and user interface.


## How to Run the Application

### 1. Install Backend Dependencies

```bash
cd backend
npm install
```

### 2. Install Frontend Dependencies

```bash
cd frontend
npm install
```

### 3. Configure MongoDB

Create a `.env` file inside the backend folder and add your MongoDB connection string:

```env
MONGO_URI=your_mongodb_connection_string
PORT=5000
```

### 4. Start the Backend

```bash
cd backend
npm.cmd run dev
```

### 5. Start the Frontend

```bash
cd frontend
npm.cmd run dev
```


## API Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/customers` | View customers |
| POST | `/api/customers` | Add customers |
| PUT | `/api/customers/:id` | Update customers |
| DELETE | `/api/customers/:id` | Delete customers |
| GET | `/api/repairs` | View repair tickets |
| POST | `/api/repairs` | Create repair tickets |
| PUT | `/api/repairs/:id` | Update repair tickets |
| DELETE | `/api/repairs/:id` | Delete repair tickets |
| GET | `/api/inventory` | View inventory |
| POST | `/api/inventory` | Add inventory |
| PUT | `/api/inventory/:id` | Update inventory |
| DELETE | `/api/inventory/:id` | Delete inventory |

## External API Integration

I added the GitHub API to my application to show public projects related to computer and electronics repair. It displays each project's name, description, programming language, and number of stars

## Testing and Results

I tested the application by adding customer information, entering inventory items, creating repair tickets, changing repair statuses, and deleting test records.

## MY Thoughts

 I wanted to take an idea that started in another class and turn it into something more developed and functional. This project shows how technology can make everyday business operations easier, more organized, and more efficient.