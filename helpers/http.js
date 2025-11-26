// src/helpers/http.js
export default {
    success(res, data, status = 200) {
        return res.status(status).json({
            status: "success",
            data
        });
    },
    error(res, message = "Error", status = 400) {
        return res.status(status).json({
            status: "error",
            message
        });
    }
};
