# escape=`
# 7th Sense client image (Windows container, Docker Desktop in "Windows containers" mode):
# the Vite build served by nginx for Windows, which also forwards /api to the Go server.
# Build and run with docker compose from the workspace: see ../docs/docker-setup-guide.md

# ---- Stage 1: build the React app with Node.js for Windows ----
FROM mcr.microsoft.com/windows/servercore:10.0.20348.5873 AS build
SHELL ["powershell", "-NoProfile", "-Command", "$ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue';"]
ARG NODE_VERSION=22.23.5
RUN Invoke-WebRequest "https://nodejs.org/dist/v$env:NODE_VERSION/node-v$env:NODE_VERSION-win-x64.zip" -OutFile C:\node.zip; `
    Expand-Archive C:\node.zip C:\; `
    Rename-Item "C:\node-v$env:NODE_VERSION-win-x64" C:\node; `
    Remove-Item C:\node.zip; `
    [Environment]::SetEnvironmentVariable('Path', $env:Path + ';C:\node', 'Machine')
WORKDIR C:\app
COPY package.json package-lock.json ./
RUN npm.cmd ci; if ($LASTEXITCODE) { exit $LASTEXITCODE }
COPY . .
# VITE_ values are baked into the JS at build time (change them = rebuild the image)
ARG VITE_APP_NAME="7th Sense"
ARG VITE_API_BASE_URL=/api/v1
RUN npm.cmd run build; if ($LASTEXITCODE) { exit $LASTEXITCODE }

# ---- Stage 2: serve the files with nginx for Windows ----
FROM mcr.microsoft.com/windows/servercore:10.0.20348.5873
SHELL ["powershell", "-NoProfile", "-Command", "$ErrorActionPreference = 'Stop'; $ProgressPreference = 'SilentlyContinue';"]
ARG NGINX_VERSION=1.30.8
RUN Invoke-WebRequest "https://nginx.org/download/nginx-$env:NGINX_VERSION.zip" -OutFile C:\nginx.zip; `
    Expand-Archive C:\nginx.zip C:\; `
    Rename-Item "C:\nginx-$env:NGINX_VERSION" C:\nginx; `
    Remove-Item C:\nginx.zip
COPY --from=build C:\app\dist\ C:\nginx\html\
COPY nginx.conf.template start-nginx.ps1 C:\nginx\
# Where nginx forwards /api (the server container); docker-compose.yml can override it
ENV API_UPSTREAM=server:8080
WORKDIR C:\nginx
EXPOSE 80
CMD ["powershell", "-NoProfile", "-File", "C:\\nginx\\start-nginx.ps1"]
