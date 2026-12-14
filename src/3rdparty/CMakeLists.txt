
# Cmake的命令不区分打下写，例如message，set等命令；但Cmake的变量区分大小写
# 为统一风格，本项目的Cmake命令全部采用小写，变量全部采用大写加下划线组合。

cmake_minimum_required(VERSION 3.16)
project(DAWorkBench-3rdparty-build
        DESCRIPTION "DataWorkBench : 3rdparty build"
)
message(STATUS "CMAKE_BINARY_DIR=${CMAKE_BINARY_DIR}")
# 编译选项
set(CMAKE_DEBUG_POSTFIX "d" CACHE STRING "add a postfix, usually d on windows")
set(CMAKE_RELEASE_POSTFIX "" CACHE STRING "add a postfix, usually empty on windows")
set(CMAKE_RELWITHDEBINFO_POSTFIX "" CACHE STRING "add a postfix, usually empty on windows")
set(CMAKE_MINSIZEREL_POSTFIX "" CACHE STRING "add a postfix, usually empty on windows")
########################################################
# 安装路径设置
########################################################
include(GNUInstallDirs)

set(DA_MIN_QT_VERSION 5.14)
find_package(QT NAMES Qt6 Qt5 COMPONENTS Core REQUIRED)
if("${CMAKE_SIZEOF_VOID_P}" STREQUAL "4")
    set(DA_PLATFORM_NAME "x86")
else()
    set(DA_PLATFORM_NAME "x64")
endif()

# 构建类型：多配置生成器（Visual Studio）下 CMAKE_BUILD_TYPE 为空，
# 用缓存变量 DA_INSTALL_CONFIG_TYPE 代替（与主工程 cmake/daworkbench_utils.cmake
# 的 dafun_set_bin_name 保持同一公式，否则安装目录名不一致会导致主工程找不到第三方库）
if(CMAKE_CONFIGURATION_TYPES)
    set(DA_3RDPARTY_CONFIG_TYPE "${DA_INSTALL_CONFIG_TYPE}" CACHE STRING
        "安装目录使用的构建类型（仅多配置生成器生效，如 Visual Studio）")
    if(NOT DA_3RDPARTY_CONFIG_TYPE)
        set(DA_3RDPARTY_CONFIG_TYPE "Release")
    endif()
else()
    set(DA_3RDPARTY_CONFIG_TYPE "${CMAKE_BUILD_TYPE}")
endif()
set(DA_BIN_DIR_NAME bin_${DA_3RDPARTY_CONFIG_TYPE}_qt${QT_VERSION}_${CMAKE_CXX_COMPILER_ID}_${DA_PLATFORM_NAME})
set(CMAKE_INSTALL_PREFIX "${CMAKE_CURRENT_LIST_DIR}/../../${DA_BIN_DIR_NAME}" CACHE PATH "Install all third-party libraries into the default installation directory of the current build." FORCE)
########################################################
# 第三方库参数设置
########################################################
# DAWidgets
set(DAWIDGETS_BUILD_SHARED ON CACHE BOOL "force set DAWIDGETS_BUILD_SHARED on" FORCE)
set(DAWIDGETS_BUILD_DEMO OFF CACHE BOOL "force set DAWIDGETS_BUILD_DEMO off" FORCE)
set(DAWIDGETS_BUILD_TESTS OFF CACHE BOOL "force set DAWIDGETS_BUILD_TESTS off" FORCE)
#spdlog
set(SPDLOG_BUILD_EXAMPLE OFF CACHE BOOL "force set SPDLOG_BUILD_EXAMPLE off" FORCE)
set(SPDLOG_BUILD_TESTS OFF CACHE BOOL "force set SPDLOG_BUILD_TESTS off" FORCE)
set(SPDLOG_INSTALL ON CACHE BOOL "force set SPDLOG_INSTALL ON" FORCE)
if(WIN32)
    set(SPDLOG_WCHAR_FILENAMES ON CACHE BOOL "force set SPDLOG_WCHAR_FILENAMES ON enable chinese file path" FORCE)
