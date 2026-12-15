# VFS-Lite 公共模块使用指南

## 项目概述

`hw-cloud-vfs-lite` 是一套 Spring Boot 3.4 + Java 21 的公共模块集，为业务系统提供数据库访问、缓存、加解密、Excel 导入导出、分布式任务调度、防重复提交等通用能力。业务系统按需引入对应模块即可获得相应能力。

- **GroupId**: `com.vortex.cloud`
- **Version**: `2.0.0-SNAPSHOT`
- **Spring Boot**: 3.4.13
- **Java**: 21

---

## 模块分类索引

| 分类 | 模块 |
|------|------|
| 基础工具 | `hw-cloud-vfs-common-utils`, `hw-cloud-vfs-lite-base` |
| Web 通用 | `hw-cloud-vfs-common-web`, `hw-cloud-vfs-lite-config` |
| 数据访问 | `hw-cloud-vfs-lite-data-common`, `hw-cloud-vfs-lite-data`, `hw-cloud-vfs-lite-data-geometry` |
| 缓存 | `hw-cloud-vfs-lite-redis`, `hw-cloud-vfs-lite-ehcache` |
| 加解密 | `hw-cloud-vfs-lite-crypto`, `hw-cloud-vfs-lite-crypto-data` |
| Excel | `hw-cloud-vfs-lite-excel` |
| 导出 | `hw-cloud-vfs-lite-export` |
| 分库分表 | `hw-cloud-vfs-lite-shardingsphere` + 子模块 |
| 定时任务 | `hw-cloud-vfs-lite-xxl-job` |
| 防重复提交 | `hw-cloud-vfs-lite-norepeatsubmit` |
| CAS 集成 | `cas-server-ui` |
| 已废弃 | `hw-cloud-vfs-lite-deprecated` 系列 |

---

## 1. 基础工具模块

### 1.1 hw-cloud-vfs-common-utils — 通用工具库

**何时引入：** 几乎所有业务系统都需要引入，提供最基础的工具类和通用模型。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `SpringContextHolder` | 静态获取 Spring ApplicationContext，在任何地方获取 Bean |
| `DataStore<T>` | 通用分页数据结构（total + rows） |
| `RestResultDto` | 通用 REST 返回结构 |
| `JsonMapper` / `JsonUtil` | JSON 序列化/反序列化工具 |
| `MD5` | MD5 摘要工具 |
| `StringUtil` | 字符串工具扩展 |
| `DateUtil` | 日期工具 |
| `FileUtil` / `FileInputStreamUtil` | 文件操作工具 |
| `DownloadUtils` | HTTP 文件下载工具 |
| `Reflections` | 反射工具 |
| `Encodes` | 编码解码工具 |
| `NetUtils` | 网络工具 |
| `SnowflakeIdWorker` / `UUIDGenerator` | ID 生成器 |
| `CommonTree` / `TreeService` | 树结构构建工具 |
| `ServiceException` / `VortexException` | 业务异常类 |
| `EventbusMessagingProcess` | Guava EventBus 消息处理框架 |
| `AbstractWorker` / `SimpleWorker` | 生产者-消费者模式的线程工具 |
| `VExecutorService` / `GuavaExecutorService` | 线程池执行器封装 |
| `ZipCompress` / `ApacheUnZip` | ZIP 压缩/解压工具 |
| `OperateInfo` / `LoginReturnInfoDto` | 操作日志/登录返回对象 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-common-utils</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

- `SpringContextHolder` 自动注册为 Spring Bean，直接通过 `SpringContextHolder.getBean()` 静态方法获取 Bean。
- 各类工具类均为静态方法，直接调用即可。

---

### 1.2 hw-cloud-vfs-lite-base — 基础公共模块

