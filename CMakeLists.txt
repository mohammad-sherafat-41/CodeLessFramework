cmake_minimum_required(VERSION 3.20)

project(CodeLessFramework
    VERSION 0.1.0
    DESCRIPTION "A graphical application maker built around features, workflows and visual interfaces"
    LANGUAGES CXX
)

include(CTest)
include(GNUInstallDirs)

option(CODELESS_BUILD_TESTS "Build CodeLessFramework tests" ON)

add_subdirectory(core)

if(CODELESS_BUILD_TESTS)
    enable_testing()
    add_test(NAME cli_version COMMAND codeless version)
    add_test(NAME cli_help COMMAND codeless help)
endif()
