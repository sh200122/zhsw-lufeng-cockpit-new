# 后端开发规范

## 技术基线

*   JDK 使用 Java 21。

*   主框架使用 Spring Boot 3.5.13。

*   ORM 与 CRUD 框架使用 MyBatis-Plus 3.5.16。

*   数据源连接池使用 Druid。

*   JSON 处理使用 Fastjson；必须固定安全版本并禁用 AutoType，禁止对不可信输入按任意类型反序列化。

*   常用工具类优先使用 Hutool。

*   OpenAPI 文档使用 SpringDoc。

*   导入、导出采用fastExcel：https://github.com/apache/fesod

*   后端代码规范参考：Google Java Style Guide、阿里巴巴 Java 开发手册


## 模块划分

1. `support`：基础支撑层，放 DTO、VO、枚举、常量、公共支持类。
2. `domain`：实体层，放领域实体、JPA/MyBatis 相关实体映射、类型转换器。
3. `dao`：持久层，放 Mapper。
4. `manager`：外部调用层，封装第三方系统或其他服务调用。
5. `service`：业务逻辑层，承接核心业务逻辑。
6. `controller`：接口层，负责参数接收、权限上下文透传、响应输出。
7. `scheduler`：定时任务层，放普通定时任务和 XXL-JOB 任务。
8. `config`：配置聚合层，放缓存、配置中心、基础框架配置依赖。
9. `webboot`：Web 启动模块，对外提供 HTTP 接口。
10. `backboot`：后台任务启动模块，承载调度和后台处理任务。


```text
project                            # 项目
├── **-controller                  # 接口层，负责参数接收、权限上下文透传、响应输出。
│   ├── XxxController.java         # 常规 CRUD 接口
│   └── XxxImportController.java   # 导入/导出等批量操作接口
├── **-service                     # 业务逻辑层，承接核心业务逻辑。
│   ├── XxxService.java
│   └── impl
│       └── XxxServiceImpl.java
├── **-dao                         # 持久层：MyBatis-Plus Mapper
│   └── XxxMapper.java
├── **-domain                      # 实体层：数据库表对应实体（PO）
│   └── Xxx.java
├── **-manager                     # 外部能力封装层：第三方API、RPC、缓存等
│   └── XxxManager.java
├── **-config                      # 框架配置类：MyBatis-Plus、线程池、WebMvc等
|   └── XxxProperties.java
├── **-support                     # 基础支撑层，放 DTO、VO、枚举、常量、公共支持类
│   └── enum                       # 枚举类
│   └── util                       # 公共工具类
│   └── model                      # 按业务对象分包
│       ├── dto                    # 新增/修改/导入请求模型
│       ├── query                  # 分页查询/条件查询模型
│       └── vo                     # 接口响应模型
├── **-scheduler                   # 定时任务层，放普通定时任务和 XXL-JOB 任务。
│   └── XxxJob                     # xxl-job定时任务类
├── webboot                        # Web 启动模块，对外提供 HTTP 接口。
├── backboot                       # 后台任务启动模块，承载调度和后台处理任务。


```

# 通用规范

*   依赖注入都要用构造器方式实现，构造器注入方式配合RequiredArgsConstructor一起使用


```java
// 构造函数注入
@Service
@RequiredArgsConstructor
public class UserService {
    private final UserRepository userRepository;
    private final EmailService emailService;
}
```

# 数据库设计强制规则

*   建表语句需要加字段备注

*   数据库表中的id字段长度设置200，生成规则为mybatis-plus，save自动填充雪花算法

*   所有表**禁止使用物理外键**，不设置 FOREIGN KEY 约束

*   关联关系仅存储**关联ID**（如 staffId、userId、deptId 等）

*   允许根据业务需要**冗余名称/编码字段**（如 staffName、userName、deptName）

*   关联数据校验、回填、一致性维护**全部在业务层处理**，例：staffId → 调用 umsService.getUserByStaffId 校验 + 回填 staffName

*   只要表包含逻辑删除字段`deleted`，就**禁止创建唯一索引或唯一约束**，包括单列唯一索引和组合唯一索引

*   逻辑删除表的“编码唯一”“名称唯一”“关联唯一”等约束统一在业务层校验，数据库层只允许保留普通索引辅助查询，禁止使用`(xxx, deleted)`这类唯一索引规避历史脏数据

*   排查删除失败、重复新增失败、逻辑删除后重建失败等问题时，先检查表上是否残留唯一索引；若存在，必须先移除唯一索引再处理业务逻辑


# controller层规范