**何时引入：** 需要使用统一 DTO、数据脱敏、Excel 基础能力、空间数据转换的业务系统。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `RestResultDTO<T>` | 通用 REST 响应体封装，`0` 成功 / `1` 失败 |
| `DataStoreDTO<T>` | 通用分页数据结构（Swagger 注解版） |
| `AbstractBaseDTO` | 含 id、tenantId 的基础 DTO |
| `AbstractBaseTenantDTO` | 含 id、tenantId、name 的基础 DTO |
| `AbstractBaseTenantTimeDTO` | 含 id、tenantId、name、时间字段的基础 DTO |
| `TreeDTO` | 树结构 DTO |
| `GeometryDTO` | 空间数据 DTO |
| `ExcelColumnDTO` | Excel 列定义 DTO |
| `Desensitized` + `DesensitizedAspect` | 数据脱敏注解及切面 |
| `GeometryUtils` | GeoJson/Geometry/WKT 相互转换工具 |
| `ExcelReader` | 基于 SAX 的 Excel 读取器（每行校验） |
| `ExcelWriter` | 基于 SXSSFWorkbook 的 Excel 导出器（分页、文件/图片导出） |
| `ExcelImportCell/Row/Field` | Excel 导入模型 |
| `VtxDateSerializer` | Jackson 日期序列化器 |
| `FileUtils` | Web 应用文件路径工具 |
| `Constants` | 常量定义（坐标系类型、文件类型等） |
| `EnumInterface` / `SensitiveType` | 枚举接口和数据脱敏类型 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-base</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**数据脱敏使用示例：**

在需要脱敏的字段上加 `@Desensitized` 注解，当请求头中包含 `desensitized: true` 时，切面自动对 `com.vortex` 包下的 Controller 返回值中的标注字段进行脱敏处理。

```java
public class UserVO {
    @Desensitized(type = SensitiveType.MOBILE)
    private String phone;
}
```

**Excel 读取示例：**

```java
ExcelReader reader = ExcelReader.builder()
    .inputStream(inputStream)
    .startRowNum(1)       // 数据起始行
    .fields(fields)       // ExcelImportField 列表
    .rowValidateFunction((rows, currentRow) -> { /* 行级校验 */ })
    .rowsValidateFunction(rows -> { /* 整体校验 */ })
    .build();
List<ExcelImportRow> rows = reader.readRows();
```

---

## 2. Web 通用模块

### 2.1 hw-cloud-vfs-common-web — Web 通用组件

**何时引入：** 需要统一异常处理、Token 认证过滤器、用户信息获取、RestTemplate 调用的业务系统。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `TokenFilter` | 全局 Token 验证过滤器（`@WebFilter`） |
| `ExceptionAdvice` | 全局异常处理（`@ControllerAdvice`） |
| `BaseController` | 基础 Controller（提供 `getClassPath` 接口） |
| `AuthUtils` | 从请求上下文获取 token/tenantId/userId |
| `RestTemplateComponent` | 连接池化的 RestTemplate 封装（基于 Apache HttpClient 5，支持负载均衡、SSL 跳过验证） |
| `LanguageUtils` | 多语言（i18n）工具 |
| `RestResultUtil` | REST 结果构建工具 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-common-web</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**关键配置：**

- 启动类需要配置 `@ServletComponentScan(basePackages = "com.vortex")` 以激活 `TokenFilter`
- `TokenFilter` 支持三种传 token 方式：`Authorization` 头（Bearer 格式）、`access_token` 参数、`token` 参数
- 通过环境变量控制行为：
  - `VORTEX_CHECK_TOKEN_ENABLED=false` 关闭 token 校验
  - `VORTEX_CHECK_USER_ENABLED=false` 关闭用户 ID 一致性校验
  - `VORTEX_LOCALE_ENABLED=true` 开启多语言支持
  - `VORTEX_SHOW_EXCEPTION_ENABLED=true` 在异常响应中显示详细异常
- 接口路径白名单通过 `ignore_paths` / `not_ignore_paths` 配置项控制
- SDK 接口白名单通过 `vortex.sdk.header-key` / `vortex.sdk.header-value` 配置

**RestTemplateComponent 配置：**
```yaml
restTemplate:
  remote:
    maxConnTotal: 10000        # 连接池最大连接数
    maxConnPerRoute: 500       # 单个主机最大连接数
    connectTimeout: 2000       # 连接超时 ms
    readTimeout: 30000         # 读取超时 ms
    connectionRequestTimeout: 2000  # 连接请求超时 ms
```

