#!/usr/bin/env python3
"""
Backend API Testing for Muriel Rações
Tests all the main API endpoints as requested
"""

import requests
import json
import sys
from typing import Dict, Any

# Use the production URL from frontend/.env
BASE_URL = "https://murielracoes.preview.emergentagent.com/api"

class APITester:
    def __init__(self):
        self.base_url = BASE_URL
        self.session = requests.Session()
        self.test_results = []
        self.created_product_id = None
        
    def log_test(self, test_name: str, success: bool, details: str = ""):
        """Log test results"""
        status = "✅ PASS" if success else "❌ FAIL"
        print(f"{status} {test_name}")
        if details:
            print(f"   Details: {details}")
        self.test_results.append({
            "test": test_name,
            "success": success,
            "details": details
        })
        
    def test_welcome_endpoint(self):
        """Test GET /api/ - Welcome message"""
        try:
            response = self.session.get(f"{self.base_url}/")
            if response.status_code == 200:
                data = response.json()
                if "message" in data and "Muriel Rações" in data["message"]:
                    self.log_test("GET /api/ - Welcome message", True, f"Response: {data}")
                else:
                    self.log_test("GET /api/ - Welcome message", False, f"Unexpected response: {data}")
            else:
                self.log_test("GET /api/ - Welcome message", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/ - Welcome message", False, f"Exception: {str(e)}")
    
    def test_admin_login_success(self):
        """Test POST /api/admin/login with correct credentials"""
        try:
            login_data = {
                "username": "admin",
                "password": "muriel2024"
            }
            response = self.session.post(f"{self.base_url}/admin/login", json=login_data)
            if response.status_code == 200:
                data = response.json()
                if data.get("success") == True and "token" in data:
                    self.log_test("POST /api/admin/login - Success", True, f"Token received: {data.get('token')[:20]}...")
                else:
                    self.log_test("POST /api/admin/login - Success", False, f"Unexpected response: {data}")
            else:
                self.log_test("POST /api/admin/login - Success", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("POST /api/admin/login - Success", False, f"Exception: {str(e)}")
    
    def test_admin_login_failure(self):
        """Test POST /api/admin/login with wrong credentials"""
        try:
            login_data = {
                "username": "admin",
                "password": "senhaerrada"
            }
            response = self.session.post(f"{self.base_url}/admin/login", json=login_data)
            if response.status_code == 401:
                self.log_test("POST /api/admin/login - Wrong credentials", True, "Correctly returned 401 Unauthorized")
            else:
                self.log_test("POST /api/admin/login - Wrong credentials", False, f"Expected 401, got {response.status_code}: {response.text}")
        except Exception as e:
            self.log_test("POST /api/admin/login - Wrong credentials", False, f"Exception: {str(e)}")
    
    def test_get_products_empty(self):
        """Test GET /api/products - Should work even if empty"""
        try:
            response = self.session.get(f"{self.base_url}/products")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    self.log_test("GET /api/products - Initial list", True, f"Found {len(data)} products")
                else:
                    self.log_test("GET /api/products - Initial list", False, f"Expected list, got: {type(data)}")
            else:
                self.log_test("GET /api/products - Initial list", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/products - Initial list", False, f"Exception: {str(e)}")
    
    def test_create_product(self):
        """Test POST /api/products - Create a product"""
        try:
            product_data = {
                "name": "Golden Formula Adultos",
                "brand": "Premier",
                "weight": "15kg",
                "price": 189.90,
                "originalPrice": 219.90,
                "category": "cachorro",
                "badge": "Mais Vendido",
                "image": "https://example.com/image.jpg"
            }
            response = self.session.post(f"{self.base_url}/products", json=product_data)
            if response.status_code == 200:
                data = response.json()
                if "id" in data and data.get("name") == product_data["name"]:
                    self.created_product_id = data["id"]
                    self.log_test("POST /api/products - Create product", True, f"Product created with ID: {self.created_product_id}")
                else:
                    self.log_test("POST /api/products - Create product", False, f"Unexpected response: {data}")
            else:
                self.log_test("POST /api/products - Create product", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("POST /api/products - Create product", False, f"Exception: {str(e)}")
    
    def test_get_products_with_data(self):
        """Test GET /api/products - Verify product was created"""
        try:
            response = self.session.get(f"{self.base_url}/products")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list) and len(data) > 0:
                    found_product = any(p.get("id") == self.created_product_id for p in data)
                    if found_product:
                        self.log_test("GET /api/products - Verify creation", True, f"Product found in list of {len(data)} products")
                    else:
                        self.log_test("GET /api/products - Verify creation", False, f"Created product not found in list")
                else:
                    self.log_test("GET /api/products - Verify creation", False, f"Expected non-empty list, got: {data}")
            else:
                self.log_test("GET /api/products - Verify creation", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/products - Verify creation", False, f"Exception: {str(e)}")
    
    def test_update_product(self):
        """Test PUT /api/products/{id} - Update the product"""
        if not self.created_product_id:
            self.log_test("PUT /api/products/{id} - Update product", False, "No product ID available for update")
            return
            
        try:
            update_data = {
                "name": "Golden Formula Adultos",
                "brand": "Premier",
                "weight": "15kg",
                "price": 199.90,  # Changed price
                "originalPrice": 219.90,
                "category": "cachorro",
                "badge": "Mais Vendido",
                "image": "https://example.com/image.jpg"
            }
            response = self.session.put(f"{self.base_url}/products/{self.created_product_id}", json=update_data)
            if response.status_code == 200:
                data = response.json()
                if data.get("price") == 199.90:
                    self.log_test("PUT /api/products/{id} - Update product", True, f"Price updated to {data.get('price')}")
                else:
                    self.log_test("PUT /api/products/{id} - Update product", False, f"Price not updated correctly: {data}")
            else:
                self.log_test("PUT /api/products/{id} - Update product", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("PUT /api/products/{id} - Update product", False, f"Exception: {str(e)}")
    
    def test_delete_product(self):
        """Test DELETE /api/products/{id} - Delete the product"""
        if not self.created_product_id:
            self.log_test("DELETE /api/products/{id} - Delete product", False, "No product ID available for deletion")
            return
            
        try:
            response = self.session.delete(f"{self.base_url}/products/{self.created_product_id}")
            if response.status_code == 200:
                data = response.json()
                if data.get("success") == True:
                    self.log_test("DELETE /api/products/{id} - Delete product", True, "Product deleted successfully")
                else:
                    self.log_test("DELETE /api/products/{id} - Delete product", False, f"Unexpected response: {data}")
            else:
                self.log_test("DELETE /api/products/{id} - Delete product", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("DELETE /api/products/{id} - Delete product", False, f"Exception: {str(e)}")
    
    def test_get_products_after_delete(self):
        """Test GET /api/products - Verify product was deleted"""
        try:
            response = self.session.get(f"{self.base_url}/products")
            if response.status_code == 200:
                data = response.json()
                if isinstance(data, list):
                    found_product = any(p.get("id") == self.created_product_id for p in data)
                    if not found_product:
                        self.log_test("GET /api/products - Verify deletion", True, f"Product successfully removed from list")
                    else:
                        self.log_test("GET /api/products - Verify deletion", False, f"Product still found in list after deletion")
                else:
                    self.log_test("GET /api/products - Verify deletion", False, f"Expected list, got: {type(data)}")
            else:
                self.log_test("GET /api/products - Verify deletion", False, f"Status: {response.status_code}, Response: {response.text}")
        except Exception as e:
            self.log_test("GET /api/products - Verify deletion", False, f"Exception: {str(e)}")
    
    def run_all_tests(self):
        """Run all tests in sequence"""
        print(f"🧪 Starting API tests for Muriel Rações Backend")
        print(f"🌐 Base URL: {self.base_url}")
        print("=" * 60)
        
        # Run tests in order
        self.test_welcome_endpoint()
        self.test_admin_login_success()
        self.test_admin_login_failure()
        self.test_get_products_empty()
        self.test_create_product()
        self.test_get_products_with_data()
        self.test_update_product()
        self.test_delete_product()
        self.test_get_products_after_delete()
        
        # Summary
        print("\n" + "=" * 60)
        print("📊 TEST SUMMARY")
        print("=" * 60)
        
        passed = sum(1 for result in self.test_results if result["success"])
        total = len(self.test_results)
        
        print(f"Total Tests: {total}")
        print(f"Passed: {passed}")
        print(f"Failed: {total - passed}")
        print(f"Success Rate: {(passed/total)*100:.1f}%")
        
        if total - passed > 0:
            print("\n❌ FAILED TESTS:")
            for result in self.test_results:
                if not result["success"]:
                    print(f"  - {result['test']}: {result['details']}")
        
        return passed == total

if __name__ == "__main__":
    tester = APITester()
    success = tester.run_all_tests()
    sys.exit(0 if success else 1)