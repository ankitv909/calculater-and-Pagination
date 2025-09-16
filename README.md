# 📟 calculater (React + TypeScript)

This project is a **React + TypeScript** application that solves two coding problems with a simple UI and navigation.

---

## 🧮 Problem 1 – Calculator Component

### 📋 Problem Description
Build a calculator UI that:

- Accepts **two numeric inputs**
- Displays the **currently selected operator** (`+`, `-`, `*`, `/`)
- Provides buttons for each operation
- Shows the **result only after clicking an operation**
- Keeps a count of **total operations performed** (across resets)
- Provides a **Reset** button that clears inputs and result but **does not reset the counter**

**Automated Test Requirements:**  
Must include `data-testid` attributes:

- `app-input1`, `app-input2`
- `selected-operator`
- `addButton`, `subtractButton`, `multiplyButton`, `divideButton`
- `result`
- `total-operations`
- `resetButton`

### 💡 Solution
Implemented using **React functional components + hooks**:

- `useState` manages inputs, operator, result, and operation count
- Result is conditionally rendered (hidden until first operation)
- Reset clears inputs and result but keeps total operation count
- Styled with a card layout, responsive and minimal

**UI Preview:**

![img.png](img.png)
---

## 📑 Problem 2 – Generator Pagination

### 📋 Problem Description
Create a function `createPaginator(items, pageSize)` that yields **pages** of the array `items`, where each page has exactly `pageSize` elements.

Example:
```ts
items = [1, 2, 3, 4, 5, 6]
pageSize = 2

// Yields:
[1, 2]
[3, 4]
[5, 6]