**依赖注意：** 本模块依赖 `cas-server-ui`，需要 CAS 服务可用，否则启动会失败。如果不需要 CAS 认证，请联系管理员排除该依赖。

---

### 2.2 hw-cloud-vfs-lite-config — 全局配置模块

**何时引入：** 需要使用 Nacos 配置中心/注册中心、Jasypt 配置加密、Undertow Web 容器、Druid 数据源的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `UndertowConfig` | Undertow 容器的 URL 特殊字符/编码兼容配置（仅在 Undertow 可用时生效） |

**引入的 Starter：**
- Nacos 配置中心 + 服务发现（`spring-cloud-starter-alibaba-nacos-config/discovery`）
- 配置加密 Jasypt（`jasypt-spring-boot-starter`）
- Undertow 容器（替代 Tomcat）
- Druid 连接池（`druid-spring-boot-3-starter`）
- MySQL 驱动
- Logstash 日志编码器

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-config</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

引入后自动生效，无需额外编码。通过 `bootstrap.yml` / `application.yml` 配置 Nacos 和 Jasypt 相关参数。

---

## 3. 数据访问模块

### 3.1 hw-cloud-vfs-lite-data-common — 数据访问通用层

**何时引入：** 需要使用 MyBatis-Plus、JPA、空间数据类型处理、多数据库适配的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `GeometryTypeHandler` | MyBatis 空间数据类型处理器，支持 MySQL/PostgreSQL/Dameng/Kingbase/Highgo |
| `AbstractJsonArrayTypeHandler` | JSON 数组类型处理器 |
| `AbstractJacksonArrayTypeHandler` | Jackson JSON 数组类型处理器 |
| `EscapeLikeInnerInterceptor` | MyBatis-Plus LIKE 查询特殊字符自动转义（`_`、`%`、`\`） |
| `PageUtils` | 分页工具 |
| `TableUtils` | 表工具（注解映射等） |
| `VortexPostgreSQLDialect` | Hibernate PostgreSQL 方言（修复 `\` 转义问题） |
| `DamengDruidFilter` | 达梦数据库 Druid 过滤器（WallFilter SQL 解析兼容） |
| `KingbaseDruidFilter` | 金仓数据库 Druid 过滤器 |
| `HighgoDruidFilter` | 瀚高数据库 Druid 过滤器 |
| `ColumnDefinitionDTO` / `IndexDefinitionDTO` / `TableDefinitionDTO` | 数据库元数据 DTO（支持 Builder 模式动态建表） |
| `TableUtils` | 动态 DDL 工具类（根据 TableDefinitionDTO 自动建表/删表） |
| `DmUtil` | 达梦数据库工具类（获取表信息、根据环境变量 `VORTEX_DM_GEO_VERSION` 获取空间函数前缀） |
| `DamengDruidFilter` | 达梦数据库 Druid WallFilter SQL 语法转换（GROUP_CONCAT→LISTAGG, IF→CASE, 空间函数 dmgeo 前缀适配等） |
| `KingbaseDruidFilter` | 金仓数据库 Druid WallFilter SQL 语法转换（空间函数适配、JSON 操作符适配） |
| `HighgoDruidFilter` | 瀚高数据库 Druid WallFilter SQL 语法转换（通过 `VORTEX_RDS_TYPE=highgo` 启用） |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-data-common</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**GeometryTypeHandler 使用：** 在 MyBatis 实体或 XML 映射中直接使用，自动根据数据库类型适配空间数据格式。

**瀚高数据库适配：** 设置环境变量 `VORTEX_RDS_TYPE=highgo` 以启用瀚高 MySQL 兼容模式的 WKT 文本解析。

**Druid 过滤器说明：** 本模块提供了三个 Druid FilterEventAdapter，自动注册为 Spring Bean，在 Druid WallFilter 执行 SQL 语法检查前对 SQL 进行数据库方言适配转换。这对于达梦/金仓/瀚高等数据库兼容 MySQL 语法场景非常重要。瀚高过滤器通过环境变量 `VORTEX_RDS_TYPE=highgo` 激活。

**Hibernate Schema 补丁：** 本模块通过复制覆盖了 `org.hibernate.tool.schema.internal.StandardTableMigrator` 和 `GroupedSchemaMigratorImpl`（来自 Hibernate 6.6），修复了 Hibernate 自动建表时的达梦兼容性问题和 Geometry 类型处理。同时还复制覆盖了 MyBatis-Plus 的 `DbType` 枚举，新增了 `dm` 和 `kingbase` 数据库类型。

---

### 3.2 hw-cloud-vfs-lite-data — 数据访问配置模块

**何时引入：** 需要 MyBatis-Plus 自动配置、基础实体模型（逻辑删除、自动填充）的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `MybatisPlusConfig` | MyBatis-Plus 拦截器/插件配置（分页、乐观锁、Like 转义、逻辑删除修复） |
| `CustomInnerInterceptor` | 逻辑删除时自动追加 `update_time` 更新 |
| `AbstractBaseModel` | 基础实体超类（id、tenantId、createTime、updateTime）|
| `AbstractBaseDeleteModel` | 含逻辑删除的基础实体（extends AbstractBaseModel，增加 `deleted` 字段） |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-data</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

实体类继承 `AbstractBaseModel` 即可获得：
- `id`（雪花算法自动生成）
- `tenantId`（租户 ID）
- `createTime`（插入时自动填充）
- `updateTime`（插入/更新时自动填充）

需要逻辑删除时继承 `AbstractBaseDeleteModel`，额外获得 `deleted` 字段（`@TableLogic`）。

**MyBatis-Plus 拦截器链：**
1. `CustomInnerInterceptor` — 逻辑删除时自动追加 `update_time=now()`
2. `EscapeLikeInnerInterceptor` — LIKE 查询自动转义特殊字符
3. `PaginationInnerInterceptor` — 分页
4. `OptimisticLockerInnerInterceptor` — 乐观锁

---

### 3.3 hw-cloud-vfs-lite-data-geometry — 空间数据管理

**何时引入：** 需要使用空间数据（点位、区域面等）的 CRUD 管理的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `GeometryInfo` | 空间信息实体（geometry 字段 + 坐标系 + 形状类型） |
| `GeometryInfoMapper` | 空间信息 MyBatis Mapper |
| `GeometryInfoService` / `GeometryInfoServiceImpl` | 空间信息 CRUD 服务 |
| `GeometryInfoConfig` | 空间信息配置 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-data-geometry</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

直接注入 `GeometryInfoService` 使用，提供空间数据的保存、查询、更新、删除能力。依赖 LBS SDK 坐标转换服务。

---

## 4. 缓存模块

### 4.1 hw-cloud-vfs-lite-redis — Redis 集成

**何时引入：** 需要使用 Redis 缓存、分布式锁（Redisson）的项目。

**提供的能力：**
- 引入 `spring-boot-starter-data-redis`（自动配置 RedisTemplate）
- 引入 `commons-pool2`（连接池）

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-redis</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

在 `application.yml` 中配置 Redis 连接信息即可，Spring Boot 自动配置 `StringRedisTemplate` 和 `RedisTemplate`。

---

### 4.2 hw-cloud-vfs-lite-ehcache — Ehcache 集成

**何时引入：** 需要使用本地缓存（不需要 Redis 分布式缓存的场景）。

**提供的能力：**
- 引入 `spring-boot-starter-cache`
- 引入 Jakarta 版本的 `ehcache`

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-ehcache</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

在 `src/main/resources/` 下添加 `ehcache.xml` 配置文件，使用 `@Cacheable`、`@CacheEvict` 等 Spring Cache 注解即可。

---

## 5. 加解密模块

### 5.1 hw-cloud-vfs-lite-crypto — 加解密核心

**何时引入：** 需要数据加密/解密、Hmac 签名的项目（如等保合规要求）。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `Crypto` | 加解密接口（encryptStr、decryptStr、createHmac、validateHmac） |
| `CryptoFactory` | 加解密工厂，根据配置自动初始化加解密实现 |
| `CryptoConfig` | 加解密配置（`vortex.crypto.provider`） |

**支持的密码机供应商：**

| Provider 名称 | 供应商 | 典型项目 |
|---|---|---|
| `vortex` | 伏泰自研（SM4 加解密 + HmacSM3） | 默认 |
| `westone` | 卫士通 | 吴川项目 |
| `cipheroncloud` | 云上密码 | 鹰潭项目 |
| `qingdaogovcloud` | 青岛政务云 | 青岛无废项目 |
| `swxacrypto` | 三未信安 | 上海无废项目 |
| `swxaxsjps` | 三未信安 | 萧山节排水 |
| `swxayc` | 三未信安 | 盐城综管服项目 |
| `swxarestful` | 三未信安 RESTful | 茂名城管项目 |
| `ideabank` | 意源 | 扬州环卫项目 |
| `flksec` | 弗兰科信息 | 绍兴新污染物项目 |
| `neteds` | 信安世纪 | 绵阳游仙住建项目 |
| `topsec` | 天融信 | 无锡垃圾分类项目 |
| `ccsp` | CCSP | 深圳项目 |
| `shxwrw` | - | 特定项目 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-crypto</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**配置：**

```yaml
vortex:
  crypto:
    provider: vortex  # 选择密码机供应商
    enc-key-store-path: /path/to/keystore  # 加密密钥路径
    hmac-key-store-path: /path/to/keystore  # Hmac密钥路径
