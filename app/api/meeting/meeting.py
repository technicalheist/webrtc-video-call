import requests
import json

API_SECRET = "your_api_secret_here"
API_URL = "https://yourdomain.com/api/v1/meeting"

headers = {
    "authorization": API_SECRET,
    "Content-Type": "application/json",
}

response = requests.post(
    API_URL,
    headers=headers
)

print("Status code:", response.status_code)
data = json.loads(response.text)
print("meeting:", data["meeting"])