*   分页请求采用Pageable，第一页传参默认从0开始

*   controller层要加@Validated

*   controller不能采用restful风格的写法，要明确区分不同接口的路径

*   controller层接口需要获取用户身份信息时，`tenantId` 和 `userId` 必须来自已校验 token 生成的服务端身份上下文。若通过内部请求头传递，网关或拦截器必须先清除或覆盖客户端同名请求头；禁止信任客户端直接传入的身份头。

*   controller层请求路径规范按照/{前缀}/{版本号}/{资源}/{子资源}，例如/api/v1/user/role

*   controller层下载文件接口返回类型统一采用ResponseEntity

*   controller层的导出功能，列表字段由前端传参

*   前后端联调接口请求方式只允许使用GET或POST，禁止新增PUT、DELETE、PATCH等其他HTTP Method；删除、启停、批量处理等动作统一落到明确语义的POST路径，例如`/delete`、`/enabled`、`/batch-update`

*   controller层业务接口返回类型统一采用`RestResultDTO`，成功响应固定通过`RestResultDTO.success(...)`返回，禁止直接返回裸对象、`Map`或自定义不兼容包裹结构

*   `RestResultDTO`固定字段为`result`、`msg`、`data`、`exception`、`timestamp`，其中：
    `result=0`表示成功，非0表示失败；
    `msg`为用户可读结果说明；
    `data`承载实际业务数据；
    `exception`承载异常信息，成功时为`null`；
    `timestamp`为服务端返回时间戳

*   分页接口的`RestResultDTO.data`结构统一为`{ total, rows }`，禁止继续返回`records`、`list`等分页字段名；前端分页列表按`data.total`和`data.rows`取值

*   批量导入接口优先对齐统一命名：新增导入使用`/importExcel`，请求体采用`multipart/form-data`，文件字段固定为`file`

*   Excel 导入若存在表头偏移或起始列偏移，接口参数固定使用`startRowNum`、`startCellNum`；默认值需要在 controller 层显式声明，避免不同模块各自约定

*   导入模板必须由后端提供真实下载接口，统一返回可直接导入的`xls/xlsx`模板文件；禁止前端根据列定义、本地数组或硬编码示例数据临时拼接 CSV/Excel 模板冒充真实模板

*   导入模板接口命名优先使用`/exportImportExcelFile`，并由后端维护表头、示例数据、字段顺序与版本兼容；新增导入字段时，必须同步更新模板接口与导入解析逻辑，禁止只改页面提示文案

*   批量导出接口优先对齐统一命名：准备导出使用`/exportExcelNew`，实际文件下载使用`/exportExcelDownload`

*   `exportExcelNew`接口应至少支持以下参数：
    `uniqueKey`：导出任务唯一标识；
    `fileName`：前端传入的文件名；
    `type`：`list`或`all`，分别表示列表字段和全部字段；
    `range`：`all`、`rows`、`page`；
    `ids`：当导出范围为选中行或当前页时传入记录ID集合；
    `downloadAll`：后端兜底判断是否全量导出；
    `columnJson`：当前列表字段定义，格式统一为`[{title, field, type}]`

*   `columnJson`只作为“列表字段导出”的显示列契约，controller 层负责透传，service 层负责白名单解析；禁止前端直接决定实体字段访问逻辑，后端必须按字段白名单映射导出，未注册字段直接忽略

*   `type=list`时，前端传入的`columnJson`必须严格对应页面列表当前展示字段；`type=all`时，前端传入的`columnJson`必须严格对应详情页可查看的完整字段集，禁止把“全部字段导出”退化为“仅导出列表字段”

*   导出范围处理规则必须固定：
    `range=all`导出筛选条件下的全量数据；
    `range=rows`只导出前端显式选中的`ids`；
    `range=page`只导出当前页记录；
    不允许把“当前页导出”“选中行导出”误降级成全量导出

*   列表导出应优先复用页面列表字段语义；若页面显示的是组合字段，如“起点坐标”“终点坐标”，后端应提供对应的导出字段映射，例如`startPoint`、`endPoint`，避免前端为导出再拼接私有字段

*   使用临时 token 下载导出文件时，下载接口必须与登录鉴权 token 解耦；匿名放行只针对下载端点本身，不能把业务下载 token 误当成登录 token 进入鉴权解析链

*   异步导出任务必须持久化到数据库并把文件落盘到可恢复目录，至少保存任务状态、文件名、扩展名、文件路径、开始/结束时间、失败原因；禁止使用进程内`Map`、本地内存缓存或静态变量保存导出任务状态，否则服务重启后任务与文件会丢失

