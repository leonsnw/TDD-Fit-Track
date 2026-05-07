import request from 'supertest';
import { describe, it, expect } from 'vitest';
import app from '../../../app.js';

describe('App Routes', () => {
  it('deve renderizar a página inicial com status 200', async () => {
    const response = await request(app).get('/');

    expect(response.status).toBe(200);
    expect(response.text).toContain('FitTrack');
    expect(response.text).toContain('Bem-vindo ao FitTrack');
  });

  it('deve retornar status 404 para rota inexistente', async () => {
    const response = await request(app).get('/rota-inexistente');

    expect(response.status).toBe(404);
    expect(response.text).toContain('Página não encontrada');
  });
});