```

**代码使用：**

```java
// 静态方法调用，无需注入
String encrypted = CryptoFactory.encryptStr("plaintext");
String decrypted = CryptoFactory.decryptStr(encrypted);
String hmac = CryptoFactory.createHmac("data");
boolean valid = CryptoFactory.validateHmac("data", hmac);
```

**注意：** 如果未配置 `vortex.crypto.provider`，`CryptoFactory` 不会初始化密码机，加密/解密会原样返回明文（不安全的降级行为，仅用于开发/测试环境）。

---

### 5.2 hw-cloud-vfs-lite-crypto-data — 数据库加解密

**何时引入：** 需要在数据库层面自动对字段进行加解密（透明加解密）。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `CryptoTypeHandler` | MyBatis TypeHandler，在 SQL 参数和结果映射时自动加/解密 |
| `CryptoAttributeConverter` | JPA `AttributeConverter`，在实体属性与数据库列之间自动加/解密 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-crypto-data</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**在 MyBatis 中使用 TypeHandler：**

```java
@TableField(typeHandler = CryptoTypeHandler.class)
private String encryptedField;
```

**在 JPA 中使用 AttributeConverter：**

```java
@Convert(converter = CryptoAttributeConverter.class)
private String encryptedField;
```

**注意：** 存储到数据库的是密文，从数据库读出时自动解密。依赖 `hw-cloud-vfs-lite-crypto` 模块，需要先配置好 `vortex.crypto.provider`。

---

## 6. Excel 模块

### 6.1 hw-cloud-vfs-lite-excel — Excel 导入导出

**何时引入：** 需要 Excel 文件导入（带校验）和异步导出功能。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `@ExcelImport` | 标记 Excel 导入的 DTO 类（配置标题行、数据起始行） |
| `@ImportField` | 标记导入字段（列索引、列标题、是否必填、类型转换器、校验规则） |
| `@PatternCheck` / `@MaxCheck` / `@MinCheck` 等 | 内置校验注解 |
| `ExcelAnnotationImportReader` | 基于注解的 Excel 读取器，自动校验并输出错误行 |
| `ExcelAsyncExporter` | 异步 Excel 导出器，分页获取数据 + 导出日志 |
| `IExportDataFetcher<T>` | 数据获取接口，实现 `fetchNext()` 分页返回数据 |
| `IExcelFileStore` / `RedisExcelFileStore` | 文件存储接口及 Redis 实现，用于临时存储导出文件 |
| `ExportLogService` / `ExportLog` | 导出日志管理 |
| `ExcelCommonController` | 通用 Excel 下载接口（`common/excel/downloadTempExcelFile`） |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-excel</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**Excel 导入示例：**

```java
// 1. 定义导入 DTO
@ExcelImport(titleIndex = 0, startRow = 1)
public class UserImportDTO {
    @ImportField(title = "姓名", required = true)
    private String name;

