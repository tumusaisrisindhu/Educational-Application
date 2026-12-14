// CONCEPT: Array.map()
// Convert the three fictional usernames into initial account records.
export const demoUsers = ['student1', 'student2', 'admin'].map((username) => ({
  id: username,
  username,
  email: username + '@example.com',
  role: username === 'admin' ? 'admin' : 'student',
  password: username === 'admin' ? 'Admin@123' : 'Student@123',
}))

// CONCEPT: Named Export
// Make the starter receipt available to the learning provider's initializer.
export const starterOrders = [
  {
    id: 'LH-DEMO-001',
    userId: 'student1',
    date: '2026-01-01T12:00:00Z',
    status: 'Successful',
    items: [
      { id: 'html', title: 'HTML', price: 299 },
      { id: 'css', title: 'CSS', price: 399 },
    ],
  },
]
