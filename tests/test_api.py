# API Endpoint Tests

# This file contains tests for the API endpoints.
# Implement the actual tests below.

import requests


def test_get_endpoint():
    response = requests.get('http://example.com/api/endpoint')
    assert response.status_code == 200


def test_post_endpoint():
    payload = {'key': 'value'}
    response = requests.post('http://example.com/api/endpoint', json=payload)
    assert response.status_code == 201