    @ImportField(title = "年龄", checkBy = @MaxCheck(value = 150))
    private Integer age;
}

// 2. 读取导入文件
ExcelAnnotationImportReader<UserImportDTO> reader =
    ExcelAnnotationImportReader.<UserImportDTO>builder()
        .inputStream(file.getInputStream())
        .fileStore(excelFileStore)
        .rowValidateFunction((rows, currentRow) -> { /* 自定义行校验 */ })
        .build(UserImportDTO.class);
List<ExcelImportRow> rows = reader.readRows();
if (reader.hasError()) {
    String errorFileKey = reader.writeError();  // 返回带错误信息的文件key
}
```

**异步导出示例：**

```java
// 1. 实现数据获取器
IExportDataFetcher<User> fetcher = () -> {
    // 分页查询逻辑
    return userService.fetchNextPage();
};

// 2. 调用异步导出
ExportLogDTO exportLog = excelAsyncExporter.exportBigDataAsync(
    tenantId, userId, "unique-key",
    "用户列表", "xlsx", downloadUrl, 7,
    columnJson, fetcher
);

// 3. 前端轮询导出结果
ExportLogResponseDTO status = exportLogService.findById(exportLog.getId());
```

**注意：** 导出文件存储在 Redis 中，需要配置 `spring-boot-starter-data-redis`。

---

## 7. 导出模块

### 7.1 hw-cloud-vfs-lite-export — 导出日志管理

**何时引入：** 需要统一管理导出日志（记录导出历史、查询导出状态）的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `ExportLog` | 导出日志实体 |
| `ExportLogMapper` | 导出日志 Mapper |
| `ExportLogService` / `ExportLogServiceImpl` | 导出日志 CRUD |
| `ExportInfoController` | 导出日志查询/下载接口 |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-export</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

提供 `ExportLog` 实体和对应的 Service/Mapper，可直接继承使用或通过 `ExportInfoController` 提供查询/下载接口。

---

## 8. 分库分表模块

### 8.1 hw-cloud-vfs-lite-shardingsphere — ShardingSphere 聚合模块

**何时引入：** 需要分库分表功能的项目，本模块聚合了所有数据库方言子模块。

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-shardingsphere</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

引入后自动注册达梦、金仓、PostgreSQL 的 ShardingSphere JDBC 支持。在 `application.yml` 中按照 ShardingSphere JDBC 标准配置分片规则即可。

**注意：** ShardingSphere 5.5.2 原生不支持达梦和金仓数据库，子模块通过 SPI 机制扩展了这两种数据库的支持。

---

### 8.2 hw-cloud-vfs-lite-shardingsphere-dm — 达梦数据库 ShardingSphere

**何时引入：** 使用达梦数据库且需要分库分表。无需直接引入，通过聚合模块引入即可。

**SPI 注册：**
- `DmDatabaseType` — 数据库类型（`jdbc:dm://` 前缀）
- `DmParserFacade` — SQL 解析器外观
- `DmStatementVisitorFacade` — SQL 语句访问器
- `DmConnectionPropertiesParser` — 连接属性解析器
- `DmMetaDataLoader` — 元数据加载器
- `DmDatabaseMetaData` — 数据库元数据

