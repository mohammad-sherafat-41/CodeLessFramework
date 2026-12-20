add_executable(codeless
    src/main.cpp
)

target_compile_features(codeless PRIVATE cxx_std_20)

target_include_directories(codeless
    PRIVATE
        ${CMAKE_CURRENT_SOURCE_DIR}/include
)

if(MSVC)
    target_compile_options(codeless PRIVATE /W4 /permissive-)
else()
    target_compile_options(codeless PRIVATE -Wall -Wextra -Wpedantic)
endif()

install(TARGETS codeless
    RUNTIME DESTINATION ${CMAKE_INSTALL_BINDIR}
)
