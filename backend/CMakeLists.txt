cmake_minimum_required(VERSION 3.10)
project(OjiBirthdayServer)

set(CMAKE_CXX_STANDARD 17)
set(CMAKE_CXX_STANDARD_REQUIRED ON)

# Add cpp-httplib (header-only library)
include_directories(${CMAKE_CURRENT_SOURCE_DIR}/include)

# Create executable
add_executable(birthday_server server.cpp)

# Optional: Link pthread if on Unix/Linux
if(UNIX)
    target_link_libraries(birthday_server pthread)
endif()

# Set output directory
set_target_properties(birthday_server PROPERTIES
    RUNTIME_OUTPUT_DIRECTORY "${CMAKE_BINARY_DIR}/bin"
)

message(STATUS "Birthday Server project configured successfully!")
message(STATUS "Build with: cmake --build . --config Release")
message(STATUS "Run with: ./bin/birthday_server or ./bin/Release/birthday_server")
