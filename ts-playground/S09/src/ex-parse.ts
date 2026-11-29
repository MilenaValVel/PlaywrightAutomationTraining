const text = `
{
  "orderId": "ORD-98412",
  "createdAt": "2026-11-23T09:40:00Z",
  "isPaid": true,
  "title": "Valid Title",
  "customer": {
    "id": 1042,
    "name": "Elena Petrova",
    "email": "elena.petrova@example.com",
    "shippingAddress": {
      "street": "Vitosha Blvd 45",
      "city": "Sofia",
      "postalCode": "1000",
      "country": "Bulgaria"
    }
  },
  "items": [
    {
      "sku": "KB-MECH-01",
      "title": "Wireless Mechanical Keyboard",
      "quantity": 1,
      "unitPrice": 89.99
    },
    {
      "sku": "MS-ERGO-04",
      "title": "Ergonomic Wireless Mouse",
      "quantity": 2,
      "unitPrice": 34.50
    }
  ],
  "totals": {
    "subtotal": 158.99,
    "tax": 31.80,
    "shipping": 0.00,
    "total": 190.79,
    "currency": "EUR"
  },
  "notes": null
}
`
console.log("Staring Parse Text:")
console.log(`Text to parse is: ${text}`)

parseText(text);

console.log(`Text parsing finish.`)

function parseText(text: string) {
    try {
        const data = JSON.parse(text);
        console.log(data.title);
    } catch (error) {
        if (error instanceof SyntaxError) {
            console.error(`Invalid JSON: ${error.message}. 
                Call Stack: ${error.stack}
                Cause: ${error.cause}`);
        } else {
            throw error;          // not ours: rethrow
        }
    } finally {
        console.log('Parsing finished');
    }
}