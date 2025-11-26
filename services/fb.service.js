// src/services/fb.service.js
import qs from 'qs';
import crypto from 'crypto';
import axios from 'axios';

import facebookAPI from '../integrations/facebook.api.js';
import Page from '../models/Page.js';
import User from '../models/User.js';

const FB_APP_ID = process.env.FB_APP_ID;
const FB_APP_SECRET = process.env.FB_APP_SECRET;
const FB_REDIRECT_URI = process.env.FB_REDIRECT_URI;

// State tokens (avoid DB in dev)
const stateStore = {};

function generateState(userId) {
    const state = crypto.randomBytes(16).toString('hex');
    stateStore[state] = userId;
    return state;
}

function getLoginUrl(userId) {
    const state = generateState(userId);

    const params = qs.stringify({
        client_id: FB_APP_ID,
        redirect_uri: FB_REDIRECT_URI,
        scope: 'pages_show_list,pages_messaging,pages_read_engagement,pages_manage_metadata',
        response_type: 'code',
        state
    });

    return `https://www.facebook.com/v20.0/dialog/oauth?${params}`;
}

async function processCallback(code, state) {
    const userId = stateStore[state];
    if (!userId) throw new Error("Invalid OAuth state");

    // 1) Exchange code → access token
    const tokenResponse = await axios.get('https://graph.facebook.com/v20.0/oauth/access_token', {
        params: {
            client_id: FB_APP_ID,
            client_secret: FB_APP_SECRET,
            redirect_uri: FB_REDIRECT_URI,
            code
        }
    });

    const userAccessToken = tokenResponse.data.access_token;

    // Save user token
    await User.findByIdAndUpdate(userId, { fbUserToken: userAccessToken });

    return { message: "FB Connected", userAccessToken };
}

async function getUserPages(userId) {
    const user = await User.findById(userId);
    if (!user?.fbUserToken) throw new Error("User not connected to Facebook");

    const pages = await facebookAPI.getUserPages(user.fbUserToken);
    return pages;
}

async function connectPage(userId, pageId) {
    const user = await User.findById(userId);
    if (!user?.fbUserToken) throw new Error("User not connected to FB");

    const pages = await facebookAPI.getUserPages(user.fbUserToken);
    const page = pages.find(p => p.id === pageId);

    if (!page) throw new Error("Invalid page selected");

    // Subscribe webhook
    await facebookAPI.subscribeToWebhook(page.access_token, page.id);

    // Store page token
    await Page.findOneAndUpdate(
        { pageId },
        {
            pageId,
            owner: userId,
            pageName: page.name,
            accessToken: page.access_token
        },
        { upsert: true }
    );

    return { message: "Page connected", page };
}

export default {
    getLoginUrl,
    processCallback,
    getUserPages,
    connectPage
};
