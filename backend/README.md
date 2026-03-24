# Birthday Server Setup (C++)

To use the C++ backend, you'll need:

## Prerequisites
- CMake 3.10 or higher
- A C++ compiler (MSVC, GCC, or Clang)
- cpp-httplib (header-only library)

## Setup Instructions

### 1. Download cpp-httplib
Download the httplib.h header file from: https://github.com/yhirose/cpp-httplib/releases

Place it in the `include/` directory:
```
backend/include/httplib.h
```

### 2. Build the Server
```bash
cd backend
mkdir build
cd build
cmake ..
cmake --build . --config Release
```

### 3. Run the Server
On Windows:
```bash
./Release/birthday_server.exe
```

On Linux/Mac:
```bash
./birthday_server
```

The server will run on `http://localhost:8000`

## API Endpoints

- `POST /api/message` - Get birthday wishes
- `GET /api/health` - Check server status

## Note
For development, you can skip the C++ backend and just use the React frontend on its own. The frontend works independently!
