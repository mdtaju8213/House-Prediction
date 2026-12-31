# House Price Prediction – Machine Learning Application

A full-stack Machine Learning application that predicts house prices based on house size using a trained Linear Regression model. The application uses React for the frontend and FastAPI for the backend.

## Project Overview

This project demonstrates how a trained Machine Learning model can be integrated with a React application through a REST API.

Users can enter the house size in square feet and receive a predicted house price in lakhs.

## Tech Stack

### Frontend
- React.js
- JavaScript
- Axios
- Vite
- HTML and CSS

### Backend
- Python
- FastAPI
- Uvicorn
- Pydantic
- NumPy

### Machine Learning
- Scikit-learn
- Linear Regression
- Joblib

## Project Structure

```text
Day16_House_Prediction/
│
├── backend/
│   ├── main.py
│   ├── train_model.py
│   ├── house_model.pkl
│   ├── requirements.txt
│   └── .gitignore
│
├── src/
│   ├── App.jsx
│   └── ...
│
├── public/
├── package.json
├── index.html
└── README.md
```

## Features

- Predict house prices based on house size.
- Trained Linear Regression model.
- REST API using FastAPI.
- React frontend integration.
- Axios for API communication.
- Input validation using Pydantic.
- CORS configuration.
- Environment variable management.
- Model persistence using Joblib.
- Interactive API documentation with Swagger UI.

## Machine Learning Model

The application uses a Linear Regression model trained on sample house-size and price data.

The model learns the relationship between house size and price and uses it to predict prices for new inputs.

**Note:** The training dataset is educational and does not represent actual real-estate market prices.

## Installation and Setup

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd Day16_House_Prediction
```

### 2. Backend Setup

Navigate to the backend directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate the environment on Windows:

```powershell
.venv\Scripts\Activate.ps1
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the FastAPI server:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```text
http://127.0.0.1:8000
```

Swagger API Documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Frontend Setup

Open a new terminal in the project root directory:

```bash
npm install
```

Install Axios:

```bash
npm install axios
```

Start the React development server:

```bash
npm run dev
```

Open the application:

```text
http://localhost:5173
```

## API Documentation

### Health Check

**GET /**

Returns the backend API status.

### Predict House Price

**POST /predict**

Request body:

```json
{
  "size": 1500
}
```

Example response:

```json
{
  "house_size": 1500,
  "predicted_price_lakhs": 75.0
}
```

## Application Workflow

1. User enters house size in the React frontend.
2. React sends the input to the FastAPI backend using Axios.
3. FastAPI validates the input.
4. The trained ML model generates a prediction.
5. FastAPI returns the prediction as JSON.
6. React displays the predicted house price.

## Learning Outcomes

Through this project, I learned:

- Training and saving Machine Learning models.
- Loading trained models using Joblib.
- Building REST APIs with FastAPI.
- Connecting React applications with Python APIs.
- Handling asynchronous API requests using Axios.
- Implementing CORS and input validation.
- Managing Python dependencies and environment variables.
- Preparing an ML application for cloud deployment.

## Future Improvements

- Deploy the application to a cloud hosting platform.
- Use a real-world housing dataset.
- Improve prediction accuracy with additional features.
- Add user authentication.
- Build a more advanced prediction dashboard.

## Author

**Md Tajuddin**

GitHub: https://github.com/mdtaju8213

---

*This project was developed as part of my practical Machine Learning and Full-Stack Development learning journey.*
