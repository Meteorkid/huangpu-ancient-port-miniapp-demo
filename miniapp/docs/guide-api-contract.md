# Guide API Contract

本文档定义黄埔古港小程序文字导览的数据边界与远端接口。当前 Demo 默认使用 30 条来源核查知识、6 个浏览主题和 8 个双语术语，`config/guide-api-config.js` 中的远端开关保持关闭；部署自有 HTTPS 网关并完成微信 request 合法域名配置后才能启用。

## 本地内容发布门槛

- 知识单元必须同时满足 `publicationStatus: published`、`reviewStatus: source-checked` 与 `aiCitationAllowed: true`。
- 每条知识必须归入允许的主题；缺失或伪造主题 ID 时停止发布。
- 问题、回答、核心知识点和三类受众提示必须具备完整中英文；追问只能引用当前知识库中存在的条目。
- 问题和别名在 Unicode 规范化后不得与其他条目冲突；发生碰撞时相关条目全部停止发布。
- 来源 ID 不得重复；来源必须已登记为 `citation-only`，并通过 HTTPS、机构、标题与权利字段校验。
- `services/guide-knowledge-publication-service.js` 采用失败关闭策略：任一门槛不满足时，整条知识不进入本地问答。
- `services/guide-glossary-service.js` 只发布具有双语定义和有效来源的统一术语。
- `services/guide-knowledge-discovery-service.js` 只搜索和筛选已发布问题；模糊关键词不会直接触发回答或生成新结论，用户点击问题后仍通过知识 ID 精确读取审核内容。

## 安全边界

- 小程序包只保存公开的 API Base URL，不保存模型 Key、AppSecret、供应商 Token 或长期签名密钥。
- 接口按匿名、单轮、非流式方式工作，不上传历史对话。
- 小程序不自动附加 OpenID、姓名、学校、班级、设备信息或精确位置；问题正文由用户输入，界面必须提示不要填写个人信息。
- 从景点详情进入导览时只传递经内容服务验证的 `placeId`；不传坐标、访问轨迹或未登记页面参数。
- 服务端只检索 `published + aiCitationAllowed` 的知识单元，来源信息由知识库关联，不接受模型自行生成的 URL。
- 客户端完成整条响应校验后才显示答案；校验失败时不显示模型原文。

## 请求

`POST /v1/guide/answer`

```json
{
  "clientRequestId": "cq_m5q12abc_9x7d4k2p1s0a",
  "question": "清代海关如何查验货物？",
  "language": "zh",
  "audienceMode": "visitor",
  "context": {
    "placeId": "yuehai-customs",
    "routeId": "port-introduction-route"
  }
}
```

约束：

- `clientRequestId`：16–64 个字母、数字、下划线或连字符；手动重试复用同一 ID。
- `question`：去除首尾空白后 1–300 个 Unicode 字符，不接受控制字符。
- `language`：只允许 `zh | en`。
- `audienceMode`：只允许 `visitor | study | international`。
- `context`：可省略；只允许项目中已存在的 `placeId` 与 `routeId`。
- 请求 JSON 不超过 4 KB，未知字段由服务端拒绝。

## 成功回答

```json
{
  "requestId": "req_01JZ19QW8D1KG0WJ9B4T",
  "clientRequestId": "cq_m5q12abc_9x7d4k2p1s0a",
  "language": "zh",
  "audienceMode": "visitor",
  "outcome": "answered",
  "answer": "……",
  "keyPoint": "……",
  "sourceRefs": [
    {
      "id": "source-yuehai-001",
      "title": "……",
      "publisher": "……",
      "sourceType": "official",
      "sourceLevel": "A",
      "rightsStatus": "citation-only",
      "url": "https://approved.example.org/source/001"
    }
  ],
  "relatedPlaceIds": ["yuehai-customs"],
  "followUpQuestions": ["黄埔挂号口承担什么职能？"],
  "evidenceStatus": "supported",
  "refusalReason": "",
  "safetyNote": ""
}
```

不变量：

- `supported` 与 `partially-supported` 的 `outcome` 必须是 `answered`，且至少包含一个完整有效来源。
- `partially-supported` 必须通过 `safetyNote` 说明不能确认的部分。
- 来源最多 8 条，ID 不重复，URL 为空或属于配置白名单的 HTTPS 地址。
- 来源的 `rightsStatus` 必须为 `citation-only`；来源对象不得携带图片、图集、音视频、模型、附件 URL 或网页正文。
- 回答只使用纯文本，不返回 HTML、可执行富文本或未经校验的 Markdown 链接。
- 返回的语言、受众和 `clientRequestId` 必须与请求一致。

## 结构化拒答

资料不足、项目外问题、提示注入和不安全内容返回 HTTP 200 的拒答结果，不伪装成网络错误。

```json
{
  "requestId": "req_01JZ19QW8D1KG0WJ9B4T",
  "clientRequestId": "cq_m5q12abc_9x7d4k2p1s0a",
  "language": "zh",
  "audienceMode": "study",
  "outcome": "refused",
  "answer": "现有审核资料不足以确认这个说法。",
  "keyPoint": "",
  "sourceRefs": [],
  "relatedPlaceIds": [],
  "followUpQuestions": [],
  "evidenceStatus": "insufficient",
  "refusalReason": "insufficient_evidence",
  "safetyNote": ""
}
```

`refusalReason` 只允许：

- `insufficient_evidence`
- `out_of_scope`
- `prompt_injection`
- `unsafe_content`

## 系统错误

```json
{
  "requestId": "req_01JZ19QW8D1KG0WJ9B4T",
  "clientRequestId": "cq_m5q12abc_9x7d4k2p1s0a",
  "error": {
    "code": "GUIDE_TIMEOUT",
    "retryable": true,
    "retryAfterSeconds": 3
  }
}
```

允许的服务端错误码：`BAD_JSON`、`INVALID_REQUEST`、`PAYLOAD_TOO_LARGE`、`RATE_LIMITED`、`INTERNAL_ERROR`、`UPSTREAM_INVALID_RESPONSE`、`SERVICE_UNAVAILABLE`、`GUIDE_TIMEOUT`。

客户端内部还会使用 `NETWORK_ERROR`、`CLIENT_TIMEOUT`、`REQUEST_ABORTED` 和 `INVALID_RESPONSE`。不做隐式自动重试；手动重试复用 `clientRequestId`。页面隐藏、清除问答或发起新请求时中止旧请求。

## 启用清单

1. 部署独立 HTTPS API Gateway，并限制请求体、频率、总处理时间和日志字段。
2. 关闭模型供应商训练使用，设置最短数据保留周期。
3. 将正式域名加入微信小程序 request 合法域名。
4. 在 `config/guide-api-config.js` 填写 Base URL 与完全匹配的 `apiHost`，再设置 `enabled: true`。
5. 使用正式 AppID 恢复域名校验，复核 `urlCheck` 与 source map 配置。
6. 运行 `node --test tests/*.test.js`，再在开发者工具和至少一台真机验证请求、取消、超时、来源复制和中英文布局。
