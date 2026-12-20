#include "codeless/version.hpp"

#include <filesystem>
#include <fstream>
#include <iostream>
#include <iterator>
#include <string>
#include <string_view>
#include <utility>

namespace fs = std::filesystem;

namespace {

void print_help() {
    std::cout
        << "CodeLessFramework CLI " << codeless::version << "\n\n"
        << "Usage:\n"
        << "  codeless version\n"
        << "  codeless help\n"
        << "  codeless new <directory> [project-name]\n"
        << "  codeless validate <directory>\n"
        << "  codeless inspect <directory>\n";
}

std::string json_escape(std::string_view value) {
    std::string result;
    result.reserve(value.size());
    for (const char ch : value) {
        switch (ch) {
        case '\\': result += "\\\\"; break;
        case '"': result += "\\\""; break;
        case '\n': result += "\\n"; break;
        case '\r': result += "\\r"; break;
        case '\t': result += "\\t"; break;
        default: result += ch; break;
        }
    }
    return result;
}

bool read_project(const fs::path& directory, std::string& content) {
    const auto file = directory / "project.json";
    std::ifstream input(file, std::ios::binary);
    if (!input) {
        std::cerr << "Project file not found: " << file.string() << "\n";
        return false;
    }
    content.assign(std::istreambuf_iterator<char>(input), std::istreambuf_iterator<char>());
    return true;
}

bool validate_project(const fs::path& directory, std::string* project = nullptr) {
    std::string content;
    if (!read_project(directory, content)) return false;

    const bool has_schema = content.find("\"schemaVersion\"") != std::string::npos;
    const bool has_name = content.find("\"name\"") != std::string::npos;
    const bool has_id = content.find("\"id\"") != std::string::npos;
    const bool looks_like_object = content.find('{') != std::string::npos
        && content.find('}') != std::string::npos;

    if (!has_schema || !has_name || !has_id || !looks_like_object) {
        std::cerr << "Invalid project: expected a JSON object with schemaVersion, id and name fields.\n";
        return false;
    }
    if (project != nullptr) *project = std::move(content);
    return true;
}

std::string extract_string_field(const std::string& json, const std::string& field) {
    const auto key = json.find("\"" + field + "\"");
    if (key == std::string::npos) return {};
    const auto colon = json.find(':', key);
    if (colon == std::string::npos) return {};
    const auto first_quote = json.find('"', colon + 1);
    if (first_quote == std::string::npos) return {};
    const auto end_quote = json.find('"', first_quote + 1);
    if (end_quote == std::string::npos) return {};
    return json.substr(first_quote + 1, end_quote - first_quote - 1);
}

int create_project(const fs::path& directory, const std::string& name) {
    std::error_code error;
    if (fs::exists(directory, error) && !fs::is_empty(directory, error)) {
        std::cerr << "Target directory already exists and is not empty.\n";
        return 1;
    }
    fs::create_directories(directory, error);
    if (error) {
        std::cerr << "Cannot create project directory: " << error.message() << "\n";
        return 1;
    }

    const auto project_file = directory / "project.json";
    if (fs::exists(project_file)) {
        std::cerr << "Project file already exists: " << project_file.string() << "\n";
        return 1;
    }

    std::ofstream output(project_file, std::ios::binary);
    if (!output) {
        std::cerr << "Cannot write project file.\n";
        return 1;
    }
    output << "{\n"
           << "  \"schemaVersion\": " << codeless::project_schema_version << ",\n"
           << "  \"id\": \"app-" << json_escape(directory.filename().string()) << "\",\n"
           << "  \"name\": \"" << json_escape(name) << "\",\n"
           << "  \"description\": \"A CodeLessFramework application\",\n"
           << "  \"features\": [],\n"
           << "  \"workflows\": [],\n"
           << "  \"ui\": { \"pages\": [] }\n"
           << "}\n";

    if (!output.good()) {
        std::cerr << "Failed while writing project file.\n";
        return 1;
    }
    std::cout << "Created project at " << fs::absolute(directory).string() << "\n";
    return 0;
}

} // namespace

int main(int argc, char* argv[]) {
    if (argc < 2) {
        print_help();
        return 0;
    }

    const std::string command = argv[1];
    if (command == "help" || command == "--help" || command == "-h") {
        print_help();
        return 0;
    }
    if (command == "version" || command == "--version") {
        std::cout << codeless::name << " " << codeless::version << "\n";
        return 0;
    }
    if (command == "new") {
        if (argc < 3) {
            std::cerr << "Usage: codeless new <directory> [project-name]\n";
            return 2;
        }
        const fs::path directory(argv[2]);
        const std::string name = argc >= 4 ? argv[3] : directory.filename().string();
        return create_project(directory, name);
    }
    if (command == "validate" || command == "inspect") {
        if (argc < 3) {
            std::cerr << "Usage: codeless " << command << " <directory>\n";
            return 2;
        }
        const fs::path directory(argv[2]);
        std::string project;
        if (!validate_project(directory, &project)) return 1;
        if (command == "validate") {
            std::cout << "Project structure is valid (basic checks).\n";
            return 0;
        }
        std::cout << "Project: " << extract_string_field(project, "name") << "\n"
                  << "ID: " << extract_string_field(project, "id") << "\n"
                  << "Schema version: " << codeless::project_schema_version << "\n"
                  << "Path: " << fs::absolute(directory).string() << "\n";
        return 0;
    }

    std::cerr << "Unknown command: " << command << "\n";
    print_help();
    return 2;
}
