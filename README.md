# Mini Task #6 – Weather & Air Quality CLI

A command-line **Weather and Air Quality Application** built using Node.js. It retrieves weather information for a user-specified city through the Weatherstack API and displays temperature, humidity, weather descriptions, and available air-quality metrics.

## Features

- **City-Based Search:** Accepts a city name through terminal input.
- **Current Temperature:** Displays the current temperature of the selected city.
- **Humidity Information:** Retrieves and displays humidity levels.
- **Weather Description:** Shows the current weather conditions.
- **Air Quality Monitoring:** Displays available air-quality metrics returned by the API.
- **API Integration:** Fetches weather information through HTTPS requests.

## Tech Stack

- **Runtime:** Node.js
- **Language:** JavaScript (ES Modules)
- **Built-in Modules:** HTTPS, Readline
- **API:** [Weatherstack](https://weatherstack.com/)

## Project Structure

```text
weather-cli/
├── cli.js
└── package.json
```

## How It Works

1. Prompts the user to enter a city name.
2. Constructs an API request using the entered city.
3. Sends an HTTPS GET request to Weatherstack.
4. Parses the JSON response.
5. Extracts current weather information.
6. Displays temperature, humidity, weather descriptions, and air-quality data in the terminal.

## Getting Started

### 1. Clone the repository

```bash
git clone <repository-url>
```

### 2. Navigate to the project directory

```bash
cd weather-cli
```

### 3. Install dependencies

```bash
npm install
```

### 4. Run the application

```bash
node cli.js
```

## Example Output

```text
enter city name : Mumbai

Temperature : [temperature]
Humidity : [humidity]
Weather Description : [weather description]

Air Quality :
[Air quality metrics]
```

*Actual values depend on the API response and selected city.*

## Concepts Practiced

- Node.js HTTPS requests.
- External API integration.
- Interactive terminal input using Readline.
- Asynchronous event handling.
- JSON response parsing.
- JavaScript object iteration using `Object.entries()`.
- Extracting nested API response properties.

## Author

**Zoya Khan**

- GitHub: [Zoyakhan8](https://github.com/Zoyakhan8)
- LinkedIn: [Profile](https://www.linkedin.com/in/zoya-khan-b3a902388/)
