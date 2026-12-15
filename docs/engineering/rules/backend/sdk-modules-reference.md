# HW Cloud SDK 模块参考文档

> **项目**: `hw-cloud-sdk` (v1.3.0-SNAPSHOT)
> **Group ID**: `com.vortex.cloud`
> **构建工具**: Maven (多模块)
> **文档生成日期**: 2026-06-16

---

## 目录

1. [快速开始](#1-快速开始)
2. [UMS — 用户管理系统](#2-ums--用户管理系统)
3. [Device — 设备管理](#3-device--设备管理)
4. [JCSS — 基础设施](#4-jcss--基础设施)
5. [File — 文件管理](#5-file--文件管理)
6. [CMD — 设备反控](#6-cmd--设备反控)
7. [Flowable — 工作流](#7-flowable--工作流)
8. [DingTalk — 钉钉集成](#8-dingtalk--钉钉集成)
9. [Event — 事件管理](#9-event--事件管理)
10. [LBS — 位置服务](#10-lbs--位置服务)
11. [PBGL — 评定管理](#11-pbgl--评定管理)
12. [Video — 视频监控](#12-video--视频监控)
13. [ZhSW-XCGL — 巡查管理](#13-zhsw-xcgl--巡查管理)
14. [ZhSW-RYGL — 人员管理](#14-zhsw-rygl--人员管理)
15. [ZhSW-PSFW — 配套服务](#15-zhsw-psfw--配套服务)
16. [ZhSW-JCSS-V2 — 水务基础设施V2](#16-zhsw-jcss-v2--水务基础设施v2)
17. [ZhSW-JCYJ — 检测检验](#17-zhsw-jcyj--检测检验)
18. [ZhSW-CQAQSC — 重庆安全生产](#18-zhsw-cqaqsc--重庆安全生产)
19. [通用配置参考](#19-通用配置参考)

---

## 1. 快速开始

### 1.1 项目概述

本项目是公司微服务体系的 **SDK 聚合工程**。每个 `*-remote` 模块对应一个后端微服务，提供对该微服务的 HTTP 调用封装。

**使用三步走**:
1. 引入对应模块的 Maven 依赖
2. 配置目标微服务的 URL
3. 注入 SDK 提供的 Service Bean 即可调用

### 1.2 添加 Maven 依赖

**推荐方式 — 引入 BOM**:

```xml
<dependencyManagement>
    <dependencies>
        <dependency>
            <groupId>com.vortex.cloud</groupId>
            <artifactId>hw-cloud-sdk-bom</artifactId>
            <version>1.3.0-SNAPSHOT</version>
            <type>pom</type>
            <scope>import</scope>
        </dependency>
    </dependencies>
</dependencyManagement>

<dependencies>
    <!-- 按需添加 -->
    <dependency>
        <groupId>com.vortex.cloud</groupId>
        <artifactId>hw-cloud-sdk-ums-remote</artifactId>
    </dependency>
    <dependency>
        <groupId>com.vortex.cloud</groupId>
        <artifactId>hw-cloud-sdk-device-remote</artifactId>
    </dependency>
</dependencies>
```

**直接引入**:

```xml
<dependency>
    <groupId>com.vortex.cloud</groupId>
    <artifactId>hw-cloud-sdk-ums-remote</artifactId>
    <version>1.3.0-SNAPSHOT</version>
</dependency>
```

### 1.3 基础配置

```yaml
vortex:
  sdk:
    header-key: vtx-sdk
    header-value: 29A0D23F4B99A05D8B2580F00A3302C3
  rest:
    url:
      ums: http://ums-service:8080
      device: http://device-service:8080
      jcss: http://jcss-service:8080
      file: http://file-service:8080
      # ... 按需配置
```

### 1.4 调用模式

所有模块遵循统一模式，以 UMS 为例：

```java
@Autowired
private IUmsService umsService;

public void example(String tenantId) {
    List<TenantDTO> tenants = umsService.getAllTenant();
    TenantDetailDTO detail = umsService.getTenantById("xxx");
}
```

### 1.5 认证头说明

| 模块 | 认证头 | 说明 |
|------|:------:|------|
| UMS | `vtx-sdk` + `tenantId` | 全部方法 |
| Device | `vtx-sdk` + `tenantId` + 可选 `userId` | 大部分方法 |
| JCSS | `vtx-sdk` + `tenantId` | 全部方法 |
| File | `vtx-sdk` + `tenantId` | tenant 相关方法 |
| LBS | 无 | — |
| DingTalk | 无 | 使用 access_token |
| 其他 | `vtx-sdk` + `tenantId` | 大部分 |

---

## 2. UMS — 用户管理系统

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-ums-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IUmsService` |
| **实现类** | `com.vortex.cloud.sdk.ums.remote.UmsServiceImpl` |
| **配置 Key** | `vortex.rest.url.ums` |

### 2.1 租户管理

```java
/** 获取所有租户 */
List<TenantDTO> getAllTenant();

/** 根据ID获取租户详情 */
TenantDetailDTO getTenantById(String id);
```

### 2.2 行政区划

```java
/** @deprecated 使用含ignoreCoordinate的重载版本 */
@Deprecated
List<DivisionDTO> getDivisionList(String tenantId, Boolean containsRoot,
    String parentId, Integer level);

/** 获取行政区划列表 */
List<DivisionDTO> getDivisionList(String tenantId, Boolean containsRoot,
    String parentId, Integer level, Boolean ignoreCoordinate, String coordinateType);

/** 获取子行政区划树 */
CloudDivisionTreeDTO getDivisionChild(String tenantId, String divisionId);

/** 根据层级获取行政区划 */
List<CloudDivisionDTO> listDivisionByLvl(String lvl);

/** 根据ID获取行政区划 */
DivisionDTO getTenantDivisionById(String id);

/** 行政区划搜索列表 */
List<TenantDivisionSimpleVO> divisionList(String tenantId, TenantDivisionQueryDTO queryDTO);

/** 根据用户ID获取其行政区划ID集合 */
Set<String> getDivisionIdByUserId(String tenantId, String userId);
```

### 2.3 部门/组织

```java
/** 加载部门列表 */
List<DeptOrgDTO> loadDepartments(String tenantId);

/** 查询组织列表 */
List<DeptOrgDetailDTO> findOrgList(String tenantId);

/** 查询指定节点的组织列表 */
List<DeptOrgDetailDTO> findOrgList(String tenantId, String deptId);

/** @deprecated */
@Deprecated
List<DeptOrgDetailDTO> loadDepartmentsWithPermission(String userId, Boolean isControlPermission);

/** 添加部门 */
void addDept(String tenantId, String userId, CloudOrganizationDTO dto);

/** 更新部门 */
void updateDept(String tenantId, String userId, CloudOrganizationDTO dto);

/** 删除部门 */
void deleteDept(String tenantId, String userId, Set<String> ids);

/** 根据权限加载组织树 */
DeptOrgTreeDTO loadOrgTreeByPermission(String tenantId, String userId, String isControlPermission);

/** 查询扩展组织列表 */
List<CloudOrganizationExtendDTO> findExtendOrgList(String tenantId, String deptId, String depType);

/** 获取组织-公司列表 */
List<CloudOrganizationExtendCompanyDTO> getOrgCompanyList(String tenantId,
    CloudOrganizationExtendQueryDTO queryDTO);

/** 获取组织-公司详情 */
CloudOrganizationExtendCompanyDTO getOrgCompany(String id);

/** 根据统一社会信用代码获取组织-公司 */
CloudOrganizationExtendCompanyDTO getOrgCompanyByUnifiedSociety(String id);

/** 保存组织-公司 */
String saveOrgCompany(CloudOrganizationExtendCompanyDTO dto);

/** 更新组织-公司 */
void updateOrgCompany(CloudOrganizationExtendCompanyDTO dto);

/** 删除组织-公司 */
void deleteOrgCompany(String tenantId, String userId, Set<String> ids);
```

### 2.4 人员/用户

```java
/** 获取租户下所有人员 */
List<UserStaffDetailDTO> getusersbycondiction(String tenantId);

/** 根据用户名查询人员 */
List<UserStaffDetailDTO> getusersbycondiction(String tenantId, String userName);

/** 根据角色编码查询用户 */
List<UserStaffDTO> listUserInfoByTenanIdAndRoleCode(String tenantId, String roleCode);

/** 根据用户ID列表获取员工信息 */
Map<String, CloudStaffDTO> getStaffsByUserIds(List<String> ids);

/** 获取租户下所有员工(简化) */
List<CloudStaffDTO> loadStaffsByFilter(String tenantId);

/** 添加员工 */
CloudStaffDTO addStaff(CloudStaffDTO staff);

/** 更新员工 */
CloudStaffDTO updateStaff(CloudStaffDTO staff);

/** 删除员工及关联用户 */
void deleteStaffAndUser(String staffId);

/** 通过组织ID快速添加员工 */
String addStaffWithOrgId(String tenantId, String orgId, String name, String phone);

/** 获取员工 (by userIds) */
Map<String, CloudStaffDTO> getStaffsByUserIds(List<String> ids);

/** 启用用户 */
void enableUserByStaffId(String tenantId, Set<String> staffIds);

/** 禁用用户 */
void disableUserByStaffId(String tenantId, Set<String> staffIds);

/** 检查员工是否存在 */
Boolean checkStaffExist(String tenantId, String staffId, String key, String value);

/** 根据手机号查询员工 */
CloudStaffVO getStaffByPhone(String tenantId, String phone);

/** 部分更新员工字段 */
void updateStaffPartial(String tenantId, Map<String, Object> map);

/** 根据员工ID获取用户 */
CloudUserDTO getUserByStaffId(String tenantId, String staffId);

/** 更新用户 */
void updateUser(CloudUserDTO user);

/** 获取简易员工列表 */
List<SimpleStaffDTO> loadSimpleStaffs(String tenantId);

/** 获取简易用户列表 */
List<SimpleUserDTO> loadSimpleUsers(String tenantId);

/** 获取同步员工信息 */
List<SyncStaffInfoDTO> getSyncStaffs(String tenantId, String lastChangeTime, String workTypeCode);
```

### 2.5 角色权限

```java
/** 获取用户角色 */
List<RoleDTO> getrolesbyuserid(String userId);

/** @deprecated */
@Deprecated
void appendUserRole(String tenantId, String userId, Set<String> roleCodes);

/** 获取所有租户角色 */
List<TenantRoleDTO> listAllTenantRoles(String tenantId);

/** 保存租户角色 */
void saveTenantRole(String tenantId, TenantRoleDTO dto);

/** 更新租户角色 */
void updateTenantRole(String tenantId, TenantRoleDTO dto);

/** 删除租户角色 */
void deleteTenantRole(String tenantId, Set<String> roleIds);

/** 绑定角色-功能 */
void bindRoleFunction(String tenantId, String roleId, Set<String> systemIds, Set<String> functionIds);

/** 查询角色绑定的功能ID */
Set<String> roleBindFunctionIds(String tenantId, String roleId, String systemId);

/** 列出用户绑定的租户角色 */
List<UserBindTenantRoleDTO> listUserBindTenantRole(String bindUserId);

/** 绑定用户-租户角色 */
void bindTenantRole(String bindUserId, Set<String> roleIds);

/** 获取用户权限 */
UserPermissionDTO getUserPermission(String queryUserId);

/** 获取数据权限 */
UserDataPermissionVO getDataPermission(String queryUserId);

/** 检查用户是否拥有指定功能 */
Set<String> hasFunctions(String userId, Set<String> functionCodes);

/** 获取用户收藏ID列表 */
List<String> getUserFavoritesIds(String tenantId, String userId, Set<String> collectionTypes);

/** 获取资源权限 */
List<ResourcePermissionSdkVO> getPermission(String tenantId, String objectType,
    String objectId, String resourceType);

/** 根据角色查询绑定用户ID */
Set<String> listUserIdByRole(String tenantId, Set<String> roleIds, Set<String> roleCodes);

/** 角色分组列表 */
List<TenantRoleGroupDTO> listRoleGroup(String tenantId, String code, String name);
```

### 2.6 系统/菜单

```java
/** 系统列表 */
List<CloudSystemDTO> listSystem(String tenantId, Set<String> systemTypes,
    String systemCode, String systemName);

/** 保存系统 */
void saveSystem(String tenantId, CloudSystemDTO dto);

/** 更新系统 */
void updateSystem(String tenantId, CloudSystemDTO dto);

/** 删除系统 */
void deleteSystem(String tenantId, Set<String> ids);

/** 菜单列表 */
List<CloudMenuDTO> listMenu(String tenantId, CloudMenuQueryDTO dto);

/** 保存菜单 */
String saveMenu(String tenantId, CloudMenuDTO dto);

/** 更新菜单 */
void updateMenu(String tenantId, CloudMenuDTO dto);

/** 删除菜单 */
void deleteMenu(String tenantId, String ids);

/** 删除功能 */
void deleteFunction(String tenantId, String ids);

/** 获取菜单详情 */
CloudMenuDTO getMenuDetailById(String tenantId, String id);

/** 随机生成图标字体 */
void randomIconfont(String tenantId, String systemCode);

/** 菜单树 */
MenuTreeDTO menuTree(String systemId, Boolean hasFunction, String roleId);

/** 获取用户在某系统下的功能 */
List<FunctionDTO> getFunctionsByUsreIdAndSystem(String userId, String systemCode);

/** 自动生成菜单 */
void autoGenerateMenu(AutoGenerateMenuDTO dto);
```

### 2.7 工作要素

```java
/** 工作要素类型列表 */
List<WorkElementTypeDTO> workElementTypeQueryList(String tenantId, String code);

/** 保存工作要素类型 */
WorkElementTypeDTO workElementTypeSave(WorkElementTypeDTO dto);

/** 工作要素分页 */
DataStore<WorkElementListDTO> workElementPage(String tenantId, WorkElementSearchDTO searchDTO);

/** 工作要素列表 */
List<WorkElementListDTO> workElementList(String tenantId, WorkElementSearchDTO searchDTO);

/** 删除工作要素 */
void workElementDeleteByIds(String tenantId, Collection<String> ids);

/** 查询工作要素详情列表 */
List<WorkElementDetailDTO> workElementQueryList(String tenantId, String typeCode, String coordType);

/** 根据ID查询工作要素 */
List<WorkElementDTO> workElementFindByIds(String tenantId, Set<String> workElementIds, String coordType);

/** 保存工作要素 */
WorkElementDTO workElementSave(WorkElementDTO dto);

/** 更新工作要素 */
WorkElementDTO workElementUpdate(WorkElementDTO dto);
```

### 2.8 用户组件配置

```java
/** 查询所有用户组件配置 */
List<UserComponentConfigDTO> listAllUserComponentConfigDTO(String tenantId,
    UserComponentConfigSearchDTO searchDTO);

/** 保存用户组件配置 */
void saveUserComponentConfig(String tenantId, UserComponentConfigSaveDTO saveDTO);
```

### 2.9 考核组/主体

```java
/** 考核组列表 */
List<AssessmentGroupDTO> listAssessmentGroup(String tenantId, Set<String> deptOrgIds);

/** 考核主体列表 */
List<AssessmentSubjectDTO> listAssessmentSubject(String tenantId, Set<String> groupIds);
```

### 2.10 参数设置

```java
/** 根据参数类型编码获取参数 */
List<ParamSettingDTO> getByParamTypeCode(String tenantId, String paramTypeCode);

/** 批量获取参数 */
Map<String, List<ParamSettingDTO>> getParamByTypeCodes(String tenantId, List<String> paramTypeCodes);

/** 初始化参数类型 */
Boolean initParamType(String tenantId, InitParamTypeDTO initParamTypeDTO);

/** 更新参数 */
Boolean updateParams(String tenantId, UpdateParamsDTO updateParamsDTO);
```

### 2.11 第三方消息

```java
/** @deprecated */
@Deprecated
void sendThirdPlatformMessage(ThirdPlatformMessageSendDTO dto);

/** 发送第三方消息 */
void sendThirdMessage(ThirdMessageSendDTO dto);

/** 第三方消息分页 */
DataStore<ThirdMessageSdkVO> pageThirdMessage(ThirdMessageQuerySdkDTO queryDTO);

/** 第三方消息接收者分页 */
DataStore<ThirdMessageReceiverSdkVO> pageThirdMessageReceiver(String id);
```

### 2.12 天气预报

```java
/** 天气预报列表 */
List<WeatherForecastSDKVO> listForecast(WeatherForecastSDKQueryDTO queryDTO);

/** 保存天气预报 */
void saveForecast(WeatherForecastSDKSaveDTO saveDTO);
```

### 2.13 第三方平台用户

```java
/** 第三方平台用户列表 */
List<ThirdPlatformUserVO> thirdUserList(String tenantId, ThirdPlatformUserQueryDTO queryDTO);
```

---

## 3. Device — 设备管理

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-device-remote` |
| **配置 Key** | `vortex.rest.url.device` |

设备模块包含 **5 个子服务**。

### 3.1 IDeviceEntityService — 设备实体

**接口**: `com.vortex.cloud.sdk.api.service.IDeviceEntityService`

```java
/** 数据类型-下拉 */
List<SelectSdkVO> selectDeviceDataType();

/** 设备分页查询 */
DataStore<DeviceEntityVO> getDevicePageList(Pageable page, String tenantId,
    DeviceEntityQueryDTO query);

/** 设备列表查询 */
List<DeviceEntityVO> getDeviceList(String tenantId, DeviceEntityQueryDTO query);

/** 设备列表查询 (带userId) */
List<DeviceEntityVO> getDeviceList(String tenantId, String userId,
    DeviceEntityQueryDTO query);

/** 设备下拉列表 */
List<SelectSdkVO> getDeviceSelectList(String tenantId, DeviceEntityQueryDTO query);

/** 设备下拉列表 (带userId) */
List<SelectSdkVO> getDeviceSelectList(String tenantId, String userId,
    DeviceEntityQueryDTO query);

/** 获取设备基础信息 */
DeviceEntityBasicInfoVO getBasicInfo(String deviceId);

/** 新增/修改设备基础信息 */
String saveOrUpdateBasicInfo(String tenantId, DeviceEntityBasicInfoDTO dto);

/** 批量新增/修改设备基础信息 */
List<String> saveOrUpdateBasicInfoBatch(String tenantId,
    List<DeviceEntityBasicInfoDTO> dtoList);

/** 批量新增/修改设备全量扩展信息 */
List<String> saveOrUpdateDeviceFullExtendInfoBatch(String tenantId,
    List<DeviceEntityFullExtendInfoDTO> dtoList);

/** 删除设备 */
void deleteDevice(Set<String> ids);

/** 根据类型获取设备详情 */
JSONArray getDeviceDetailByType(String tenantId, String deviceType, Set<String> deviceIds);

/** 根据类型获取设备详情 (带userId) */
JSONArray getDeviceDetailByType(String tenantId, String userId,
    String deviceType, Set<String> deviceIds);

/** 根据类型获取设备详情 (使用QueryDTO) */
JSONArray getDeviceDetailByType(String tenantId, String userId,
    DeviceDetailSdkQueryDTO queryDTO);

/** 获取单个设备详情 */
JSONObject getDeviceDetail(String deviceId);

/** 保存/更新设备详情扩展字段 */
void saveOrUpdateDeviceDetail(JSONObject jsonObject);

/** 保存/更新设备绑定关系 */
void saveOrUpdateDeviceBinding(List<DeviceEntityBindingDTO> dtoList);

/** 多个设备绑定同一个基础设施 */
void saveDeviceByOneFacilityId(String tenantId, DeviceBindFacilityDTO dto);

/** 获取设备的绑定关系 */
List<DeviceEntityBindingDTO> getDeviceDeviceBinding(String deviceId);

/** 获取设备-对象绑定 */
List<DeviceObjectDTO> getDeviceObjectBinds(String dataType, Set<String> objectIds);

/** 查询设备-对象绑定关系 */
List<DeviceObjectDTO> findDeviceObjectBinds(String tenantId, DeviceObjectBindSearchDTO searchDTO);

/** 根据监测类型编码获取设备列表 */
List<DeviceMonitorBindDTO> getDeviceListByMonitorTypeCodes(String tenantId,
    DeviceMonitorBindQueryDTO query);

/** 获取设备图片和附件 */
List<DeviceEntityPhotoFileVO> getDeviceFile(Set<String> deviceIds);

/** 设备ID-基础设施ID映射 */
Map<String, DeviceEntityBindingDTO> deviceIdWithFacilityIdMap(Set<String> deviceIds);

/** 批量保存/更新设备维保状态 */
void saveOrUpdateDeviceEntityMaintenanceStatus(
    List<DeviceEntityMaintenanceStatusDTO> dtos);

/** 设备汇总统计 */
List<DeviceSummaryVO> summary(String tenantId, String userId,
    DeviceSummaryQueryDTO query);
```

### 3.2 IDeviceConfigService — 设备配置

**接口**: `com.vortex.cloud.sdk.api.service.IDeviceConfigService`

```java
/** 设备类型列表 */
List<DeviceTypeSdkVO> getDeviceTypeList(String tenantId, DeviceTypeSdkQueryDTO queryDTO);

/** 设备厂商分页 */
DataStore<DeviceFactorySdkVO> pageDeviceFactory(Pageable page, String tenantId,
    DeviceFactorySdkQueryDTO queryDTO);

/** 设备厂商列表 */
List<DeviceFactorySdkVO> listDeviceFactory(String tenantId, DeviceFactorySdkQueryDTO queryDTO);

/** 设备厂商下拉 */
List<SelectSdkVO> selectDeviceFactory(String tenantId);

/** 保存设备厂商 */
String saveDeviceFactory(DeviceFactorySdkDTO dto);

/** 设备型号分页 */
DataStore<DeviceModelSdkVO> pageDeviceModel(Pageable page, String tenantId,
    DeviceModelSdkQueryDTO queryDTO);

/** 设备型号下拉 */
List<SelectSdkVO> selectDeviceModel(String tenantId);

/** 保存设备型号 */
String saveDeviceModel(DeviceModelSdkDTO dto);

/** 设备用途分页 */
DataStore<DevicePurposeSdkVO> pageDevicePurpose(Pageable page, String tenantId,
    DevicePurposeSdkQueryDTO queryDTO);

/** 设备用途下拉 */
List<SelectSdkVO> selectDevicePurpose(String tenantId, String deviceTypeId);

/** 标签树 */
TreeDTO loadTagTree(String tenantId, String tagType);
```

### 3.3 IDeviceAlarmService — 设备告警

**接口**: `com.vortex.cloud.sdk.api.service.IDeviceAlarmService`

```java
/** 设备报警信息分页 */
DataStore<DeviceAlarmInfoSdkVO> getDeviceAlarmInfoPage(Pageable page, String tenantId,
    DeviceAlarmInfoSdkQueryDTO query);

/** 设备报警信息分页 (带userId) */
DataStore<DeviceAlarmInfoSdkVO> getDeviceAlarmInfoPage(Pageable page, String tenantId,
    String userId, DeviceAlarmInfoSdkQueryDTO query);

/** 设备报警信息列表 */
List<DeviceAlarmInfoSdkVO> getDeviceAlarmInfoList(String tenantId,
    DeviceAlarmInfoSdkQueryDTO query);

/** 设备报警信息列表 (带userId) */
List<DeviceAlarmInfoSdkVO> getDeviceAlarmInfoList(String tenantId, String userId,
    DeviceAlarmInfoSdkQueryDTO query);

/** 根据id获取报警详情 */
DeviceAlarmInfoSdkVO getDeviceAlarmInfoById(String id);

/** 手动解除报警 */
void releaseAlarm(Set<String> ids);

/** 分组统计 */
List<Map> statistics(String tenantId, DeviceAlarmInfoQueryStatisticsSdkDTO query);

/** 报警汇总 */
List<DeviceAlarmSummarySdkVO> summary(String tenantId,
    DeviceAlarmInfoQuerySummarySdkDTO query);

/** 报警计数 */
DeviceAlarmCountSdkVO count(String tenantId, DeviceAlarmInfoQuerySummarySdkDTO query);

/** 报警趋势 */
List<DeviceAlarmTrendSdkVO> trend(String tenantId, DeviceAlarmInfoQuerySummarySdkDTO query);

/** 按设备和因子分组分页 (不具通用性，请谨慎使用) */
DataStore<DeviceFactorAlarmGroupInfoSdkVO> getPageGroupByDeviceAndFactor(
    Pageable page, String tenantId, DeviceAlarmInfoSdkQueryDTO query);

/** 设备报警数统计 */
AlarmInfoStatisticsSdkDTO getDeviceAlarmStatistics(String tenantId,
    DeviceAlarmInfoSdkQueryDTO query);

/** 因子报警数统计 */
AlarmInfoStatisticsSdkDTO getFactorAlarmStatistics(String tenantId,
    DeviceAlarmInfoSdkQueryDTO query);

/** 根据因子ID获取报警规则 */
List<AlarmDefinitionSdkVO> getDefinitionByFactorId(String factorId);

/** 指标报警类型统计 */
MonitorIndicatorAlarmStatisticDTO alarmStatisticByIndicator(String tenantId,
    String facilityTypeCode, String alarmType, String startTime, String endTime);

/** 报警列表 */
List<MonitorIndicatorAlarmInfoVO> list(String tenantId, String userId, Sort sort,
    MonitorIndicatorAlarmInfoQueryDTO queryDto);

/** 报警预测 */
AlarmPreviewSdkVO preview(String tenantId, AlarmPreviewSdkDTO previewSdkDTO);

/** 设备报警规则列表 */
List<AlarmDefinitionListSdkVO> listDefinition(String tenantId,
    AlarmDefinitionQuerySdkDTO query);

/** 报警派单 */
void dispatch(String tenantId, String userId, String id, String caseReportId);
```

### 3.4 IDeviceCountService — 设备统计

**接口**: `com.vortex.cloud.sdk.api.service.IDeviceCountService`

```java
/** 获取因子/指标计算值 */
List<MonitorCountSdkDTO> getCountMonitorData(String tenantId, Date startTimestamp,
    Date endTimestamp, MonitorQueryDTO query);
```

### 3.5 IDeviceFacilityService — 设备设施

**接口**: `com.vortex.cloud.sdk.api.service.IDeviceFacilityService`

```java
/** 设备状态拓扑图 */
DeviceStatusTopologyNodeDTO deviceStatusTopology(String facilityId);

/** 设施绑定的设备类型分页 */
DataStore<DeviceTypesBoundByFacilityDTO> deviceTypesBoundByFacilityPage(
    Pageable page, String tenantId, DeviceTypesBoundByFacilitySearchDTO searchDTO);

/** 设施绑定的设备分页 */
DataStore<DevicesBoundByFacilityVO> devicesBoundByFacilityPage(
    Pageable page, String tenantId, DevicesBoundByFacilitySearchDTO searchDTO);

/** 获取设施列表 */
List<DeviceFacilityEntityVO> getDeviceFacilityList(String tenantId,
    DeviceFacilityEntityQueryDTO queryDTO);

/** 获取本级及以下设施id */
Set<String> getCurrentAndChildIds(String tenantId, String id);
```

---

## 4. JCSS — 基础设施

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-jcss-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IJcssService` |
| **实现类** | `JcssServiceImpl` |
| **配置 Key** | `vortex.rest.url.jcss` |
| **版本控制** | `vortex.reborn.jcss=true` 启用 reborn 版 |

### 4.1 设施查询

```java
/** 获取基础设施列表 */
Collection<FacilityDTO> getList(String tenantId, FacilitySearchDTO parameter);

/** 获取基础设施列表 (指定systemCode) */
Collection<FacilityDTO> getList(String tenantId, String systemCode,
    FacilitySearchDTO parameter);

/** 基础设施分页 */
DataStore<FacilityDTO> getPageList(Integer page, Integer size, String tenantId,
    String userId, String code, Boolean desensitization, String coordType, String parameters);

/** 基础设施分页 (指定systemCode) */
DataStore<FacilityDTO> getPageList(Integer page, Integer size, String tenantId,
    String systemCode, String userId, String code, Boolean desensitization,
    String coordType, String parameters);

/** SDK专用分页 (带数据转换) */
DataStore<FacilityDTO> getPageForSdk(String tenantId, String userId,
    FacilitySdkFilterDTO parameter);

/** SDK专用列表 (带数据转换) */
List<FacilityDTO> getListForSdk(String tenantId, String userId,
    FacilitySdkFilterDTO parameter);

/** SDK专用分页 (简化版-数据未转化) */
DataStore<FacilityDTO> getSimplePageForSdk(String tenantId, String userId,
    FacilitySdkFilterDTO parameter);

/** SDK专用列表 (简化版-数据未转化) */
List<FacilityDTO> getSimpleListForSdk(String tenantId, String userId,
    FacilitySdkFilterDTO parameter);

/** 获取设施ID列表 */
List<String> getIdListForSdk(String tenantId, String userId,
    FacilitySdkFilterDTO parameter);

/** 获取设施ID分页 */
DataStore<String> getIdPageForSdk(String tenantId, String userId,
    FacilitySdkFilterDTO parameter);

/** 根据ID查询 */
FacilityDTO get(String tenantId, String id);

/** 根据ID查询 (指定坐标类型) */
FacilityDTO get(String tenantId, String id, String coordType);

/** 设施名-值映射 */
Map<String, String> mapNameById(String tenantId, FacilityMapSdkFilterDTO filterDTO);

/** 设施简化列表 */
List<FacilitySimpleDTO> simpleList(String tenantId, FacilitySimpleSearchDTO searchDTO);

/** 设施简化分页 */
DataStore<FacilitySimpleDTO> simplePage(String tenantId, FacilitySimpleSearchDTO searchDTO);

/** 为设备服务的设施列表 */
List<FacilityForDeviceDTO> listForDevice(String tenantId, String userId,
    FacilityForDeviceSearchDTO searchDTO);

/** 为设备服务的设施分页 */
DataStore<FacilityForDeviceDTO> pageForDevice(String tenantId, String userId,
    FacilityForDeviceSearchDTO searchDTO);

/** 获取路段映射 */
Map<String, FacilityDTO> mapRoadById(String tenantId, String coordType);

/** 设施父级列表 */
List<SelectDTO> parentList(String tenantId, String id, Boolean containSelf);

/** 查询父级下设施 */
List<FacilityDTO> listByParentId(String tenantId, String parentId, String coordType);
```

### 4.2 设施 CRUD

```java
/** 保存基础设施 */
String saveFacility(String tenantId, FacilitySaveOrUpdateDTO facilityDTO);

/** 保存或更新基础设施 */
String saveOrUpdateFacility(String tenantId, FacilitySaveOrUpdateDTO facilityDTO);

/** 批量保存或更新 */
Map<Integer, String> saveOrUpdateFacilityBatch(String tenantId,
    List<FacilitySaveOrUpdateDTO> facilityDtoList);

/** 批量保存或更新 (指定systemCode) */
Map<Integer, String> saveOrUpdateFacilityBatch(String tenantId, String systemCode,
    List<FacilitySaveOrUpdateDTO> facilityDtoList);

/** 删除基础设施 */
void deleteFacility(String tenantId, String userId, Collection<String> ids);

/** 新增基础设施绑定 */
void saveFacilityBinding(String tenantId, FacilityBindingDTO facilityBindingDTO);
```

### 4.3 设施类型

```java
/** 设施类型列表 */
Collection<FacilityTypeDTO> getFacilityTypeList(String tenantId,
    FacilityTypeSearchDTO parameter);

/** 根据ID获取设施类型 */
FacilityTypeDTO getFacilityType(String tenantId, String id);

/** 根据Code获取设施类型 */
FacilityTypeDTO getFacilityTypeByCode(String tenantId, String code);

/** 获取绑定的子类型ID */
Set<String> getChildTypeIds(String tenantId, String typeId);

/** 根据模板创建设施类型 */
void createFacilityTypeByTemplate(String tenantId, String userId,
    String systemCode, String code);
```

### 4.4 统计

```java
/** 获取各类型设施数量 */
Collection<FacilityTypeCountDTO> getTypeNum(String tenantId, FacilitySearchDTO parameter);

/** 按类型分组统计 */
List<FacilityTypeCountDTO> countByType(String tenantId, String typeCodes);

/** 按类型分组统计 (仅显示GIS) */
List<FacilityTypeCountDTO> countByType(String tenantId, Boolean onlyShowInGis, String typeCodes);

/** 按类型分组统计 (使用QueryDTO) */
List<FacilityTypeCountDTO> countByType(String tenantId, FacilityCountByTypeQueryDTO queryDTO);

/** 按行政区划+个性化字段统计 */
List<FacilityDivisionAttributeDTO> countByDivisionAndAttr(String tenantId,
    String typeCode, String divisionId, String fieldKey);

/** 按分类类型+实施时间统计 */
FacilityStatisticsDTO statisticsByClassType(String tenantId, String divisionId,
    String startTime, String endTime);

/** 动态分组求和 */
List<FacilityDynamicCountDTO> facilityDynamicCount(String tenantId,
    FacilityDynamicSearchDTO searchDTO);

/** 根据标段汇总设施数量 */
List<TenderFacilityCountDTO> tenderFacilityCount(String tenantId, String userId,
    Collection<String> ids, Collection<String> facilityTypeCodes, Set<String> facilityIds);

/** 根据标段+设施类型汇总 */
List<TenderFacilityTypeCountDTO> tenderFacilityTypeCount(String tenantId, String userId,
    Collection<String> ids, Collection<String> facilityTypeCodes);
```

### 4.5 GIS 查询

```java
/** 框选区域查询设施简要信息 */
List<FacilityGisSimpleListDTO> gisSelectList(String tenantId, GeometryInfoDTO geometryInfoDTO,
    Collection<String> typeIds, Collection<String> typeCodes, Collection<String> ids,
    Boolean ignoreLocation);

/** 框选区域查询 (含点位) */
List<FacilityGisSimpleListDTO> gisSelectList(String tenantId, GeometryInfoDTO geometryInfoDTO,
    Collection<String> typeIds, Collection<String> typeCodes, Collection<String> ids);
```

### 4.6 标段/合同

```java
/** 标段列表 */
Collection<TenderDTO> getTenderList(String tenantId, TenderSearchDTO parameter);

/** 标段简化列表 (按更新时间过滤) */
List<TenderListBriefVO> tenderBriefList(String tenantId, Date updateTimeGe);

/** 标段关联业务类型 */
List<TenderBusinessTypeDTO> tenderBusinessType(String tenantId, String name);

/** 合同列表 */
List<ContractVO> contractList(String tenantId, ContractSearchDTO dto);

/** 合同分页 */
DataStore<ContractVO> contractPage(String tenantId, ContractSearchDTO dto);

/** 合同简化列表 */
List<ContractBriefVO> contractBriefList(String tenantId, Date updateTimeGe);

/** 合同分页 (GPS/作业人员关系更新) */
DataStore<ContractForUpdateRelationDTO> pageContractForUpdateRelation(
    String tenantId, ContractSearchDTO searchDTO);

/** 合同-人员列表 */
List<RelContractStaffVO> relContractStaffList(String tenantId, Date updateTimeGe,
    Set<String> staffIds);

/** 合同-车辆列表 */
List<RelContractCarVO> relContractCarList(String tenantId, Date updateTimeGe,
    Set<String> carIds);

/** 添加/删除合同下的人员 */
void addOrRemoveStaffToContract(String tenantId, String tenderId, String contractId,
    Collection<String> addStaffIds, Collection<String> removeStaffIds);

/** 添加/删除合同下的车辆 */
void addOrRemoveCarToContract(String tenantId, String tenderId, String contractId,
    Collection<String> addCarIds, Collection<String> removeCarIds);
```

### 4.7 区域

```java
/** 添加区域 */
void saveArea(String tenantId, AreaDTO dto);

/** 更新区域 */
void updateArea(String tenantId, AreaDTO dto);

/** 删除区域 */
void deleteArea(String tenantId, List<String> ids);

/** 区域树 */
TreeDTO loadAreaTree(String tenantId);

/** 区域列表 */
List<AreaVO> listArea(String tenantId, AreaSearchDTO dto);
```

### 4.8 设施审批

```java
/** 设施审批列表 */
List<ApprovalFacilityDTO> approvalFacilityList(String tenantId, String userId,
    ApprovalFacilitySearchDTO dto);

/** 审批记录列表 */
List<ApprovalRecordDTO> approvalRecordList(String tenantId, String id);

/** 批量审核 */
void batchAuditData(String tenantId, String userId, ApprovalFacilityAuditDTO dto);

/** 设施审批页签数量 */
Map<String, Long> facilityApprovalTabCount(String tenantId, String userId,
    Set<String> typeCode);

/** 设施状态变更审批页签数量 */
Map<String, Long> facilityStatusApprovalTabCount(String tenantId, String userId,
    Set<String> typeCode);
```

### 4.9 其他

```java
/** 垃圾类型一级 */
List<GarbageTypeDTO> getGarbageTypeList(String tenantId, Set<String> ids);

/** 垃圾类型二级 */
List<GarbageSubTypeDTO> getSubGarbageTypeList(String tenantId, Set<String> ids);

/** 根据设施类型获取租户列表 */
List<String> getTenantListByTypeCode(String typeCode);

/** 参数列表 */
Collection<ParameterDTO> getParameterList(String tenantId, String typeCode, String code);

/** 设施标签列表 */
List<FacilityFlagDTO> facilityFlagList(String tenantId, FacilityFlagQueryDTO query);

/** 项目内容配置列表 */
List<ProjectContentConfigListVO> projectContentList(String tenantId,
    ProjectContentConfigSearchDTO searchDTO);
```

---

## 5. File — 文件管理

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-file-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IFileSdkService` |
| **实现类** | `com.vortex.cloud.sdk.file.remote.FileSdkServiceImpl` |
| **配置 Key** | `vortex.rest.url.file` |

### 5.1 完整方法签名

```java
/** 下载文件 -- 返回文件字节数组 */
byte[] downloadFile(String id);

/** 批量下载文件到本地目录
 * @param ids  文件ID集合
 * @param path 下载目录，非必填，默认是jar包所在目录下的download目录
 * @return Map<文件ID, 本地文件路径> */
Map<String, Path> downloadFiles(Set<String> ids, Path path);

/** 批量下载PDF到本地目录 */
Map<String, Path> downloadPdfs(Set<String> ids, Path path);

/** 批量下载缩略图到本地目录
 * @param scale         缩放比例，默认1
 * @param outputQuality 图片质量，默认0.5 */
Map<String, Path> downloadThumbnails(Set<String> ids, Float scale,
    Float outputQuality, Path path);

/** 上传文件 (小文件base64，大文件自动分片)
 * @param fileName 文件名
 * @param bytes    文件字节
 * @return 文件ID */
String uploadFile(String fileName, byte[] bytes);

/** 上传文件 (指定fileId) */
RestResultDto<List<UploadFileDTO>> uploadFile(String fileId, File file);

/** 上传Office文件并生成PDF
 * @return 包含原始文件和PDF文件的信息 */
UploadFileDTO uploadFileAndCreatePdf(String fileName, File file);

/** 分片上传文件
 * @param tenantId      租户ID
 * @param file          文件对象
 * @param fileName      文件名
 * @param chunkDataSize 分片大小 (默认10MB)
 * @throws Exception */
RestResultDto<List<UploadFileDTO>> uploadFile(String tenantId, File file,
    String fileName, DataSize chunkDataSize) throws Exception;

/** 获取文件信息 */
UploadFileDTO getFileInfoById(String fileId);

/** 按时间范围查询租户文件列表
 * @throws Exception */
List<VortexCloudFileDTO> listTenantFiles(String tenantId, Date startTime,
    Date endTime) throws Exception;

/** 按时间范围分页查询租户文件
 * @throws Exception */
DataStore<VortexCloudFileDTO> pageTenantFiles(String tenantId, Date startTime,
    Date endTime, Integer page, Integer size) throws Exception;

/** 保存文件元数据 */
VortexCloudFileResultDTO saveFile(String tenantId, VortexCloudFileSaveDTO dto);

/** 批量查询文件信息 */
List<VortexCloudFileDTO> fileInfoList(String tenantId, Set<String> fileIds);
```

### 5.2 使用示例

```java
@Autowired
private IFileSdkService fileSdkService;

// 上传文件
String fileId = fileSdkService.uploadFile("report.pdf", fileBytes);

// 下载文件
byte[] content = fileSdkService.downloadFile(fileId);

// 批量下载到指定目录
Map<String, Path> downloaded = fileSdkService.downloadFiles(
    Set.of("id1", "id2"), Path.of("/tmp/downloads"));

// 查询租户文件
List<VortexCloudFileDTO> files = fileSdkService.listTenantFiles(
    tenantId, startDate, endDate);

// 上传Office文件并生成PDF
UploadFileDTO result = fileSdkService.uploadFileAndCreatePdf(
    "report.docx", new File("/path/to/report.docx"));
// result包含原始文件和PDF的信息
```

---

## 6. CMD — 设备反控

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-cmd-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.ICmdService` |
| **实现类** | `CmdServiceImpl` |
| **配置 Key** | `vortex.rest.url.cmd` |

### 6.1 完整方法签名

```java
/**
 * 发送设备反控指令
 * @param entity 指令发送DTO (包含设备编码、指令内容等)
 * @return 是否发送成功
 */
boolean send(BasicCmdSendDTO entity);
```

### 6.2 使用示例

```java
@Autowired
private ICmdService cmdService;

BasicCmdSendDTO cmd = new BasicCmdSendDTO();
cmd.setDeviceCode("DEV001");
cmd.setCommand("REBOOT");
boolean success = cmdService.send(cmd);
```

---

## 7. Flowable — 工作流

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-flowable-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IFlowableService` |
| **实现类** | `FlowableServiceImpl` |
| **配置 Key** | `vortex.rest.url.flowable` |

### 7.1 模型管理

```java
/** 新增/更新流程模型 */
ModelDTO saveOrUpdateModel(ModelDTO dto);

/** 部署流程模型 */
void deployModel(String modelId);
```

### 7.2 流程实例

```java
/** 启动流程实例 */
ProcessInstanceDTO start(String tenantId, ProcessInstanceStartDTO dto);

/** 更新流程实例 */
void update(String tenantId, ProcessInstanceUpdateDTO dto);

/** 完成流程任务 */
void complete(String userId, TaskInstanceCompleteDTO dto);

/** 查询流程详情 */
ProcessInstanceDetailDTO get(String id);

/** 获取节点动态表单数据 */
List<FormPropertyDTO> getFormByTaskId(String taskId);

/** 挂起流程 */
void suspend(String tenantId, Set<String> ids);

/** 激活已挂起的流程 */
void active(String tenantId, Set<String> ids);

/** 删除流程实例 */
void delete(Set<String> ids);
```

### 7.3 流程查询

```java
/** 我发起的流程 */
DataStore<ProcessInstancePageDTO> pageByStarted(String tenantId, String userId,
    ProcessInstanceQueryDTO queryDTO);

/** 待我处理的流程 */
DataStore<ProcessInstancePageDTO> pageByUnfinished(String tenantId, String userId,
    ProcessInstanceQueryDTO queryDTO);

/** 我已完成的流程 (作为参与者) */
DataStore<ProcessInstancePageDTO> pageByFinished(String tenantId, String userId,
    ProcessInstanceQueryDTO queryDTO);

/** 我已完成的流程 (作为任务完成者) */
DataStore<ProcessInstancePageDTO> pageByTaskFinished(String tenantId, String userId,
    ProcessInstanceQueryDTO queryDTO);

/** 查询流程的审批节点 (含未执行节点) */
List<TaskInstanceDTO> listAllTaskWithUnDone(String tenantId,
    String processInstanceId, Map<String, Object> params);
```

### 7.4 任务操作

```java
/** 获取流程定义的用户任务节点 */
List<UserTaskDTO> listUserTask(String tenantId, String processDefinitionKey, Integer version);

/** 转办任务 */
void transferTask(TaskInstanceTransferDTO dto);

/** 加签/多实例 */
void addMultiInstanceExecution(AddMultiInstanceExecutionDTO dto);
```

### 7.5 使用示例

```java
@Autowired
private IFlowableService flowableService;

// 启动流程
ProcessInstanceStartDTO startDTO = new ProcessInstanceStartDTO();
startDTO.setProcessDefinitionKey("leave-apply");
startDTO.setVariables(Map.of("days", 3));
ProcessInstanceDTO instance = flowableService.start(tenantId, startDTO);

// 查询待办
DataStore<ProcessInstancePageDTO> todoPage = flowableService
    .pageByUnfinished(tenantId, userId, queryDTO);

// 完成任务
TaskInstanceCompleteDTO completeDTO = new TaskInstanceCompleteDTO();
completeDTO.setTaskId(taskId);
completeDTO.setVariables(Map.of("approved", true));
flowableService.complete(userId, completeDTO);

// 查询流程详情
ProcessInstanceDetailDTO detail = flowableService.get(processInstanceId);

// 转办
TaskInstanceTransferDTO transferDTO = new TaskInstanceTransferDTO();
transferDTO.setTaskId(taskId);
transferDTO.setTargetUserId("newUserId");
flowableService.transferTask(transferDTO);
```

---

## 8. DingTalk — 钉钉集成

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-dingtalk-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IDingtalkSdkService` |
| **实现类** | `com.vortex.cloud.sdk.dingtalk.DingtalkSdkServiceImpl` |
| **配置 Key** | `vortex.third.url.dingtalk` (默认: `https://oapi.dingtalk.com`) |

### 8.1 完整方法签名

```java
/** 获取钉钉API访问令牌
 * @param appKey    应用AppKey
 * @param appSecret 应用AppSecret */
AccessTokenDTO getAccessToken(String appKey, String appSecret);

/** 通过临时授权码获取登录用户
 * @param accessToken 调用凭证
 * @param code        免登Code
 * @throws Exception */
DingtalkUserDetail getUserByCode(String accessToken, String code) throws Exception;

/** 通过扫码Code获取登录用户
 * @param appKey    应用AppKey
 * @param appSecret 应用AppSecret
 * @param code      扫码后获取的authCode
 * @throws Exception */
DingtalkBaseUser getUserByQrCode(String appKey, String appSecret, String code) throws Exception;

/** 发送工作通知消息 */
MessageDTO sendMessage(String accessToken, MessageRequestDTO msg);
```

### 8.2 使用示例

```java
@Autowired
private IDingtalkSdkService dingtalkSdkService;

// 获取token
AccessTokenDTO token = dingtalkSdkService.getAccessToken(appKey, appSecret);

// 通过code获取用户
DingtalkUserDetail user = dingtalkSdkService.getUserByCode(
    token.getAccessToken(), authCode);

// 发送消息
MessageRequestDTO msg = new MessageRequestDTO();
msg.setUserId(user.getUserid());
msg.setMsgContent("{\"content\": \"您有新的待办任务\"}");
dingtalkSdkService.sendMessage(token.getAccessToken(), msg);
```

---

## 9. Event — 事件管理

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-event-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IEventService` |
| **配置 Key** | `vortex.rest.url.event` |

### 9.1 完整方法签名

```java
/** 事件记录分页 */
DataStore<EventRecordListVO> page(String tenantId, EventRecordListSearchDTO searchDTO);

/** 事件记录列表 */
List<EventRecordListVO> list(String tenantId, EventRecordListSearchDTO searchDTO);

/** 查看事件详情 */
EventRecordDetailVO queryById(String tenantId, FindOneDTO findOneDTO);

/** 获取事件业务配置 */
EventBusinessConfigVO queryByBusinessCode(String tenantId, String businessCode);
```

---

## 10. LBS — 位置服务

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-lbs-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.ILbsSDKService` |
| **实现类** | `com.vortex.cloud.sdk.lbs.remote.LbsRemoteServiceImpl` |
| **配置 Key** | `vortex.rest.url.lbs` |
| **认证头** | 无 |

### 10.1 坐标转换 (推荐方法)

```java
/** 坐标偏转 (推荐使用！)
 * 当在WGS84/百度/高德之间转换时使用本地偏转，其他情况调用LBS接口
 * @param locations 经纬度列表
 * @param from      源坐标系 (如 "WGS84", "GCJ02", "BD09")
 * @param to        目标坐标系
 * @return 转换后的位置列表 */
List<BasicLocation> coordconvert(List<BasicLocation> locations, String from, String to);

/** 泛型批量坐标转换 (推荐使用！)
 * @param <T>                     数据类型
 * @param records                 数据对象集合
 * @param fromCoordinateType      源坐标系
 * @param toCoordinateType        目标坐标系
 * @param getLngLatsFunction      从对象中提取经纬度的函数
 * @param setLngLatsDoneConsumer  向对象中写入转换后经纬度的函数 */
<T> List<T> coordinateConvert(List<T> records, String fromCoordinateType,
    String toCoordinateType, Function<T, String> getLngLatsFunction,
    BiConsumer<T, String> setLngLatsDoneConsumer);

/** 简单字符串坐标转换
 * @param from    源坐标系
 * @param to      目标坐标系
 * @param lngLats 经纬度字符串，格式：经度1,纬度1;经度2,纬度2
 * @return 转换后的坐标字符串 */
String coordinateConvertLngLats(String from, String to, String lngLats);

/** Geometry对象坐标偏转
 * @param geometry           JTS Geometry对象 (点/线/面)
 * @param fromCoordinateType 源坐标系
 * @param toCoordinateType   目标坐标系 */
Geometry coordinateConvertGeometry(Geometry geometry, String fromCoordinateType,
    String toCoordinateType);

/** 泛型批量Geometry坐标偏转
 * @param <T>                   数据类型
 * @param getGeometryFunction   从对象中提取Geometry的函数
 * @param setGeometryConsumer   向对象中写入转换后Geometry的函数 */
<T> List<T> coordinateConvertGeometry(List<T> records, String fromCoordinateType,
    String toCoordinateType, Function<T, Geometry> getGeometryFunction,
    BiConsumer<T, Geometry> setGeometryConsumer);
```

### 10.2 逆地理编码与路径规划 (推荐方法)

```java
/** 经纬度转地址 (逆地理编码)
 * @param coordinateType    坐标系类型
 * @param getLngLatFunction 从对象中提取经纬度的函数 (注意：只能单个经纬度)
 * @param setAddressConsumer 向对象中写入地址的函数 */
<T> List<T> reverseGeocoding(List<T> records, String coordinateType,
    Function<T, String> getLngLatFunction, BiConsumer<T, String> setAddressConsumer);

/** 经纬度转地址 (直接调用LBS接口)
 * @param location  经纬度，格式：经度1,纬度1;经度2,纬度2
 * @param batch     是否批量
 * @param coordtype 坐标系 */
List<BasicLocation> geoconvert2(String location, Boolean batch, String coordtype);

/** 路径规划
 * @param request 请求参数 (起终点坐标)
 * @param type    规划类型: driving（驾驶）/ riding（骑行）/ walking（步行）/ transit（公交）
 * @return 规划路径点列表 */
List<BasicLocation> pathPlanning(PathPlanningRequestDTO request, String type);

/** 轨迹纠偏
 * @param points          轨迹点序列
 * @param rectifyOption   纠偏设置
 * @param supplementMode  里程补偿方式: no_supplement / straight / driving / riding / walking
 * @param coordTypeInput  输入坐标系
 * @param coordTypeOutput 输出坐标系 (默认bd09ll)
 * @param extensions      返回内容控制: base, road_info */
RectifyTtrack rectifyTrack(List<RectifyTtrackPoint> points, RectifyOption rectifyOption,
    String supplementMode, String coordTypeInput, String coordTypeOutput, String extensions);
```

### 10.3 已废弃方法 (不推荐使用)

```java
@Deprecated
List<BasicLocation> coordconvert2(String location, CoordtypeEnum from, CoordtypeEnum to);

@Deprecated
List<BasicLocation> coordconvert3(List<BasicLocation> location, CoordtypeEnum from,
    CoordtypeEnum to);

@Deprecated
List<BasicLocation> geoconvert2(String location, Boolean batch, CoordtypeEnum coordtype);

@Deprecated
List<BasicLocation> geoconvert2Old(String location, Boolean batch, CoordtypeEnum coordtype);

@Deprecated
List<BasicLocation> coordconvert2(String location, String from, String to);

@Deprecated
RectifyTtrack rectifyTrack(List<RectifyTtrackPoint> points, RectifyOption rectifyOption,
    String supplementMode, CoordtypeEnum coordTypeInput, CoordtypeEnum coordTypeOutput,
    String extensions);
```

### 10.4 使用示例

```java
@Autowired
private ILbsSDKService lbsSDKService;

// 坐标转换 (WGS84 -> GCJ02)
List<BasicLocation> locations = lbsSDKService.coordconvert(
    List.of(new BasicLocation("120.123", "30.456")), "WGS84", "GCJ02");

// 泛型批量坐标转换
List<CarPositionDTO> cars = getCars();
lbsSDKService.coordinateConvert(cars, "WGS84", "GCJ02",
    CarPositionDTO::getLngLat,      // 提取经纬度
    CarPositionDTO::setConvertedLngLat);  // 写入结果

// 逆地理编码
lbsSDKService.reverseGeocoding(cars, "GCJ02",
    CarPositionDTO::getLngLat,      // 提取经纬度
    CarPositionDTO::setAddress);    // 写入地址

// 路径规划
PathPlanningRequestDTO request = new PathPlanningRequestDTO();
request.setOrigin("120.123,30.456");
request.setDestination("120.789,30.123");
List<BasicLocation> route = lbsSDKService.pathPlanning(request, "driving");

// 简单坐标转换
String result = lbsSDKService.coordinateConvertLngLats("WGS84", "GCJ02",
    "120.123,30.456;121.456,31.789");
```

---

## 11. PBGL — 评定管理

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-pbgl-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IPbglService` |
| **配置 Key** | `vortex.rest.url.pbgl` |

### 11.1 完整方法签名

```java
/** 获取班次时间列表 */
List<ShiftsTimeDTO> getShiftsList(String tenantId);

/** 获取通用排班 (新版) */
List<GeneralShiftRoadDto> listGeneralShiftNew(String tenantId, GeneralShiftQueryDto queryDTO);

/** 获取通用排班
 * @param shiftTypeCode     排班类型编码
 * @param startDate/endDate 日期范围
 * @param showDisplay       是否显示展示项
 * @param beFilterStartTime 是否过滤开始时间
 * @param shiftObjId/Name   排班对象ID/名称
 * @param carIds            车辆ID */
List<GeneralShiftRoadDto> listGeneralShift(String tenantId, String shiftTypeCode,
    LocalDate startDate, LocalDate endDate, Boolean showDisplay,
    Boolean beFilterStartTime, String shiftObjId, String shiftObjName, String carIds);

/** 通用排班分页 */
DataStore<GeneralShiftRoadDto> pageGeneralShift(String tenantId, int pageNo, int pageSize,
    String shiftTypeCode, LocalDate startDate, LocalDate endDate, Boolean showDisplay,
    Boolean beFilterStartTime, String shiftObjId, String shiftObjName, String carIds);

/** 获取班次时间 */
List<GeneralShiftTimeDto> listShiftTime(String tenantId, String shiftTypeCode);

/** 新增班次 */
void saveShiftTime(String tenantId, GeneralShiftTimeDto dto);

/** 更新班次 */
void updateShiftTime(String tenantId, GeneralShiftTimeDto dto);

/** 获取单个排班 */
GeneralShiftSingleDto getShiftById(String shiftId);

/** 手动批量新增排班 */
void generalShiftSaveBatch(String tenantId, String userId, GeneralShiftBatchDTO dto);

/** 批量删除排班
 * @param ids       排班对象id，逗号分隔
 * @param startTime 开始时间 yyyy-MM-dd
 * @param endTime   结束时间 yyyy-MM-dd */
void generalShiftDeleteBatch(String tenantId, String userId, String ids,
    String startTime, String endTime);

/** 获取排班类型 */
ShiftTypeDTO getShiftTypeByCode(String tenantId, String shiftTypeCode);
```

---

## 12. Video — 视频监控

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-video-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IVideoService` |
| **配置 Key** | `vortex.rest.url.video` |

### 12.1 完整方法签名

```java
/** 获取租户下视频设备信息 */
List<VideoDeviceDTO> getVideoDeviceByTenantId(String tenantId);

/** 获取视频设备-通道信息 */
List<VideoInfoDTO> getVideoInfos(String tenantId, VideoSearchDTO searchDTO);

/** 获取视频设备-通道信息 (别名) */
List<VideoInfoDTO> listVideoInfos(String tenantId, VideoSearchDTO searchDTO);

/** 获取实时播放URL */
VisPreviewResponseDTO getPreviewUrl(String tenantId, VideoPreviewSearchDTO searchDTO);

/** 获取实时播放URL (按参数) */
VisPreviewResponseDTO getPreviewUrl(String tenantId, String deviceId, String billId,
    String channelNum, String channelCode, String protocol);

/** 获取历史视频回放URL */
VisPlaybackResponseDTO getPlaybackUrl(String tenantId, VideoPlaybackSearchDTO searchDTO);

/** 获取历史视频回放URL (按参数) */
VisPlaybackResponseDTO getPlaybackUrl(String tenantId, String deviceId, String billId,
    String channelNum, String channelCode, String protocol,
    Date beginTime, Date endTime);

/** 语音播报 (TTS) */
Boolean readText(String tenantId, String billId, String text);

/** 通道列表 */
List<VideoChannelListDto> videoChannelList(String tenantId, VideoChannelSearchDTO searchDTO);

/** 通道分页 */
DataStore<VideoChannelListDto> videoChannelPage(String tenantId, VideoChannelSearchDTO searchDTO);
```

### 12.2 使用示例

```java
@Autowired
private IVideoService videoService;

// 获取视频设备
List<VideoDeviceDTO> devices = videoService.getVideoDeviceByTenantId(tenantId);

// 获取实时预览URL
VideoPreviewSearchDTO search = new VideoPreviewSearchDTO();
search.setDeviceId("device001");
search.setChannelCode("ch1");
VisPreviewResponseDTO preview = videoService.getPreviewUrl(tenantId, search);
String playUrl = preview.getUrl();

// 获取历史回放URL
VideoPlaybackSearchDTO playbackSearch = new VideoPlaybackSearchDTO();
playbackSearch.setDeviceId("device001");
playbackSearch.setBeginTime(beginTime);
playbackSearch.setEndTime(endTime);
VisPlaybackResponseDTO playback = videoService.getPlaybackUrl(tenantId, playbackSearch);

// 语音播报
videoService.readText(tenantId, "bill001", "请注意安全");

// 通道分页查询
DataStore<VideoChannelListDto> channelPage = videoService.videoChannelPage(
    tenantId, channelSearchDTO);
```

---

## 13. ZhSW-XCGL — 巡查管理

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-zhsw-xcgl-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IZhswXcglService` |
| **配置 Key** | `vortex.rest.url.zhsw-xcgl` |

### 13.1 作业对象

```java
/** 作业对象类型列表 */
List<JobObjectTypeInfoVO> jobObjectTypeList(JobObjectTypeQueryDTO queryDTO);

/** 作业对象分页 */
DataStore<JobObjectInfoVO> jobObjectPage(JobObjectListSearchDTO queryDTO);

/** 作业对象列表 */
List<JobObjectInfoVO> jobObjectList(JobObjectListSearchDTO queryDTO);

/** 作业对象类型关联的检查项目列表 */
List<JobObjectTypeStandardInfoVO> jobObjectTypeStandardList(
    JobObjectTypeStandardQueryDTO queryDTO);

/** 查询指定运维对象在时间范围内的运维次数
 * @return key: 运维任务对象id, value: 运维数量 */
Map<String, Integer> jobObjectYwSize(JobObjectYwSizeQueryDTO query);
```

### 13.2 巡查记录

```java
/** 巡查记录分页 */
DataStore<TaskObjectPageVO> taskObjectPage(TaskRecordPageSearchDTO queryDTO);

/** 巡查记录列表 */
List<TaskObjectPageVO> taskObjectList(TaskRecordPageSearchDTO queryDTO);

/** 巡查计划分页 */
DataStore<TaskConfigPageVO> taskConfigPage(TaskConfigSearchDTO queryDTO);

/** 巡查计划保存/更新 */
String taskConfigSaveOrUpdate(TaskConfigSaveOrUpdateDTO dto);
```

### 13.3 巡查任务

```java
/** 巡查任务分页 */
DataStore<TaskPageVO> taskRecordPage(String tenantId, String userId,
    TaskRecordPageSearchDTO search);

/** 巡查任务列表 */
List<TaskPageVO> taskRecordList(String tenantId, String userId,
    TaskRecordPageSearchDTO search);

/** 巡查任务详情 */
TaskDetailVO taskRecordDetail(String tenantId, TaskDetailSearchDTO search);

/** 业务类型列表 */
List<BusinessTypeInfoVO> businessTypeList(BusinessTypeSearchDTO search);

/** 巡查任务统计 */
List<TaskStatisticsDTO> taskStatistics(String tenantId, String userId,
    TaskRecordPageSearchDTO search);

/** 获取任务已反馈检查项 */
List<PatrolStandardInfoDTO> getStandardInfoByTaskRecordId(String tenantId,
    PatrolStandardInfoSearchDTO search);
```

### 13.4 统计

```java
/** 统计指定基础设施在时间范围内的任务数量和完成数量 */
List<PatrolStatisticsByFacilityResponseDTO> statisticsByFacilityIds(
    PatrolStatisticsByFacilityQueryDTO query);

/** 巡检项统计 */
List<TaskObjectStandardStatisticsDTO.TaskObjectStandardStatisticsSumDTO> maintainStatistics(
    TaskObjectStandardStatisticsDTO query);

/** 按表单统计状态数量 */
List<PatrolTaskFormStaticsDTO> taskFormStatics(PatrolTaskFormStaticsQueryDTO query);
```

### 13.5 运维

```java
/** 运维-项目记录查看 */
MaintainTaskObjectStandardInfoDTO getMaintainTaskObjectStandardInfo(
    MaintainTaskObjectStandardInfoSearchDTO query);

/** 运维-项目记录上传 (返回记录ID) */
String putMaintainFormData(MaintainTaskObjectStandardInfoDTO query);

/** 更新巡检项目值 (单选/多选需构建选项对象) -- 返回true有更新,false无更新 */
Boolean updateStandardValue(MaintainTaskObjectStandardUpdateDTO dto);
```

### 13.6 其他

```java
/** 获取任务对象GPS轨迹数据 */
TaskObjectGpsVO getTaskObjectGpsData(String tenantId, TaskObjectGpsQueryDTO query);

/** 任务对象查看 (按巡检组分) */
TaskObjectStandardByConfigDTO getByConfig(String tenantId,
    TaskObjectStandardByConfigQueryDTO query);
```

---

## 14. ZhSW-RYGL — 人员管理

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-zhsw-rygl-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IZhswUserService` |
| **配置 Key** | `vortex.rest.url.zhsw-rygl` |

### 14.1 完整方法签名

```java
/** 根据条件查询单个用户 */
ZhswUserVO getOne(ZhswUserQueryDTO queryDTO);

/** 根据ID查询用户 */
ZhswUserVO getUserById(String tenantId, String id);

/** 根据token查询用户 */
ZhswUserVO getTokenUser(String token);

/** 通过当前请求上下文获取token并查询用户 */
ZhswUserVO getTokenUser();

/** 判断当前用户是否为智慧水务用户
 *  注意: 仅判断cas返回的identityType是否为ZHSW_IDENTITY_TYPE
 *  必须运行在MVC环境下才能调用！ */
boolean isZhswUser();
```

---

## 15. ZhSW-PSFW — 配套服务

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-zhsw-psfw-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IZhswPsfwService` |
| **配置 Key** | `vortex.rest.url.zhsw-psfw` |

### 15.1 完整方法签名

```java
/** CCTV管道检测 -- 获取最后的管线记录 */
List<CctvFlawDTO> lastLineCode(String tenantId, CctvFlawQueryDto dto);

/** 获取进出水关系 */
List<WaterInAndOutRelationVo> listWaterInAndOutRelations(String tenantId,
    WaterInAndOutRelationQueryDto queryDTO);

/** CCTV -- 新增监测报告 */
String cctvMonitorSave(String tenantId, CctvMonitorInfoSaveUpdateDto dto);

/** CCTV -- 新增检测管线 */
Boolean cctvFlawSave(String tenantId, CctvFlawDTO dto);

/** CCTV -- 批量新增检测管线 */
Boolean cctvFlawSaveBatch(String tenantId, List<CctvFlawDTO> dtos);

/** CCTV -- 新增缺陷评估 */
Boolean cctvFlawAccessSave(String tenantId, CctvFlawAccessDTO dto);

/** CCTV -- 新增检查井 */
Boolean cctvMonitorWellSave(String tenantId, CctvMonitorWellDTO dto);
```

---

## 16. ZhSW-JCSS-V2 — 水务基础设施V2

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-zhsw-jcss-v2-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IZhswJcssV2Service` |
| **配置 Key** | `vortex.rest.url.zhsw-jcss-v2` |

> 这是一个大型综合服务，涵盖排水、供水、原水三条线的管点/管线/泵站/片区等管理。

### 16.1 排水管点/管线

```java
/** 管点分页 */
DataStore<PointDTO> pagePoint(PointQueryDTO dto);

/** 管点列表 */
List<PointDTO> pointSdkList(PointQueryDTO dto);

/** 根据关联设施ID获取管点 */
PointDTO getPointByRelationFacilityId(String relationFacilityId);

/** 根据编码获取管点 */
PointDTO getPointByCode(String code, String tenantId);

/** 根据设施ID获取管点详情 */
PointDTO getPointDetailByFacilityId(String facilityId);

/** 管点分析 */
PointAnalysisDTO getPointAnalysisByCode(String tenantId, String code);

/** 新增管点 */
void savePoint(String tenantId, PointSaveUpdateDTO dto);

/** 修改管点 */
void updatePoint(String tenantId, PointSaveUpdateDTO dto);

/** 管线列表 */
List<LineDTO> lineSdkList(LineQueryDTO query);

/** 管线基础信息列表 */
List<LineDTO> getLineBasicList(LineQueryDTO query);

/** 管线分页 (返回LinePageDTO) */
LinePageDTO<LineDTO> pageLine(LineQueryDTO query);

/** 管线分页 (返回LinePageDTO, 别名) */
LinePageDTO<LineDTO> linePage(LineQueryDTO query);

/** 根据code获取管线 */
LineDTO getLineByCode(String tenantId, String code);

/** 根据设施ID获取管线 */
LineDTO getLineByFacilityId(String tenantId, String facilityId);

/** 管线设施ID获取 */
LineDTO getLineFacilityId(String tenantId, String facilityId);

/** 根据设施Code获取管线设施ID */
List<String> getLineFacilityIdByCode(AnalysisQueryDTO queryDTO);

/** 根据起点编号查询管线 */
List<LineDTO> getLineByStartPoint(String tenantId, String pointCode);

/** 根据终点编号查询管线 */
List<LineDTO> getLineByEndPoint(String tenantId, String pointCode);

/** 新增管线 */
void saveLine(String tenantId, String userId, LineSaveUpdateDTO dto);

/** 修改管线 */
void updateLine(String tenantId, String userId, LineSaveUpdateDTO dto);

/** 排水管线分析列表 */
List<LineDTO> lineAnalyzeList(LineQueryDTO query);
```

### 16.2 管线分析

```java
/** 根据编码列表查询管线分析数据 */
List<LineAnalysisDTO> getLineAnalysisByCodes(AnalysisQueryDTO queryDTO);

/** 根据编码查询管线分析数据 */
LineAnalysisDTO getLineAnalysisByCode(String tenantId, String code);

/** 根据管点编码列表获取供水管线分析数据 */
List<LineAnalysisDTO> getWaterSupplyLineAnalysisByPointCodes(AnalysisQueryDTO queryDTO);
```

### 16.3 排水管线统计

```java
/** 根据行政区划统计长度/数量 */
List<LineCountDTO> countByDivision(LineQueryDTO query);

/** 根据片区统计长度/数量 */
List<LineCountDTO> countByDistrict(LineQueryDTO query);

/** 统计长度/数量 (单条) */
LineDTO countNew(LineQueryDTO query);

/** 按类型获取管线统计数据 */
List<LineDTO> getLineStatisticByType(LineStatisticQueryDTO queryDTO);

/** 片区管线长度 */
List<LineDistrictLengthDTO> listDistrictLineLength(LineQueryDTO query);

/** 获取管线长度 */
Double getLineLength(LineQueryDTO query);

/** 管线健康参数 */
List<LineHealthNewDTO> getLineHealthNewParam(String tenantId, String lineCode);
```

### 16.4 删除操作

```java
/** 删除排水管点 (传基础设施facilityId) */
void pointDeleteByFacilityIds(String tenantId, String userId,
    Collection<String> facilityIds);

/** 删除排水管线 (传基础设施facilityId) */
void lineDeleteByFacilityIds(String tenantId, String userId,
    Collection<String> facilityIds);

/** 删除原水管点 */
void rawWaterPointDeleteByFacilityIds(String tenantId, String userId,
    Collection<String> facilityIds);

/** 删除原水管线 */
void rawWaterLineDeleteByFacilityIds(String tenantId, String userId,
    Collection<String> facilityIds);

/** 删除供水管点 */
void waterSupplyPointDeleteByFacilityIds(String tenantId, String userId,
    Collection<String> facilityIds);

/** 删除供水管点 (传zhsw的id) */
void waterSupplyPointDelete(String tenantId, String userId, Collection<String> ids);

/** 删除供水管线 (传zhsw的id) */
void waterSupplyLineDelete(String tenantId, String userId, Collection<String> ids);
```

### 16.5 位置查询

```java
/** 排水管线位置查询 */
List<RetrievalLineDTO> lineLocationRetrieval(String tenantId, String userId,
    LocationRetrievalQuery query);

/** 供水管线位置查询 */
List<RetrievalLineDTO> waterSupplyLineLocationRetrieval(String tenantId, String userId,
    LocationRetrievalQuery query);

/** 原水管线位置查询 */
List<RetrievalLineDTO> rawWaterLineLocationRetrieval(String tenantId, String userId,
    LocationRetrievalQuery query);

/** 排水管点位置查询 */
List<RetrievalPointDTO> pointLocationRetrieval(String tenantId, String userId,
    LocationRetrievalQuery query);

/** 供水管点位置查询 */
List<RetrievalPointDTO> waterSupplyPointLocationRetrieval(String tenantId, String userId,
    LocationRetrievalQuery query);

/** 原水管点位置查询 */
List<RetrievalPointDTO> rawWaterPointLocationRetrieval(String tenantId, String userId,
    LocationRetrievalQuery query);
```

### 16.6 片区/分区

```java
/** 分区树 */
List<DistrictDTO> districtTree(DistrictQueryDTO query);

/** 分区列表 */
List<DistrictDTO> districtSdkList(DistrictQueryDTO query);

/** 分区分页 */
DataStoreDTO<DistrictDTO> districtSdkPage(String tenantId, String userId,
    DistrictQueryDTO query);

/** 根据ID获取分区 */
DistrictDTO getDistrictById(String id);

/** 根据设施ID获取分区 */
DistrictDTO getDistrictByFacilityId(String facilityId);

/** 获取分区下拉列表 */
List<NameValueDTO> getDistrictList(DistrictQueryDTO queryDTO);

/** 新增分区 */
String saveDistrict(DistrictSaveUpdateDTO dto);

/** 修改分区 */
String updateDistrict(DistrictSaveUpdateDTO dto);

/** 查询片区基础设施id-name映射 */
Map<String, String> getDistrictFacilityIdNameMap(String tenantId);
```

### 16.7 泵站

```java
/** 泵站列表 */
List<PumpStationDTO> pumpStationSdkList(PumpStationQueryDTO dto);

/** 泵站分页 */
DataStoreDTO<PumpStationDTO> pumpStationSdkPage(String tenantId, String userId,
    PumpStationQueryDTO dto);

/** 泵站简要列表 */
List<PumpStationDTO> getPumpStationSimpleList(PumpStationQueryDTO query);

/** 泵站GIS分析列表 */
List<PumpStationDTO> pumpAnalysisList(PumpStationQueryDTO query);

/** 根据设施ID获取泵站详情 */
PumpStationDTO getPumpStationByFacilityIdSdk(String facilityId);

/** 新增泵站 */
void savePumpStation(String tenantId, String userId, PumpStationSaveUpdateDTO dto);

/** 新增泵站及管点 */
void savePumpStationAndPoint(String tenantId, String userId, PumpStationSaveUpdateDTO dto);

/** 修改泵站 */
void updatePumpStation(String tenantId, String userId, PumpStationSaveUpdateDTO dto);

/** 删除泵站 */
void pumpStationDelete(String tenantId, String userId, Collection<String> ids);

/** 泵站附属设施 */
List<PumpAttachmentDTO> listPumpAttachment(PumpAttachmentQueryDTO dto);
```

### 16.8 供水管线/管点

```java
/** 供水管线列表 */
List<WaterSupplyLineDTO> getWaterSupplyLineList(WaterSupplyLineQueryDTO query);

/** 供水管线分页 */
LinePageDTO<WaterSupplyLineDTO> getWaterSupplyLinePage(String tenantId, String userId,
    WaterSupplyLineQueryDTO query);

/** 供水管点列表 */
List<WaterSupplyPointDTO> waterSupplyPointSdkList(WaterSupplyPointQueryDTO dto);

/** 供水管点分页 */
DataStoreDTO<WaterSupplyPointDTO> waterSupplyPointSdkPage(Pageable page,
    String tenantId, String userId, WaterSupplyPointQueryDTO query);

/** 新增供水管线 */
String waterSupplyLineSave(String tenantId, String userId, WaterSupplyLineSaveUpdateDTO dto);

/** 新增供水管线 (不传管点) */
String waterSupplyLineSaveNew(String tenantId, String userId,
    WaterSupplyLineSaveUpdateDTO dto);

/** 修改供水管线 */
String waterSupplyLineUpdate(String tenantId, String userId,
    WaterSupplyLineSaveUpdateDTO dto);

/** 新增供水管点 */
String waterSupplyPointSave(String tenantId, WaterSupplyPointSaveUpdateDTO dto);

/** 修改供水管点 */
String waterSupplyPointUpdate(String tenantId, String userId,
    WaterSupplyPointSaveUpdateDTO dto);

/** 供水管点分析 */
PointAnalysisDTO getWaterSupplyPointAnalysisByCode(String tenantId, String code);

/** 供水管线分析 (单条) */
LineAnalysisDTO getWaterSupplyLineAnalysisByCode(String tenantId, String code);

/** 供水管线分析 (批量) */
List<LineAnalysisDTO> getWaterSupplyLineAnalysisByCodes(AnalysisQueryDTO queryDTO);

/** 供水管线分析 (按起点批量) */
List<LineAnalysisDTO> getWaterSupplyLineAnalysisByStartCodes(AnalysisQueryDTO queryDTO);
```

### 16.9 原水管线/管点

```java
/** 原水管线列表 */
List<RawWaterLineDTO> rawWaterLineList(RawWaterLineQueryDTO query);

/** 原水管线分页 */
LinePageDTO<RawWaterLineDTO> rawWaterLinePage(String tenantId, String userId,
    RawWaterLineQueryDTO query);

/** 原水管点列表 */
List<RawWaterPointDTO> rawWaterPointSdkList(RawWaterPointQueryDTO query);

/** 新增原水管线 */
String rawWaterLineSave(String tenantId, String userId, RawWaterLineSaveUpdateDTO dto);

/** 新增原水管线 (不传管点) */
String rawWaterLineSaveNew(String tenantId, String userId, RawWaterLineSaveUpdateDTO dto);

/** 修改原水管线 */
String rawWaterLineUpdate(String tenantId, String userId, RawWaterLineSaveUpdateDTO dto);

/** 新增原水管点 */
String rawWaterPointSave(String tenantId, RawWaterPointSaveUpdateDTO dto);

/** 修改原水管点 */
String rawWaterPointUpdate(String tenantId, String userId, RawWaterPointSaveUpdateDTO dto);

/** 原水管点分析 */
PointAnalysisDTO getRawWaterPointAnalysisByCode(String tenantId, String code);

/** 原水管线分析 (单条) */
LineAnalysisDTO getRawWaterLineAnalysisByCode(String tenantId, String code);

/** 原水管线分析 (批量) */
List<LineAnalysisDTO> getRawWaterLineAnalysisByCodes(AnalysisQueryDTO queryDTO);
```

### 16.10 排水实体/污水厂/污水用户

```java
/** 排水实体列表 */
List<DrainageEntityInfoDTO> drainageEntitySdkList(DrainageEntityPageQueryDTO dto);

/** 排水实体分页 */
DataStoreDTO<DrainageEntityInfoDTO> drainageEntitySdkPage(String tenantId, String userId,
    DrainageEntityPageQueryDTO dto);

/** 排水户详情 */
DrainageEntityDetailDTO getDrainageEntityDetail(String tenantId, String id,
    String facilityId, Boolean desensitization);

/** 污水用户列表 */
List<SewageUserInfoDTO> sewageUserListSdk(String tenantId, String userId,
    SewageUserListQueryDTO dto);

/** 新增污水用户 (不传管点) */
void saveNew(String tenantId, String userId, SewageUserSaveUpdateDTO dto);

/** 修改污水用户 */
void updateSewageUser(String tenantId, String userId, SewageUserSaveUpdateDTO dto);

/** 新增污水厂 */
void saveSewagePlant(String tenantId, SewageUserSaveUpdateDTO dto);

/** 修改污水厂 */
void updateSewagePlant(String tenantId, SewageUserSaveUpdateDTO dto);

/** 删除污水厂 */
void deleteSewagePlant(String tenantId, String userId, Collection<String> ids);

/** 污水厂分页 */
DataStoreDTO<SewagePlantDetailDTO> sewagePlantPage(String tenantId, String userId,
    SewageTreatmentPlantQueryDTO dto);

/** 污水厂列表 */
List<SewagePlantDetailDTO> sewagePlantList(String tenantId, String userId,
    SewageTreatmentPlantQueryDTO dto);

/** 污水厂月数据列表 */
List<SewagePlantMonthDataDTO> getSewagePlantMonthDataList(String tenantId, String userId,
    SewagePlantMonthDataQueryDTO dto);
```

### 16.11 供水厂/水源/水司

```java
/** 供水厂列表 */
List<WaterSupplyPlantDetailDTO> listWaterSupplyPlant(String tenantId, String userId,
    WaterSupplyPlantQueryDTO query);

/** 供水厂分页 */
DataStoreDTO<WaterSupplyPlantDetailDTO> waterSupplyPlantPage(String tenantId,
    String userId, WaterSupplyPlantQueryDTO query);

/** 水源分页 */
DataStoreDTO<WaterSourceDTO> waterSourcePage(String tenantId, String userId,
    WaterSourceQueryDTO query);

/** 水源列表 */
List<WaterSourceDTO> waterSourceList(WaterSourceQueryDTO query);

/** 水司水厂列表 */
List<WaterCompanyVO> waterCompanyList(String tenantId, WaterCompanySearchDTO dto);
```

### 16.12 窨井/闸站/河道

```java
/** 窨井列表 */
List<ManholeDTO> getManholeSdkList(PointQueryDTO query);

/** 窨井分页 */
DataStoreDTO<ManholeDTO> getManholeSdkPage(String tenantId, String userId,
    PointQueryDTO query);

/** 新增窨井 */
void saveManhole(String tenantId, ManholeSaveUpdateDTO dto);

/** 闸站简要列表 */
List<GateStationListDTO> getGateStationSimpleList(GateStationQueryDTO query);

/** 闸站简要分页 */
DataStoreDTO<GateStationListDTO> getGateStationSimplePage(String tenantId, String userId,
    GateStationQueryDTO query);

/** 河道管线列表 */
List<RiverLineDTO> riverLineSdkList(RiverLineQueryDTO query);

/** 河道管点列表 */
List<RiverPointDTO> riverPointSdkList(RiverPointQueryDTO dto);
```

### 16.13 车间/企业排口

```java
/** 车间列表 */
List<WorkshopDTO> getWorkshopList(String tenantId, WorkshopQueryDTO query);

/** 企业地图列表 */
List<WorkshopEnterListDTO> getWorkshopEnterList(String tenantId,
    WorkshopEnterQueryDTO queryDTO);

/** 企业排口关联企业 */
OutletEnterprisesDTO getOutletEnterprises(WorkshopEnterQueryDTO dto);

/** 企业排口关系列表 */
List<EnterpriseOutletRelationDTO> getEnterpriseOutletRelationList(
    EnterpriseOutletRelationQueryDTO dto);

/** 根据企业/厂房查询排口 */
List<EnterpriseOutletDTO> getEnterpriseOutlets(EnterpriseOutletQueryDTO query);
```

### 16.14 业务文件/通用

```java
/** 业务文件关联列表 */
List<BusinessFileRelationDTO> businessFileRelationList(BusinessFileRelationQueryDTO dto);

/** 业务文件关联数量 */
Integer businessFileRelationCount(BusinessFileRelationQueryDTO dto);

/** 按参数删除业务文件关联 */
Boolean deleteBusinessFileRelationByParams(BusinessFileRelationQueryDTO dto);

/** 新增业务文件关联 */
Boolean saveBusinessFileRelation(BusinessFileRelationDTO dto);

/** 修改业务文件关联 */
Boolean updateBusinessFileRelation(BusinessFileRelationDTO dto);

/** 批量新增业务文件关联 */
Boolean saveBusinessFileRelationList(List<BusinessFileRelationDTO> dtoList);

/** 获取基础设施ID-名称映射 */
List<CommonEnumValueItemDTO> getFacilityIdNameMap(String tenantId,
    String facilityTypeCode, String belongFacilityId);

/** 获取租户ID列表 */
List<String> getTenantIdList();

/** 通过orgId获取编码 */
Set<String> getLineCodesByOrgId(String tenantId, String orgId);
```

---

## 17. ZhSW-JCYJ — 检测检验

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-zhsw-jcyj-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IZhswJcyjService` |
| **配置 Key** | `vortex.rest.url.zhsw-jcyj` |

### 17.1 完整方法签名

```java
/** 合格区间配置列表 */
List<FactorValuePassRateRangeConfigDTO> passRateRangeConfigList(String tenantId,
    FactorValuePassRateRangeConfigQueryDTO queryDTO);

/** 设备监测项数据区间合格率日报表 */
List<FactorValueRangePassRateDTO> list(String tenantId,
    FactorValueRangePassRateQueryDTO queryDTO);

/** 设备状态记录列表 */
List<DeviceRunStatusRecordDTO> deviceRunStatusRecordList(String tenantId, String userId,
    DeviceRunStatusRecordQueryDTO queryDTO);

/** 实时数据列表 (标签卡片与地图页面) */
List<RealTimeDataMonitoringDTO> realTimeListNew(String tenantId, String userId,
    RealTimeDataMonitoringQueryDTO queryDTO);
```

---

## 18. ZhSW-CQAQSC — 重庆安全生产

| 属性 | 值 |
|------|-----|
| **Artifact ID** | `hw-cloud-sdk-zhsw-cqaqsc-remote` |
| **服务接口** | `com.vortex.cloud.sdk.api.service.IZhswCqaqscService` |
| **配置 Key** | `vortex.rest.url.zhsw-cqaqsc` |
| **说明** | 厂区安全生产 (厂侧安全生产) |

### 18.1 化验管理

```java
/** 化验指标记录-列表 */
List<LaboratoryRecordDto> laboratoryRecordList(Pageable pageable,
    LaboratoryRecordQueryDto queryDto);

/** 化验指标记录-分页 */
DataStoreDTO<LaboratoryRecordDto> laboratoryRecordPage(Pageable pageable,
    LaboratoryRecordQueryDto queryDto);

/** 化验记录分页 (无权限) */
DataStoreDTO<LaboratoryRecordDto> laboratoryRecordPageNoPermissions(String tenantId,
    Pageable pageable, LaboratoryRecordQueryDto queryDto);

/** 化验记录完成率统计 */
List<LaboratoryCompletionStatisticsDto> completionStatistics(String tenantId,
    LaboratoryRecordQueryDto queryDto);

/** 化验记录统计 (无权限控制) */
Map<String, Long> summaryNoPermissions(String tenantId, LaboratoryRecordQueryDto queryDto);

/** 简易版化验记录批量新增 */
List<OutErrorResult> easyBatchCreate(String tenantId, String userId,
    List<LaboratoryRecordEasyOutDto> laboratoryRecordOutDtoList);

/** 采样点信息列表 */
List<SamplingPointDto> samplingPointList(String tenantId, String userId,
    SamplingPointQueryDto queryDto);
```

### 18.2 生产填报

```java
/** 生产填报-填报报表列表 */
List<ReportFillInRecordDto> reportFillInRecordList(Sort sort,
    ReportFillInRecordQueryDto queryDto);

/** 根据模版ID获取指标树 (moduleId必传) */
ReportModuleIndexConfigDto treeByModuleId(String tenantId,
    ReportModuleIndexConfigQueryDto indexQueryDto);

/** 根据指标list转换指标树 */
ReportIndexConfigDto treeByList(String tenantId,
    List<ReportIndexConfigDto> reportIndexConfigDtos);

/** 获取表单数据 */
List<Map<String, Object>> getFormData(StatisticalReportRecordQueryDto queryDto);

/** 定制报表暂存、提交 */
RestResultDto<Object> fillInCustomizedReport(
    FillInCustomizedReportDto fillInCustomizedReportDto, String tenantId);

/** 根据报表ID查询详情 */
ReportFillInRecordDto getReportById(ReportFillInRecordQueryDto queryDto, String tenantId);

/** 报表分页 (无权限) */
DataStoreDTO<ReportFillInRecordDto> reportPageWithNoPermission(Pageable pageable,
    ReportFillInRecordQueryDto queryDto, String tenantId);

/** 统计各水厂各状态填报数量 */
List<ReportStatisticVo> statisticStatusCountGroupByJcss(
    ReportFillInRecordQueryDto queryDto, String tenantId);

/** 统计各状态填报数量 */
ReportStatisticVo statisticGroupByFillInStatus(
    ReportFillInRecordQueryDto queryDto, String tenantId);
```

### 18.3 交接班

```java
/** 交接班分页 (有水厂权限) */
DataStoreDTO<ScheduleRecordDto> scheduleRecordPage(String userId, Pageable pageable,
    ScheduleRecordQueryDto queryDto);

/** 交接班统计 (有水厂权限) */
ScheduleRecordCountDto scheduleRecordCount(String userId,
    ScheduleRecordQueryDto queryDto);

/** 交接班分页 (无权限, userId和tenantId都必填) */
DataStoreDTO<ScheduleRecordDto> scheduleRecordPageWithoutPermission(String userId,
    String tenantId, Pageable pageable, ScheduleRecordQueryDto queryDto);

/** 交接班统计 (无权限, userId和tenantId都必填) */
ScheduleRecordCountDto scheduleRecordCountWithoutPermission(String userId,
    String tenantId, ScheduleRecordQueryDto queryDto);

/** 交接班统计 (水厂维度) */
List<ScheduleRecordCountByJcssDto> scheduleRecordCountByJcss(String tenantId,
    ScheduleRecordQueryDto queryDto);

/** 交接班记录ID查询 */
ScheduleRecordDto getScheduleRecordById(String tenantId, String id);
```

### 18.4 其他

```java
/** 班组列表 */
List<TeamInfoDto> teamInfoList(String tenantId, Sort sort, TeamInfoQueryDto queryDto);

/** 巡检记录推送日志分页 */
DataStoreDTO<PatrolTaskRecordPushLogDto> patrolTaskRecordPushLogPage(String tenantId,
    Sort sort, PatrolTaskRecordPushLogQueryDto queryDto);
```

---

## 19. 通用配置参考

### 19.1 完整 URL 配置示例

```yaml
vortex:
  sdk:
    header-key: vtx-sdk
    header-value: 29A0D23F4B99A05D8B2580F00A3302C3
  reborn:
    jcss: false     # 基础设施 reborn 切换
  rest:
    url:
      ums: http://ums-service:8080
      device: http://device-service:8080
      jcss: http://jcss-service:8080
      file: http://file-service:8080
      cmd: http://cmd-service:8080
      flowable: http://flowable-service:8080
      event: http://event-service:8080
      lbs: http://lbs-service:8080
      pbgl: http://pbgl-service:8080
      video: http://video-service:8080
      zhsw-xcgl: http://zhsw-xcgl-service:8080
      zhsw-rygl: http://zhsw-rygl-service:8080
      zhsw-psfw: http://zhsw-psfw-service:8080
      zhsw-jcss-v2: http://zhsw-jcss-v2-service:8080
      zhsw-jcyj: http://zhsw-jcyj-service:8080
      zhsw-cqaqsc: http://zhsw-cqaqsc-service:8080
  third:
    url:
      dingtalk: https://oapi.dingtalk.com
```

### 19.2 Maven 依赖快速索引

| 业务场景 | Artifact ID |
|---------|-------------|
| 用户管理 | `hw-cloud-sdk-ums-remote` |
| 设备管理 | `hw-cloud-sdk-device-remote` |
| 基础设施 | `hw-cloud-sdk-jcss-remote` |
| 文件管理 | `hw-cloud-sdk-file-remote` |
| 设备反控 | `hw-cloud-sdk-cmd-remote` |
| 工作流 | `hw-cloud-sdk-flowable-remote` |
| 钉钉 | `hw-cloud-sdk-dingtalk-remote` |
| 事件管理 | `hw-cloud-sdk-event-remote` |
| 位置服务 | `hw-cloud-sdk-lbs-remote` |
| 评定管理 | `hw-cloud-sdk-pbgl-remote` |
| 视频监控 | `hw-cloud-sdk-video-remote` |
| 巡查管理 | `hw-cloud-sdk-zhsw-xcgl-remote` |
| 环卫人员 | `hw-cloud-sdk-zhsw-rygl-remote` |
| 配套服务 | `hw-cloud-sdk-zhsw-psfw-remote` |
| 水务设施V2 | `hw-cloud-sdk-zhsw-jcss-v2-remote` |
| 检测检验 | `hw-cloud-sdk-zhsw-jcyj-remote` |
| 安全生产 | `hw-cloud-sdk-zhsw-cqaqsc-remote` |