---

### 8.3 hw-cloud-vfs-lite-shardingsphere-kingbase — 金仓数据库 ShardingSphere

**何时引入：** 使用金仓数据库且需要分库分表。无需直接引入，通过聚合模块引入即可。

**SPI 注册：**
- `KingbaseDatabaseType` — 数据库类型（`jdbc:kingbase8://` 前缀）
- `KingbaseParserFacade` — SQL 解析器外观
- `KingbaseStatementVisitorFacade` — SQL 语句访问器
- `KingbaseConnectionPropertiesParser` — 连接属性解析器
- `KingbaseMetaDataLoader` — 元数据加载器
- `KingbaseDatabaseMetaData` — 数据库元数据

---

### 8.4 hw-cloud-vfs-lite-shardingsphere-postgresql — PostgreSQL ShardingSphere 元数据覆盖

**何时引入：** 使用 PostgreSQL 且 MySQL 兼容模式下需要自定义默认 Schema。无需直接引入，通过聚合模块引入即可。

**提供的能力：**

`PostgreSQLDatabaseMetaData` — 覆盖了 ShardingSphere 原生 PostgreSQL 数据库元数据（同名类，同包路径），实现了以下增强：
- 新增 `SMALLINT`、`INT`、`BIGINT`、`BOOL` 等额外数据类型映射
- 通过环境变量 `VORTEX_MYSQL_SCHEMA` 或 Spring 属性设置默认 Schema
- 支持不带 Schema 前缀的表名自动解析（对 MySQL 迁移到 PostgreSQL 的场景非常重要）

