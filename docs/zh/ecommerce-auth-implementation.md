# 电商后台登录与权限实现说明

本文档用于说明登录权限方案。

- 登录返回 token、refreshToken、role。
- token 使用持久化状态保存到 localStorage。
- 请求层自动注入 Authorization。
- 401 处理：优先刷新 token，失败后回登录页。
- 按角色过滤动态路由并生成菜单。

该文档仅做方案摘要，详细实现以源码为准。
