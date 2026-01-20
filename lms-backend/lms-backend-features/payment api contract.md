## Payments API – Contract Documentation

- **Base URL**: `{{base_url}}/api`
- **Auth**: Bearer token (`Authorization: Bearer {{access_token}}`) required where noted.

---

### Create Payment
- **Name**: Create Payment
- **Method/Path**: POST `/payments`
- **Headers**:
  - `Content-Type: application/json`
  - `Authorization: Bearer <token>`
- **Request Body (JSON)**:
```json
{
  "amount": 99.99,
  "currency": "USD",
  "courseId": "cmhrd03zx0002aoc5l7ibxx85",
  "gateway": "STRIPE",
  "metadata": {
    "customerName": "John Doe",
    "customerEmail": "john@example.com",
    "productName": "Full Stack Web Development Course",
    "productDescription": "Learn to build modern web applications",
    "successUrl": "http://localhost:3000/payment/success?session_id={CHECKOUT_SESSION_ID}",
    "cancelUrl": "http://localhost:3000/payment/cancel",
    "useCheckout": true
  }
}
```
- **Success Response (201/200)**:
```json
{
  "success": true,
  "message": "Payment created successfully",
  "data": {
    "id": "cmi153htz00049ay4u7mqiop0",
    "userId": "cmi14x0lm00009ay41jruqpi5",
    "courseId": "cmhrd03zx0002aoc5l7ibxx85",
    "amount": 99.99,
    "currency": "USD",
    "status": "PENDING",
    "gateway": "STRIPE",
    "transactionId": "cs_test_...",
    "metadata": { "...": "..." },
    "refundAmount": 0,
    "refundedAt": null,
    "createdAt": "2025-11-16T03:11:59.432Z",
    "updatedAt": "2025-11-16T03:11:59.432Z",
    "gatewayResponse": {
      "success": true,
      "status": "PENDING",
      "transactionId": "cs_test_...",
      "amount": 99.99,
      "currency": "USD",
      "message": "Checkout session created successfully",
      "paymentUrl": "https://checkout.stripe.com/c/pay/cs_test_...",
      "gatewayData": {
        "sessionId": "cs_test_...",
        "checkoutUrl": "https://checkout.stripe.com/c/pay/cs_test_...",
        "paymentIntentId": null
      }
    }
  }
}
```

---

### Verify Payment
- **Name**: Verify Payment
- **Method/Path**: POST `/payments/verify`
- **Headers**:
  - `Content-Type: application/json`
- **Request Body (JSON)**:
```json
{ "transactionId": "cs_test_..." }
```
- **Success Response (200)**:
```json
{
  "success": true,
  "message": "Payment verified successfully",
  "data": {
    "payment": {
      "id": "cmi15a0q000069ay4nr34b6dw",
      "userId": "cmi14x0lm00009ay41jruqpi5",
      "courseId": "cmhrd03zx0002aoc5l7ibxx85",
      "amount": 99.99,
      "currency": "USD",
      "status": "SUCCESS",
      "gateway": "STRIPE",
      "transactionId": "cs_test_...",
      "metadata": { "...": "..." },
      "refundAmount": 0,
      "refundedAt": null,
      "createdAt": "2025-11-16T03:17:03.850Z",
      "updatedAt": "2025-11-16T03:17:03.850Z",
      "user": { "id": "cmi14x0...", "firstName": "Jane", "lastName": "Doe", "email": "student@example7.com" },
      "course": { "id": "cmhrd03...", "title": "Full Stack Web Development" }
    },
    "verification": {
      "success": true,
      "status": "SUCCESS",
      "transactionId": "cs_test_...",
      "amount": 99.99,
      "currency": "USD",
      "message": "Payment status: paid",
      "gatewayData": {
        "status": "paid",
        "sessionId": "cs_test_...",
        "paymentIntentId": "pi_3STwUsRhU4VBsVtD1R7YQRbh"
      }
    }
  }
}
```

---

### Refund Payment
- **Name**: Refund Payment
- **Method/Path**: POST `/payments/refund`
- **Headers**:
  - `Content-Type: application/json`
- **Request Body (JSON)**:
```json
{
  "transactionId": "cs_test_...",
  "amount": 50.0
}
```
- **Success Response (200)**:
```json
{
  "success": true,
  "message": "Refund processed successfully",
  "data": {
    "payment": {
      "id": "clpayment001",
      "userId": "cmi14x0lm00009ay41jruqpi5",
      "amount": 99.99,
      "status": "REFUNDED",
      "refundAmount": 50.0,
      "refundedAt": "2024-01-01T12:00:00.000Z"
    },
    "refund": {
      "success": true,
      "status": "REFUNDED",
      "transactionId": "re_1234567890",
      "amount": 50.0
    }
  }
}
```

---

### Get Payment by ID
- **Name**: Get Payment by ID
- **Method/Path**: GET `/payments/:id`
- **Params**:
  - `id` – Payment ID
- **Success Response (200)**:
```json
{
  "success": true,
  "message": "Payment retrieved successfully",
  "data": {
    "id": "clpayment001",
    "userId": "cmi14x0lm00009ay41jruqpi5",
    "courseId": "cmhrd03zx0002aoc5l7ibxx85",
    "amount": 99.99,
    "currency": "USD",
    "status": "SUCCESS",
    "gateway": "STRIPE",
    "transactionId": "cs_test_...",
    "user": { "id": "cmi14x0...", "firstName": "John", "lastName": "Doe", "email": "john@example.com" },
    "course": { "id": "cmhrd03...", "title": "Full Stack Web Development" },
    "createdAt": "2024-01-01T00:00:00.000Z",
    "updatedAt": "2024-01-01T00:00:00.000Z"
  }
}
```

---

### Get Payment by Transaction ID
- **Name**: Get Payment by Transaction ID
- **Method/Path**: GET `/payments/transaction/:transactionId`
- **Params**:
  - `transactionId` – Gateway transaction/session ID (e.g., Stripe Checkout Session ID)
- **Success Response (200)**:
```json
{
  "success": true,
  "message": "Payment retrieved successfully",
  "data": { "... same shape as Get Payment by ID ..." }
}
```

---

### Get User Payments
- **Name**: Get User Payments
- **Method/Path**: GET `/payments/user/:userId`
- **Params**:
  - `userId` – User ID
- **Success Response (200)**:
```json
{
  "success": true,
  "message": "User payments retrieved successfully",
  "data": [
    {
      "id": "clpayment001",
      "userId": "cmi14x0lm00009ay41jruqpi5",
      "courseId": "cmhrd03zx0002aoc5l7ibxx85",
      "amount": 99.99,
      "currency": "USD",
      "status": "SUCCESS",
      "gateway": "STRIPE",
      "transactionId": "cs_test_...",
      "course": { "id": "cmhrd03...", "title": "Full Stack Web Development" },
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ]
}
```

---

### Notes
- `status` lifecycle: PENDING → SUCCESS (or FAILED/REFUNDED).
- For Stripe Checkout, `transactionId` is the Checkout Session ID (`cs_test_...`).
*** End Patch 



