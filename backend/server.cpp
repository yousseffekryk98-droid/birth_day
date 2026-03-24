#include <iostream>
#include <string>
#include <ctime>
#include "httplib.h"

int main() {
    httplib::Server svr;

    // API endpoint to get birthday message
    svr.Post("/api/message", [](const httplib::Request& req, httplib::Response& res) {
        res.set_header("Content-Type", "application/json");
        res.set_header("Access-Control-Allow-Origin", "*");
        res.status = 200;
        res.set_content(R"({
            "message": "Happy Birthday Oji! 🎉",
            "timestamp": ")" + std::to_string(std::time(nullptr)) + R"(",
            "wishes": [
                "May all your dreams come true!",
                "Celebrate with those you love!",
                "You deserve all the happiness!"
            ]
        })", "application/json");
    });

    // CORS preflight
    svr.Options("/api/*", [](const httplib::Request& req, httplib::Response& res) {
        res.set_header("Access-Control-Allow-Origin", "*");
        res.set_header("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        res.set_header("Access-Control-Allow-Headers", "Content-Type");
        res.status = 200;
    });

    // Health check
    svr.Get("/api/health", [](const httplib::Request& req, httplib::Response& res) {
        res.set_header("Content-Type", "application/json");
        res.set_header("Access-Control-Allow-Origin", "*");
        res.status = 200;
        res.set_content(R"({"status": "ok", "server": "C++ Birthday Server"})", "application/json");
    });

    std::cout << "🎉 Birthday Server running on http://localhost:8000" << std::endl;
    std::cout << "APIs:" << std::endl;
    std::cout << "  POST /api/message - Get birthday message" << std::endl;
    std::cout << "  GET  /api/health  - Server health check" << std::endl;

    svr.listen("localhost", 8000);

    return 0;
}
