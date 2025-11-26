export default function errorMiddleware(err, req, res, next) {
    console.error("❌ Error:", err.message);

    res.status(500).json({
        status: "error",
        message: err.message || "Server Error"
    });
}
