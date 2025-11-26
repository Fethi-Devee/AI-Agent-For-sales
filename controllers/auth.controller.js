// src/controllers/auth.controller.js
import authService from '../services/auth.service.js';
import http from '../helpers/http.js';

const register = async (req, res) => {
    const { email, password } = req.body;
    const result = await authService.register(email, password);
    return http.success(res, result);
};

const login = async (req, res) => {
    const { email, password } = req.body;
    const result = await authService.login(email, password);
    return http.success(res, result);
};

export default { register, login };