**配置：**
```bash
export VORTEX_MYSQL_SCHEMA=public
```

---

## 9. 定时任务模块

### 9.1 hw-cloud-vfs-lite-xxl-job — XXL-JOB 集成

**何时引入：** 需要分布式定时任务调度的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `XxlJobConfig` | XXL-JOB 执行器自动配置（`xxl.job.*`） |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-xxl-job</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**配置：**

```yaml
xxl:
  job:
    access-token: your-token
    admin:
      addresses: http://xxl-admin:8080/xxl-job-admin
    executor:
      app-name: your-app-name
      ip:           # 留空自动获取
      port: 9999
      log-path: /data/applogs/xxl-job/jobhandler
      log-retention-days: 30
```

**任务开发示例：**

```java
@XxlJob("demoJobHandler")
public void demoJobHandler() {
    // 业务逻辑
}
```

**注意：** 使用伏泰定制版：`com.xuxueli:xxl-job-core-vortex`。

---

## 10. 防重复提交模块

### 10.1 hw-cloud-vfs-lite-norepeatsubmit — 防重复提交

**何时引入：** 需要防止表单重复提交、接口幂等保护的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `@ActionTicketVerify` | 防重复提交注解（标记在方法上） |
| `ActionTicketAspect` | AOP 切面，校验和消费 ticket |
| `ActionTicketComponent` | Ticket 生成和校验（基于 Redis） |
| `ActionTicketBaseController` | 提供 ticket 生成接口的基础 Controller |

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-norepeatsubmit</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

**流程：**

1. 前端在提交前调用 `ActionTicketBaseController` 获取 ticket（存储在 Redis，有效期 1 小时）
2. 前端提交时在 `ticket` 请求头传入 ticket
3. 后端方法加 `@ActionTicketVerify` 注解，AOP 自动校验并删除 Redis 中的 ticket
4. 如果重复提交（ticket 已不存在），返回错误信息

```java
@PostMapping("/submit")
@ActionTicketVerify
public RestResultDTO<Void> submit(@RequestBody FormData formData) {
    // 业务逻辑
}
```

**注意：** 依赖 Redis（`hw-cloud-vfs-lite-redis`）。

---

## 11. CAS 模块

### 11.1 cas-server-ui — CAS 服务 Feign 客户端

**何时引入：** 需要与 CAS 单点登录服务交互（获取 token、校验 token、退出登录等）的项目。

**提供的能力：**

| 类/包 | 用途 |
|-------|------|
| `ICasServerFeignClient` | CAS 服务 Feign 接口 |
| `CasServerFeignClientImpl` | 基于 RestTemplate 的实现 |
| `CasServerFeignConstants` | CAS 常量 |

**提供的方法：**
- `getAccessToken` — 获取 access_token（支持 Bearer token 或 HttpHeaders 方式）
- `getUserByToken` — 根据 token 获取用户信息
- `checkToken` — 校验 token 是否有效
- `logout` — 注销 token
- `removeToken` — 批量删除用户 token

**使用方式：**

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>cas-server-ui</artifactId>
    <version>2.0.0-SNAPSHOT</version>
