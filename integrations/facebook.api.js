import axios from "axios";
import dotenv from 'dotenv';


const FB_GRAPH_URL = "https://graph.facebook.com/v20.0";

async function sendMessage(pageAccessToken, recipientId, text) {
  const url = `${FB_GRAPH_URL}/me/messages`;

  const payload = {
    messaging_type: "RESPONSE",
    recipient: { id: recipientId },
    message: { text }
  };

  await axios.post(url, payload, {
    params: { access_token: pageAccessToken }
  });
}

async function getUserPages(userAccessToken) {
  const url = `${FB_GRAPH_URL}/me/accounts`;
  const res = await axios.get(url, {
    params: { access_token: userAccessToken }
  });
  return res.data.data;
}

async function subscribeToWebhook(pageAccessToken, pageId) {
  const url = `${FB_GRAPH_URL}/${pageId}/subscribed_apps`;

  await axios.post(
    url,
    { subscribed_fields: ["messages", "messaging_postbacks"] },
    { params: { access_token: pageAccessToken } }
  );
}

export default {
  sendMessage,
  getUserPages,
  subscribeToWebhook
};
