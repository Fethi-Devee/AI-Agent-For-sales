// src/controllers/fb.controller.js
import fbService from '../services/fb.service.js';
import http from '../helpers/http.js';

const startLogin = async (req, res) => {
    const loginUrl = fbService.getLoginUrl(req.user.id);
    return http.success(res, { url: loginUrl });
};

const handleCallback = async (req, res) => {
    const { code, state } = req.query;

    const result = await fbService.processCallback(code, state);
    return http.success(res, result);
};

const listPages = async (req, res) => {
    const pages = await fbService.getUserPages(req.user.id);
    return http.success(res, pages);
};

const connectPage = async (req, res) => {
    const { pageId } = req.body;

    const data = await fbService.connectPage(req.user.id, pageId);
    return http.success(res, data);
};

export default {
    startLogin,
    handleCallback,
    listPages,
    connectPage
};
