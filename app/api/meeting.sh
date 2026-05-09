#!/bin/bash

API_SECRET="your_api_secret_here"
API_URL="https://yourdomain.com/api/v1/meeting"

curl $API_URL \
    --header "authorization: $API_SECRET" \
    --header "Content-Type: application/json" \
    --request POST
