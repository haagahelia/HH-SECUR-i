
# Use an official Node.js 22 image based on Alpine Linux for the build stage
FROM node:22-alpine AS build

# Set the working directory inside the container
WORKDIR /app

# Copy the package.json and package-lock.json files into the container
COPY package*.json ./

# Install project dependencies using the package-lock.json file
RUN npm ci

# Copy the rest of the frontend application source code into the container
COPY . .

# Define the backend URL as a build-time argument provided by the BuildConfig
ARG VITE_BACKEND_URL

# Set the backend URL as an environment variable for the frontend build
ENV VITE_BACKEND_URL=$VITE_BACKEND_URL

# Check that the backend URL is provided before building the application
RUN test -n "$VITE_BACKEND_URL" || (echo "VITE_BACKEND_URL build-arg missing" && exit 1)

# Build the React application for production
RUN npm run build


# Use a non-root Nginx image to serve the production frontend application
FROM bitnamisecure/nginx:latest

# Copy the generated React build files from the build stage to the Nginx HTML directory
COPY --from=build /app/dist /usr/share/nginx/html/

# Copy the custom Nginx configuration file into the container
COPY --from=build /app/nginx.conf /etc/nginx/conf.d/default.conf

# Set the working directory for the Nginx server
WORKDIR /usr/share/nginx/html/

# Expose port 8080 for incoming HTTP traffic
EXPOSE 8080
