<div align="center">
<h1>Lis Pendens  Web Application </h1>
<h6><i>Enjoy your Lis Pendens. (LP) web application</i></h6>
<hr />
</div>

# Lis Pendes
This is a platform that will provide access to the legal status of landed property/ies in Anambra State, Nigeria for interested buyers to have sufficient information on the legal standing of property/ies they have interest in purchasing or/and renting.

## Table of Contents

- [Overview](#overview)
    - [Features](#features)
    - [Screenshot](#screenshot)
- [The Process](#the-process)
    - [Technology Used](#technology-used)
    - [Testing Approach](#testing-approach)
    - [API and Backend Communication](#api-and-backend-communication)
- [Application Architecture](#application-architecture)
    - [Folder Structure](#folder-structure)
- [Integration](#integration)
- [Collaboration](#collaboration)
    - [Prerequisites](#prerequisites)
    - [Installation Guide](#installation-guide)

## Overview

### Features
Users should be able to: 
- Lookup property information on landing page without signing in.
- Sign up or Sign in on landing page.
- Search property using property title, registered title number, survey plan number, name of owner of property or location/address of property(no., street, LGA, city).
- Access analytics about user activity on platform
### Screenshot
![](./src/assets/images/home-page-screenshot.png)

## The Process

### Technologies Used
 + [JavaScript](https://javascript.info/) 
 + [Vite ](https://vitejs.dev/guide/) 
 + [React Hook-form](https://react-hook-form.com/) 
 + [React Tanstack Table](https://tanstack.com/table/v8/docs/adapters/react-table) 
 + [TailwindCss](https://tailwindcss.com/) 


## Application Architecture

### Folder Structure
> Note: update in progress...
```
├── node_modules (.gitignore)
├── public
├── src
│   ├── assets
│   │   ├── icons
│   │   │   ├── favicon.png
│   │   │   ├── gavel-icon.png
│   │   │   └── house-icon.png
│   │   ├── images 
│   │   │   └── landing-pg-img.png
│   ├── components
│   │   ├── Button.jsx
│   │   ├── LinkButton.jsx
│   │   ├── Navbar.jsx
│   │   ├── __tests__
│   │   │   └── Navbar.test.js
│   │   ├── Heading.jsx
│   │   ├── HomeImg.jsx
│   │   ├── Icons.jsx
│   │   ├── SearchFilterCard.jsx
│   │   ├── SearchPropsImg.jsx
│   │   ├── Subheading.jsx
│   ├── pages
│   │   ├── Home.jsx
│   │   └── Search.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   ├── main.jsx
├── .eslintrc.cjs
├── .gitignore
├── README.md
├── index.html
├── package-lock.json
├── package.json
├── postcss.config.js
├── tailwind.config.js
└── vite.config.js
```
## Integration
This web application can run on any device with a web browser.

## Collaboration

# How to Contribute

1. Clone the repository 
$ git clone [https://github.com/olatunde1998/lis-pendes](https://github.com/olatunde1998/lis-pendes)

2. Change directory into the cloned folder and run the setup script cd `lis-pendes`

3. Open your terminal and type this command  `npm install` to add the react dependency to the app in the development mode.

4. Then after the installation of the  dependency type this command  `npm run dev` to run the app in your local environment 

5. Copy this link [http://localhost:5173/](http://localhost:5173/) and paste it to your web browser(Chrome, safari, mozilla firefox et.c) to view it.


### General Setup
> **NOTE:**
Vite is the build tool used.

To run locally:
- Make sure you have node installed.
- Clone the project.
- `npm run dev`
- Click link to launch in browser.

# Deployment
Vercel was used to deploy the app. 
 + [Vercel](https://vercel.com/dashboard)

# License
Edge Innovative Tech - Copyright (c) 2024 - Present, LIS-PENDENS/  Storage Service.

# Author
Yusuf Muhammad (Frontend Developer) || Stephany Ikebudu (Frontend Developer)
