const request = require('supertest');
const fs = require('fs');
const app = require('./server');

const DB_FILE = './db.json';

beforeEach(() => {
  // Reset db.json before each test
  fs.writeFileSync(DB_FILE, JSON.stringify({
    users: [
      { id: 1, name: 'Alice', roles: [1] },
      { id: 2, name: 'Bob', roles: [2] }
    ],
    roles: [
      { id: 1, name: 'admin' },
      { id: 2, name: 'user' }
    ]
  }, null, 2));
});

describe('GET /users', () => {
  it('should return all users', async () => {
    const res = await request(app).get('/users');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
  });
});

describe('GET /roles', () => {
  it('should return all roles', async () => {
    const res = await request(app).get('/roles');
    expect(res.statusCode).toBe(200);
    expect(res.body.length).toBe(2);
  });
});

describe('PATCH /users/:id/roles', () => {
  it('should update user roles', async () => {
    const res = await request(app)
      .patch('/users/1/roles')
      .send({ roles: [2] });
    expect(res.statusCode).toBe(200);
    expect(res.body.roles).toEqual([2]);
  });

  it('should return 404 for non-existent user', async () => {
    const res = await request(app)
      .patch('/users/999/roles')
      .send({ roles: [1] });
    expect(res.statusCode).toBe(404);
  });
});