endif()
#ADS
set(BUILD_EXAMPLES OFF CACHE BOOL "force set BUILD_EXAMPLES OFF" FORCE)
#QWT
set(QWT_CONFIG_BUILD_EXAMPLE OFF CACHE BOOL "force set QWT_CONFIG_BUILD_EXAMPLE OFF" FORCE)
set(QWT_CONFIG_BUILD_PLAYGROUND OFF CACHE BOOL "force set QWT_CONFIG_BUILD_PLAYGROUND OFF" FORCE)
#SARibbon（3.0 起拆分为 SARibbonCore + SARibbonWidgets 两个模块，安装布局按模块分目录）
set(SARIBBON_BUILD_EXAMPLES OFF CACHE BOOL "force set SARIBBON_BUILD_EXAMPLES off" FORCE)
set(SARIBBON_BUILD_TESTS OFF CACHE BOOL "force set SARIBBON_BUILD_TESTS off" FORCE)
set(SARIBBON_BUILD_WIDGETS ON CACHE BOOL "force set SARIBBON_BUILD_WIDGETS on" FORCE)
set(SARIBBON_INSTALL ON CACHE BOOL "force set SARIBBON_INSTALL on" FORCE)
set(SARIBBON_INSTALL_IN_CURRENT_DIR OFF CACHE BOOL "force set SARIBBON_INSTALL_IN_CURRENT_DIR off" FORCE)
set(SARIBBON_BUILD_QML OFF CACHE BOOL "force set SARIBBON_BUILD_QML off，no need qml" FORCE)
set(SARIBBON_BUILD_STATIC_LIBS OFF CACHE BOOL "force set SARIBBON_BUILD_STATIC_LIBS off" FORCE)
# 3.0 的无边框方案依赖 QWindowKit（QWK）。本平台不使用该方案，且必须显式关掉
# QWK 子模块的自动 git submodule update —— 内网构建不能联网拉源码
set(SARIBBON_USE_FRAMELESS_LIB OFF CACHE BOOL "force set SARIBBON_USE_FRAMELESS_LIB off" FORCE)
set(SARIBBON_QWK_AUTO_INIT_SUBMODULE OFF CACHE BOOL "force set SARIBBON_QWK_AUTO_INIT_SUBMODULE off，no network" FORCE)
# 2.x 兼容层（include/SARibbonBar 转发头 + SARibbonBar CMake 薄壳）：平台自己的代码已迁到
# 3.0 原生 <SARibbonWidgets/...> 与 SARibbon::Widgets，但外部插件仍可能按 2.x 的扁平
# #include "SARibbonBar.h" / find_package(SARibbonBar) 编译，插件生态过渡期内保持开启。
# 需要纯 3.0 安装布局时用 -DDA_SARIBBON_LEGACY_COMPAT=OFF。
set(DA_SARIBBON_LEGACY_COMPAT ON CACHE BOOL "install SARibbon 2.x compatibility layer (forwarding headers + SARibbonBar package)" )
set(SARIBBON_INSTALL_LEGACY_COMPAT ${DA_SARIBBON_LEGACY_COMPAT} CACHE BOOL "force set SARIBBON_INSTALL_LEGACY_COMPAT" FORCE)
#zlib
set(ZLIB_BUILD_EXAMPLES OFF CACHE BOOL "force set ZLIB_BUILD_EXAMPLES off" FORCE)
#quazip
set(QUAZIP_INSTALL ON CACHE BOOL "force set QUAZIP_INSTALL on" FORCE)
set(QUAZIP_USE_QT_ZLIB OFF CACHE BOOL "force set QUAZIP_USE_QT_ZLIB oFF" FORCE)
set(QUAZIP_ENABLE_TESTS OFF CACHE BOOL "force set QUAZIP_ENABLE_TESTS oFF" FORCE)
# 禁用QUAZIP_BZIP2避免每次都联网下载
set(QUAZIP_BZIP2 OFF CACHE BOOL "force set QUAZIP_BZIP2 oFF" FORCE)
set(QUAZIP_BZIP2_STDIO OFF CACHE BOOL "force set QUAZIP_BZIP2_STDIO oFF" FORCE)
# pybind11
set(PYBIND11_INSTALL ON CACHE BOOL "force set PYBIND11_INSTALL ON" FORCE)
set(PYBIND11_TEST OFF CACHE BOOL "force set PYBIND11_TEST OFF" FORCE)
set(PYBIND11_NOPYTHON ON CACHE BOOL "force set PYBIND11_NOPYTHON OFF" FORCE)
# quazip依赖zlib，先看看zlib是否安装
find_package(ZLIB QUIET)
if(NOT ZLIB_FOUND)
    message(ERROR "Unable to find the zlib library. If you have already installed the zlib library, "
        "you need to set ZLIB_DIR to point to the installation directory of zlib. "
        "If you have not installed the zlib library, you need to compile it first and then execute the installation command")
else()
    get_target_property(ZLIB_LOCATION ZLIB::ZLIB LOCATION)
    # 获取 DLL 的目录
    get_filename_component(ZLIB_LIB_DIR "${ZLIB_LOCATION}" DIRECTORY)
    get_filename_component(ZLIB_BIN_DIR "${ZLIB_LIB_DIR}/../${CMAKE_INSTALL_BINDIR}" ABSOLUTE)
    message(STATUS "finded zlib,ZLIB_INCLUDE_DIRS=${ZLIB_INCLUDE_DIRS}")
    message(STATUS "finded zlib,ZLIB_LIBRARIES=${ZLIB_LIBRARIES}")
    message(STATUS "finded zlib,ZLIB_BIN_DIR=${ZLIB_BIN_DIR}")
endif()
########################################################
# 安装第三方库
########################################################
include(GNUInstallDirs)

# 这是DA的通用窗口模块，里面提供了所有通用窗口
add_subdirectory(DAWidgets)

# 这是用于高效绘图的库，原版 不支持cmake，这里进行了cmake化
add_subdirectory(qwt)

# 这是ribbon界面的支持库
add_subdirectory(SARibbon)

# 这是docking界面的支持库
add_subdirectory(ADS)

# 这是高效的日志库
add_subdirectory(spdlog)

# pybind11直接把文件夹复制过去
add_subdirectory(pybind11)
#file(COPY "${CMAKE_CURRENT_LIST_DIR}/pybind11/include/pybind11" DESTINATION ${CMAKE_INSTALL_PREFIX}/include)

# 这精简化的ctk库，只用到了一些组件
add_subdirectory(ctk)

# 这是一个有序map，和python的有序字典很像
add_subdirectory(ordered-map)

# quazip依赖zlib库，zlib库要单独安装
add_subdirectory(quazip)
########################################################
# install
########################################################

# 复制zlib动态库（Windows）
if(WIN32 AND EXISTS ${ZLIB_BIN_DIR})
    file(GLOB ZLIB_DLLS "${ZLIB_BIN_DIR}/*.dll")
    if(ZLIB_DLLS)
        install(FILES ${ZLIB_DLLS}
                DESTINATION ${CMAKE_INSTALL_BINDIR})
    endif()
endif()
