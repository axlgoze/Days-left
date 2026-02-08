# Days left
---

[Days Left 🗓️](https://axlgoze.github.io/Days-left/)

![Days Left App](./media/mock.png)


A simple and elegant event countdown application that allows users to track the number of days left until their important events. This project emphasizes user-friendly design, minimal dependencies, and seamless functionality. It is perfect for personal use or as a learning tool for JavaScript beginners.

**Tech Stack:**
- **Languages:** HTML, CSS, JavaScript
- **Tools/Frameworks:** LocalStorage API

---

## Visual Flow Map (Architecture)

```mermaid
graph TD
    A[User Input: Event Name & Date] --> B[Form Submission]
    B --> C[Validation Logic]
    C --> D[Sanitization]
    D --> E[Event Object Creation]
    E --> F[LocalStorage Save]
    F --> G[Render Events to DOM]
    G --> H[Event Display with Countdown]
    G --> I[Delete Event Button]
    I --> J[Remove from LocalStorage & DOM]
```

---

## Core Components

| File/Class       | Primary Responsibility                     | Key Inputs/Outputs                     |
|------------------|-------------------------------------------|----------------------------------------|
| **index.html**   | Defines the structure of the application  | Inputs: Form elements, Outputs: DOM   |
| **main.css**     | Provides styling for the application      | Inputs: None, Outputs: Styled UI       |
| **main.js**      | Handles logic for event management        | Inputs: User data, Outputs: DOM updates |

---

## Installation & Usage

### Installation
```bash
# Clone the repository
$ git clone <repository-url>

# Navigate to the project directory
$ cd eventDaysToCounter
```

### Usage
1. Open `index.html` in your browser.
2. Add an event name and date to start tracking.
3. View the countdown and manage events directly in the app.

---

#### Design:
- Separation of Concerns: Clear distinction between HTML, CSS, and JavaScript.
- Accessibility: Simple and intuitive UI for all users.
- Minimal Dependencies: Uses only vanilla JavaScript and LocalStorage.

#### Roadmap:
- [ ] Add support for recurring events.
- [ ] Implement a dark mode toggle.
- [ ] Enhance validation with detailed error messages.
- [ ] Add animations for event addition and deletion.
- [ ] Create a Progressive Web App (PWA) version.

---

## Contribution & Testing

### How to Contribute
- Ensure all code is clean, readable, and well-documented.
- Follow the existing coding style and structure.
- Submit pull requests with detailed descriptions of changes.

### Testing
- Manual Testing: Add, view, and delete events to ensure functionality.
- Automated Testing: (Future) Implement unit tests for core functions.

---

### About me
[linkedin](https://www.linkedin.com/in/axel-reyes-wd/)

---