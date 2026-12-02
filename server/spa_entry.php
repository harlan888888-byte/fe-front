<?php
/**
 * 前台 SPA 入口控制器（部署在 web 根之外，仅由 nginx 内部转发调用）
 *
 * 作用：
 * 1. 访问被后台停用（front_page.is_show = 0）的页面时，返回真正的 HTTP 404
 * 2. 其余 HTML 请求输出 dist/index.html，行为与原来的 try_files 一致
 *
 * 注意：
 * - 只处理 HTML 文档请求，静态资源仍由 nginx 直接响应
 * - 每次请求查一次 front_page（route_path 唯一索引），后台开关立即生效
 * - 数据库不可用时按正常页面放行，避免影响站点可用性
 */

header_remove('X-Powered-By');

$distDir = realpath(__DIR__ . '/../dist');
$indexFile = $distDir ? $distDir . '/index.html' : '';
$notFoundFile = $distDir ? $distDir . '/404.html' : '';

// 规范化请求路径：去 query、解码、去尾斜杠
$uri = isset($_SERVER['REQUEST_URI']) ? (string)$_SERVER['REQUEST_URI'] : '/';
$path = parse_url($uri, PHP_URL_PATH);
$path = is_string($path) ? rawurldecode($path) : '/';
if ($path === '') {
    $path = '/';
}
if ($path !== '/') {
    $path = rtrim($path, '/');
}
if ($path === '') {
    $path = '/';
}

// 换装台：独立入口，与主站 SPA 隔离（/swap_gear、/swap_gear/xxx 都返回 swapgear.html）
if (preg_match('#^/swap_gear(/|$)#', $path)) {
    $swapFile = $distDir ? $distDir . '/swapgear.html' : '';
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-cache');
    if ($swapFile && is_file($swapFile)) {
        readfile($swapFile);
    } else {
        http_response_code(500);
        echo 'swapgear.html missing';
    }
    exit;
}

$isDisabled = false;
$configFile = __DIR__ . '/../../api/public/config.php';
if (is_file($configFile)) {
    require_once $configFile;
    $link = @connectDB();
    if ($link) {
        $stmt = @mysqli_prepare($link, 'SELECT is_show FROM front_page WHERE route_path = ? LIMIT 1');
        if ($stmt) {
            mysqli_stmt_bind_param($stmt, 's', $path);
            @mysqli_stmt_execute($stmt);
            $result = @mysqli_stmt_get_result($stmt);
            $row = $result ? mysqli_fetch_assoc($result) : null;
            if ($row) {
                $isDisabled = (int)$row['is_show'] === 0;
            }
            mysqli_stmt_close($stmt);
        }
        mysqli_close($link);
    }
}

if ($isDisabled) {
    http_response_code(404);
    header('Content-Type: text/html; charset=utf-8');
    header('Cache-Control: no-store');
    header('X-Robots-Tag: noindex');
    $html = is_file($notFoundFile) ? @file_get_contents($notFoundFile) : false;
    if ($html === false) {
        $html = '<!DOCTYPE html><html lang="zh-CN"><head><meta charset="utf-8"><title>404</title></head>'
              . '<body style="font-family:sans-serif;text-align:center;padding:80px 20px">'
              . '<h1>404</h1><p>页面不存在或已下线</p><p><a href="/tool">返回首页</a></p></body></html>';
    }
    echo $html;
    exit;
}

// 正常页面：输出 SPA 入口
header('Content-Type: text/html; charset=utf-8');
header('Cache-Control: no-cache');
if (is_file($indexFile)) {
    readfile($indexFile);
} else {
    http_response_code(500);
    echo 'index.html missing';
}
