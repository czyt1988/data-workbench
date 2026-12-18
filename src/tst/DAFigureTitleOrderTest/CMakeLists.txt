# DAFigureTitleOrderTest 的 CMakeLists.txt
# 绘图管理树 / 数据联动表的绘图顺序（与 figure 视觉顺序一致）与绘图标题
# （名称保留 + 是否显示）的回归测试。

find_package(qwt CONFIG REQUIRED)

da_add_test(
    NAME DAFigureTitleOrderTest
    SUITE chart
    SOURCES main.cpp
    QT_COMPONENTS Test Widgets
    LINK_PRIVATE
        DAWorkbench::DAGui
        DAWorkbench::DAFigure
        DAWorkbench::DAUtils
        qwt::plot
        qwt::plot3d
        Qt${QT_VERSION_MAJOR}::Core
        Qt${QT_VERSION_MAJOR}::Widgets
        Qt${QT_VERSION_MAJOR}::Test
    INCLUDE_PRIVATE
        ${CMAKE_SOURCE_DIR}/src
        ${CMAKE_SOURCE_DIR}/src/DAGui
        ${CMAKE_SOURCE_DIR}/src/DAFigure
        ${CMAKE_SOURCE_DIR}/src/DAUtils
        ${CMAKE_SOURCE_DIR}/src/DAShared
    DEPLOY_QT
    DEPLOY_TARGETS DAWorkbench::DAFigure DAWorkbench::DAGui DAWorkbench::DAUtils
    COPY_DLL_TARGETS qwt::core qwt::plot qwt::plot3d DA::DAWidgets spdlog::spdlog
                     DAWorkbench::DAMessageHandler DAWorkbench::DAPyBindQt
)

da_link_3rdparty(DAFigureTitleOrderTest LIBS qwt INSTALL_DIR "${DAWorkbench_INSTALL_DIR}")

# DAXmlHelper 会间接拉入 DAPyNode/pybind11 头文件，需要 Python 开发头文件
find_package(Python3 COMPONENTS Interpreter Development REQUIRED)
target_include_directories(DAFigureTitleOrderTest PRIVATE ${Python3_INCLUDE_DIRS})
target_link_libraries(DAFigureTitleOrderTest PRIVATE ${Python3_LIBRARIES})
