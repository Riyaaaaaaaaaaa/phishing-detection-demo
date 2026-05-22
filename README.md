# Phishing Detection Demo

A frontend-only cybersecurity project that demonstrates how phishing emails can be analyzed using simple rule-based checks.

This project is designed for a portfolio and can be deployed directly using GitHub Pages.

## Live Features

- Paste suspicious email content
- Load safe, medium-risk, and high-risk sample emails
- Detect common phishing indicators
- Generate a risk score from 0 to 100
- Show low, medium, or high risk labels
- Highlight reasons behind the result
- Responsive security-themed interface

## Tech Stack

- HTML
- CSS
- JavaScript

## How It Works

The JavaScript analyzer checks email text for common phishing signals such as:

- Urgent or threatening words
- Requests for passwords or credentials
- Banking and payment-related terms
- Shortened URLs
- Suspicious link patterns

Each detected indicator adds points to the final risk score.

## How to Run Locally

1. Download or clone this repository.
2. Open the folder.
3. Double-click `index.html`.
4. The project will open in your browser.

No backend, database, or installation is required.

## How to Deploy on GitHub Pages

1. Create a new GitHub repository.
2. Upload these files:
   - `index.html`
   - `style.css`
   - `script.js`
   - `README.md`
3. Go to your repository on GitHub.
4. Click **Settings**.
5. Click **Pages** in the left sidebar.
6. Under **Build and deployment**, choose:
   - Source: **Deploy from a branch**
   - Branch: **main**
   - Folder: **/root**
7. Click **Save**.
8. GitHub will generate a live website link for your project.

Your project URL will look like:

```txt
https://your-username.github.io/phishing-detection-demo/
```

## Portfolio Description

Phishing Detection Demo is a browser-based cybersecurity project that analyzes email content for common phishing indicators and generates a simple risk score. It demonstrates frontend development, security awareness, rule-based analysis, and user-focused interface design.

## Important Note

This is an educational demo. It is not a replacement for real email security tools, machine learning-based phishing detection, or professional security analysis.
