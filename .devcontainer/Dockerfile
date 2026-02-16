FROM node:20-bullseye

# Install system dependencies for React Native development
RUN apt-get update && export DEBIAN_FRONTEND=noninteractive \
    && apt-get install -y \
    build-essential \
    git \
    curl \
    wget \
    python3 \
    python3-pip \
    openjdk-17-jdk \
    ruby-full \
    ruby-dev \
    libffi-dev \
    libssl-dev \
    libx11-dev \
    libxkbfile-dev \
    libsecret-1-dev \
    libgconf-2-4 \
    libnss3-dev \
    libatk-bridge2.0-dev \
    libdrm2 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    libgbm1 \
    libxss1 \
    libasound2 \
    && rm -rf /var/lib/apt/lists/*

# Set Java environment variables
ENV JAVA_HOME=/usr/lib/jvm/java-17-openjdk-amd64
ENV PATH=$PATH:$JAVA_HOME/bin

# Install Bun
RUN curl -fsSL https://bun.sh/install | bash
ENV BUN_INSTALL="$HOME/.bun"
ENV PATH="$BUN_INSTALL/bin:$PATH"

# Install Expo CLI
RUN npm install -g @expo/cli

# Install Ruby gems for CocoaPods (iOS development)
RUN gem install cocoapods

# Set working directory
WORKDIR /workspaces/embedai

# Configure git
RUN git config --global core.autocrlf input

# Create node user with appropriate permissions
RUN groupadd -r node && useradd -r -g node -d /workspaces/embedai -s /bin/bash node
RUN chown -R node:node /workspaces/embedai
USER node

# Install project dependencies
COPY --chown=node:node package*.json ./
COPY --chown=node:node bun.lock ./
RUN bun install

# Copy the rest of the project
COPY --chown=node:node . .

# Build the project
RUN bun run build

# Expose ports for development
EXPOSE 8080 19006 19000 19001 19002

# Set the default command
CMD ["npm", "run", "dev"]
