FROM node:20
 
# Set the working directory in the container
WORKDIR /app
 
# Copy the package.json and package-lock.json files
COPY package*.json ./
 
# Install dependencies
RUN npm install -g npm@latest
 
# Copy the rest of the application files
COPY . .
 
# Build the React app
RUN npm run build
 
# Install 'serve' to serve the React app
RUN npm install -g serve
 
# Command to serve the React app
CMD ["serve", "-s", "build"]
 
# Expose port 3000
EXPOSE 3000