*   导出任务查询接口固定补齐`/export/info/findOne`、`/export/info/page`、`/export/info/downloadTempFile`三类能力；前端导出弹窗、导出任务列表、轮询状态与下载动作都必须走这套接口，不允许页面自行拼缓存 key 或依赖内存轮询结果

*   同一业务模块完成异步导出改造后，必须移除旧同步`GET .../export`导出接口，禁止长期保留“同步导出 + 异步导出”双入口；如需兼容历史调用，必须有明确下线窗口和负责人，不能默认为永久兼容

```json
{
  "result": 0,
  "msg": "操作成功",
  "data": {
    "total": 175,
    "rows": [
      {
        "id": "1958052676282376198",
        "tenantId": "f7b57b41f5b5480a9ef4706565ce99d8"
      }
    ]
  },
  "exception": null,
  "timestamp": 1776915865720
}
```


# Service层规范

*   service层，先定义interface并且继承Mybatis-Plus的IService，如下：


```java
public interface ExampleService extends IService<Example>

```

*   service层，通过impl层继承Mybatis-Plus的ServiceImpl，实现interface的定义方法，如下：


```java
public class ExampleServiceImpl extends ServiceImpl<ExampleMapper, Example> implements ExampleService

```

*   service层，尽量单一职责，只负责当前实体类的crud等操作

*   service实现层需要添加@Transactional(readOnly = true)注解


# N+1 查询防范

| 规则                               | 说明                                      |
| ---------------------------------- | ----------------------------------------- |
| ❌ 禁止循环内调用 Repository/Mapper | stream/forEach/for 内每次迭代触发一次查询 |
| ✅ 循环外批量查询，结果转 Map       | 查询次数从 N 降为 1（或 distinct 数）     |

```java
// ❌ N+1：循环内逐行查询 count
records.forEach(record -> {
    long count = deviceRepo.countByDeviceId(record.getDeviceId()); // 每条触发一次查询
    record.setDeviceCount(count);
});

// ✅ 循环外批量查询 + Map 查找
List<String> deviceIds = records.stream()
    .map(Record::getDeviceId).distinct().collect(Collectors.toList());
Map<String, Long> countMap = deviceRepo.countByDeviceIdIn(deviceIds).stream()
    .collect(Collectors.toMap(CountDTO::getDeviceId, CountDTO::getCount));
records.forEach(r -> r.setDeviceCount(countMap.getOrDefault(r.getDeviceId(), 0L)));

```

常见 N+1 场景及修复模式：

| 场景     | 循环内（❌）            | 循环外（✅）                                          |
| -------- | ---------------------- | ---------------------------------------------------- |
| count    | `repo.countByXxx(id)`  | `repo.countByXxxIn(ids)` → `Map<id, count>`          |
| findById | `repo.findById(id)`    | `repo.findByIdIn(ids)` → `Map<id, entity>`           |
| exists   | `repo.existsByXxx(id)` | `repo.findXxxIn(ids)` → `Set<id>` + `set.contains()` |

---

# 安全规范

*   token 拦截器必须先移除或覆盖客户端传入的 `tenantId`、`userId` 等身份头；token 校验成功后再写入解析出的身份上下文或内部请求头。token 缺失、无效、过期或租户不匹配时必须默认拒绝请求。


# 经纬度数据

*   实体类，必须使用JTS Geometry来定义位置信息(Point\Linestring\Pologon\GeometryCollection)

*   Mybatis，必须实现GeometryTypeHandler来对Geometry数据的处理


# 注释规范

*   类上必须加类注释：说明模块功能

*   所有枚举必须加注释，每个枚举项加注释

*   实体类字段必须加注释

*   Controller 接口方法必须加注释，说明接口用途

*   Service 层核心业务方法必须加注释

*   复杂业务逻辑、判断分支加行内注释

*   工具类、通用常量类加完整注释

*   简单 getter/setter、通用 CRUD 不用重复注释

*   注释使用中文，简洁清晰，不冗余


# 配置文件规约

*   整个服务的接口请求路径需要配置统一前缀，在application.yml中定义context-path


```plaintext
server:
servlet:
context-path: /cloud/sample

```

# 外部平台数据对接规范

当需要对接外部第三方平台（数据采集平台、运维平台等）的 HTTP API 时，遵循以下分层模式。

## 架构模式

```
Controller → Service → Manager (extends BaseExternalManager)
```

