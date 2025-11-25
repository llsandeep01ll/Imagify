<img width="1824" height="866" alt="Screenshot 2025-11-25 195220" src="https://github.com/user-attachments/assets/0f342aee-a9ae-455c-bb55-a5ccb6916347" /># Imagify


## Description
Imagify is an AI-powered image generation SaaS web application built with the MERN stack. It uses the Clipdrop API to generate high-quality images and includes a secure login/signup system.

--

## Features
- AI-based image generation using the Clipdrop API.
- User authentication system with login and signup functionality.
- Clean and modern user interface.

##  Working Model (Screenshots)
###  Homepage
![Homepage](https://github.com/user-attachments/assets/15178a26-68f9-4fca-a920-495fef0adf54)
### Login Page
![Login Page](https://github.com/user-attachments/assets/47288493-9590-4299-8c22-acc1c5f991be)
###  Image Generator Interface
![Generator](https://github.com/user-attachments/assets/e3bcb488-0e4f-4485-8152-d445fa281c1d)
###  Prompt
![Prompt](https://github.com/user-attachments/assets/e40f48c4-7a02-40aa-9d23-dc801e113c2c)
###  Generated Output Preview
![Output](https://github.com/user-attachments/assets/0c46d27c-6a21-4456-a199-d9627c216ed3)
###  Workflow
![Workflow1](https://github.com/user-attachments/assets/38be8074-a45c-4912-9a42-990844773409)
![Workflow2](https://github.com/user-attachments/assets/ac06b6a4-7190-408d-956a-d78a5b9b06b4)

---

## Installation Instructions

1. Clone the repository:
```bash
git clone https://github.com/llsandeep01ll/Imagify.git
```

2. Navigate to the project directory:
```bash
cd Imagify
```

### Server Setup

3. Navigate to the server folder:
```bash
cd server
```

4. Install dependencies:
```bash
npm install
```

5. Configure environment variables:
   Create a `.env` file in the `server` folder and add the following:
   ```env
   MONGODB_URI=<your-mongodb-connection-string>
   JWT_SECRET=<your-jwt-secret>
   CLIPDROP_API=<your-clipdrop-api-key>
   ```

6. Start the server:
```bash
npm run server
```

### Client Setup

7. Navigate to the client folder:
```bash
cd client
```

8. Install dependencies:
```bash
npm install
```

9. Configure environment variables:
   Create a `.env` file in the `client` folder and add the following:
   ```env
   VITE_BACKEND_URL=<url-for-server-side>
   ```

10. Start the client:
```bash
npm run dev
```

---

## Commands Summary

### Server Commands
- **Install dependencies:** `npm install`
- **Run the server:** `npm run server`

### Client Commands
- **Install dependencies:** `npm install`
- **Run the client:** `npm run dev`

---

## Environment Variables Summary

### Server Folder
- `MONGODB_URI`: MongoDB connection string.
- `JWT_SECRET`: Secret key for JSON Web Token.
- `CLIPDROP_API`: API key for the Clipdrop API.

### Client Folder
- `VITE_BACKEND_URL`: URL of the server application.

---

Feel free to reach out for further assistance or feature suggestions!
