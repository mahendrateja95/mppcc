#!/bin/sh

# Docker entrypoint script for environment-specific configuration

# Function to replace environment variables in built files
replace_env_vars() {
    echo "Configuring environment variables..."
    
    # Define environment variables with defaults
    REACT_APP_API_URL=${REACT_APP_API_URL:-""}
    REACT_APP_ENVIRONMENT=${REACT_APP_ENVIRONMENT:-"production"}
    REACT_APP_ENABLE_VISUAL_EDITS=${REACT_APP_ENABLE_VISUAL_EDITS:-"false"}
    
    # Replace placeholders in the built HTML and JS files
    find /usr/share/nginx/html -type f \( -name "*.html" -o -name "*.js" -o -name "*.css" \) -exec sed -i "
        s|%REACT_APP_API_URL%|$REACT_APP_API_URL|g;
        s|%REACT_APP_ENVIRONMENT%|$REACT_APP_ENVIRONMENT|g;
        s|%REACT_APP_ENABLE_VISUAL_EDITS%|$REACT_APP_ENABLE_VISUAL_EDITS|g;
    " {} \;
    
    echo "Environment configuration completed."
}

# Run environment variable replacement
replace_env_vars

# Execute the main command
exec "$@"