</dependency>
```

直接注入 `ICasServerFeignClient` 使用。

**注意：** `hw-cloud-vfs-common-web` 的 `TokenFilter` 依赖此模块进行 token 校验。如果不需要 CAS 认证的场景，需要自定义 Feign 实现或排除此依赖。

---

## 12. 已废弃模块（Deprecated）

以下模块为新版本中已被替代，**不建议新项目使用**，仅用于兼容老代码：

| 模块 | 替代模块 | 说明 |
|------|----------|------|
| `hw-cloud-vfs-lite-deprecated` | `hw-cloud-vfs-lite-data` + `hw-cloud-vfs-lite-data-common` | 旧版 MyBatis-Plus 配置、Hibernate Repository、旧版 BaseModel |
| `hw-cloud-vfs-lite-deprecated-export` | `hw-cloud-vfs-lite-export` | 旧版导出日志（与新版包结构不同） |
| `hw-cloud-vfs-lite-deprecated-geometry` | `hw-cloud-vfs-lite-data-geometry` | 旧版空间数据管理（与新版包结构不同） |

**主要区别：**
- 旧版包名为 `com.vortex.cloud.vfs.data.*` / `com.vortex.cloud.vfs.geometry.*`
- 新版包名为 `com.vortex.cloud.vfs.lite.data.*` / `com.vortex.cloud.vfs.lite.geometry.*`
- 旧版 BaseModel 使用自增 ID 和 JPA/Hibernate 方式，新版使用 MyBatis-Plus 雪花 ID

---

## 模块依赖关系图

```
hw-cloud-vfs-common-utils               (最底层工具库)
    ↑
hw-cloud-vfs-lite-base                  (基础DTO、工具类、注解)
    ↑                                        ↑
    ├── hw-cloud-vfs-lite-data-common   (数据类型处理器、方言、拦截器)
    │       ↑
    │       ├── hw-cloud-vfs-lite-data  (MP配置、基础实体)
    │       │       ↑
    │       │       ├── hw-cloud-vfs-lite-excel     (Excel导入导出)
    │       │       ├── hw-cloud-vfs-lite-export    (导出日志)
    │       │       └── hw-cloud-vfs-lite-data-geometry (空间数据)
    │       │
    │       └── hw-cloud-vfs-lite-deprecated (旧版数据层)
    │               ├── hw-cloud-vfs-lite-deprecated-export
    │               └── hw-cloud-vfs-lite-deprecated-geometry
    │
    ├── hw-cloud-vfs-lite-crypto-data   (依赖 crypto + data-common)
    │
    └── hw-cloud-vfs-lite-norepeatsubmit (依赖 base + redis)

hw-cloud-vfs-common-web                 (依赖 common-utils + cas-server-ui)
hw-cloud-vfs-lite-ehcache               (独立，Spring Cache 集成)
hw-cloud-vfs-lite-redis                 (独立，Spring Data Redis)
hw-cloud-vfs-lite-config                (独立，Nacos+Undertow+Jasypt)
hw-cloud-vfs-lite-crypto                (独立，多密码机支持)
hw-cloud-vfs-lite-xxl-job               (独立，XXL-JOB集成)
cas-server-ui                           (独立，CAS Feign调用)

hw-cloud-vfs-lite-shardingsphere        (聚合 dm + kingbase + postgresql)
    ├── hw-cloud-vfs-lite-shardingsphere-dm
    ├── hw-cloud-vfs-lite-shardingsphere-kingbase
    └── hw-cloud-vfs-lite-shardingsphere-postgresql
```

---

## 快速入门：典型业务系统依赖清单

### 基础 Web 项目

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-config</artifactId>
</dependency>
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-base</artifactId>
</dependency>
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-common-web</artifactId>
</dependency>
```

### 数据库 + 缓存项目

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-data</artifactId>
</dependency>
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-redis</artifactId>
</dependency>
```

### 加入分库分表

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-shardingsphere</artifactId>
</dependency>
```

### 加入 Excel 导入导出

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-excel</artifactId>
</dependency>
```

### 加入定时任务

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-xxl-job</artifactId>
</dependency>
```

### 加入数据加解密

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-crypto</artifactId>
</dependency>
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-crypto-data</artifactId>
</dependency>
```

### 加入防重复提交

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-vfs-lite-norepeatsubmit</artifactId>
</dependency>
```