*   **BaseExternalManager**（manager 层抽象基类）：封装公共的签名、加解密、HTTP 调用逻辑
*   **XxxPlatformManager**（manager 层平台子类）：继承基类，实现具体平台的接口调用
*   **Service**（service 层门面）：委托 Manager，预留缓存/转换/容错扩展点
*   **Controller**（controller 层代理端点）：暴露给前端，路径 `/external/{平台}/{接口}`

## 类命名规范

| 层           | 命名                            | 示例                            |
| ------------ | ------------------------------- | ------------------------------- |
| 抽象基类     | `BaseExternalManager`           | 签名/加解密/HTTP 公共方法       |
| 平台子类     | `{Platform}PlatformManager`     | `CollectionPlatformManager`     |
| Service 接口 | `External{Platform}Service`     | `ExternalCollectionService`     |
| Service 实现 | `External{Platform}ServiceImpl` | `ExternalCollectionServiceImpl` |
| Controller   | `External{Platform}Controller`  | `ExternalCollectionController`  |
| 配置类       | `ExternalPlatformProperties`    | `@ConfigurationProperties`      |

## 基类职责

`BaseExternalManager` 提供以下公共方法：

```java
// HMAC-SHA256 签名（大写 Hex）
protected String hmacSha256Sign(String paramsStr, String secret);

// AES-256-GCM 加密 → Base64(IV[12] + 密文 + Tag[16])
protected String aesGcmEncrypt(String plainText, String aesKey);

// Base64 → AES-256-GCM 解密
protected String aesGcmDecrypt(String encryptedText, String aesKey);

// 构造签名请求头 (X-App-Id, X-Timestamp, X-Nonce, X-Sign)
protected HttpHeaders buildHeaders(String appId, String appSecret);

// POST 请求：加密 body → 发送 → 解密响应
protected String doPost(String url, String jsonBody, String appId, String appSecret, String aesKey);

// GET 请求：签名 → 发送 → 返回响应（无需加密）
protected String doGet(String url, String appId, String appSecret);
```

## 加密规范

*   **加密库**：仅使用 JDK `javax.crypto`，禁止引入第三方加密库（如 BouncyCastle）
*   **AES 密钥**：配置值必须是 64 字符 Hex；严格校验并解码为 32 字节 AES-256 Key。编码或长度不合法时必须失败，禁止截断或静默降级
*   **IV**：每次加密随机生成 12 字节
*   **GCM Tag**：128 位
*   **输出格式**：`Base64(IV[12] + 密文 + Tag[16])`
*   **POST Content-Type**：`application/encrypted`
*   **签名算法**：收集参数 → TreeMap 按 key 字典序排序 → `key1=val1&key2=val2` 拼接 → HMAC-SHA256(拼接串, AppSecret) → 大写 Hex

## 配置规范

使用 `@ConfigurationProperties` 管理多平台凭证，禁止硬编码：

```yaml
external:
  platform:
    collection:
      base-url: https://api.example.invalid/v1
      app-id: ${EXTERNAL_COLLECTION_APP_ID}
      app-secret: ${EXTERNAL_COLLECTION_APP_SECRET}
      aes-key: ${EXTERNAL_COLLECTION_AES_KEY}
    operation:
      base-url: https://api.example.invalid/v1
      app-id: ${EXTERNAL_OPERATION_APP_ID}
      app-secret: ${EXTERNAL_OPERATION_APP_SECRET}
      aes-key: ${EXTERNAL_OPERATION_AES_KEY}
```

```java
@ConfigurationProperties(prefix = "external.platform")
public class ExternalPlatformProperties {
    private Map<String, PlatformConfig> platforms = new HashMap<>();

    public static class PlatformConfig {
        private String baseUrl;
        private String appId;
        private String appSecret;
        private String aesKey;
    }
}
```

## 扩展新平台步骤

新增一个外部平台只需 3 步，不改公共代码：

1. 新建 `XxxPlatformManager extends BaseExternalManager`（注入 `ExternalPlatformProperties`）
2. 新建 `ExternalXxxController`（代理端点，路径 `/external/xxx/...`）
3. YAML 添加平台配置节

## 凭证安全

*   AppId、AppSecret、AES Key 只存放在后端 YAML 配置中，禁止出现在前端代码
*   生产环境凭证通过环境变量覆盖 YAML 中的值
*   外部平台响应返回前必须按接口契约校验 Content-Type 和 JSON 结构，并执行字段白名单、敏感字段脱敏和错误信息净化；只有经安全评审确认无敏感字段且 schema 稳定的接口，才允许记录例外并透传原始 JSON
