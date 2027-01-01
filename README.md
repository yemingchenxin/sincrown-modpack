# 罪冕：蚀天 · SinCrown: Eclipse Pack v9.1

首次导入默认使用简体中文（`lang:zh_cn`）。Paxi 自动加载 `config/paxi/resourcepacks/sincrown_zh`，补充 JEI、FTB 任务与队伍、Xaero 地图等模组的翻译。已有实例可在游戏内选择简体中文，将该目录复制到实例的同名路径并重启游戏，无需覆盖个人 `options.txt`。

正式版 **v9.1** · 罪冕 **0.9.0**（协议 15）。客户端与服务端同时升级，先备份旧世界。旧世界检查 `serverconfig/sincrown-server.toml`，设 `crownDominance = true` 并重启。

F6 打开首页「蚀天之路」，沿十个菱形从选途走到断冠升华。圆形节点是支线：军需、铸兵、猎王能永久改变个人施法与接击。旧档可在章节列表选择首页，选途、觉醒和世界记录自动补记，制作、击杀与接击需亲自完成。通关六个不同罪域，在王座献三枚诏印挑战路西法。暮色、灾变、铁魔法首领提供主途径材料；JEI 查看七条替代铸兵配方及军需配方。跨维度罪种默认开启，村民、宠物与命名生物也可能被替换，服主可以关闭 `sinSeedEnabled`。详见[平衡表](BALANCING.md)。

业力会增强主途径被动，暴食可参与共鸣。仓储仍使用 Refined Storage 2.0.10。客户端可在 `config/sincrown-client.toml` 调整 `hudScale`（0.5–1.5）和 `hudOpacity`（0.2–1），独立切换技能栏、目标面板、横幅、脉冲与被动快报。小屏幕会自动限制放大比例。联机双方请同步更新。

Minecraft **1.21.1** · NeoForge **21.1.268** · 64 位 **Java 21**。一至四人，六域任选顺序。世界堕落位阶决定主线；任务书记录经历，不要求先做支线。建议先用新世界，客户端起步分配 6–8 GiB 堆内存。

## Iris 光影

新实例默认关闭光影。进入世界按 **F12**，在光影菜单启用并选择一款，点击「应用」。也可从视频设置进入。预选 **Complementary Reimagined r5.10.1**（保留方块风格）；喜欢写实天空和水面可选 **Complementary Unbound r5.10.1**；优先帧率可选 **MakeUp Ultra Fast 9.6c**。光影 ZIP 由启动器从 Modrinth 下载到 `shaderpacks/`，无需解压。罪域天空或战斗提示显示异常时可在同一菜单关闭光影。

客户端配套锁定 Iris 1.8.12 和 Sodium 0.6.13。不要叠加旧版 v8 的 Sodium 0.8.15。光影开关与重载快捷键默认未绑定，保留罪冕的 K、R、O。已有 v8 服务器必须同步更新。

## 直接开始

1. 在 Prism Launcher 创建实例 → 导入；Modrinth App 创建实例 → 从文件导入；PCL2 / HMCL 使用支持 Modrinth 格式的版本，将 `dist/SinCrown-Eclipse-Pack-v9.1.mrpack` 拖入或选择导入整合包。选择 Java 21。**当前脚本默认导出 51 个 CDN 下载项（含 3 款光影），内嵌 10 个 JAR**：灾变、机械动力、Simply Swords、Iron's Spells 'n Spellbooks，以及罪冕、FTB 三件套、暮色森林和 Keybind Conflict Menu。启动器无需再单独下载这四个大模组。若不识别 `.mrpack`，手动新建 1.21.1 / NeoForge 21.1.268 隔离实例，退出后将本工程**已拉取完成**的 `overrides/` 内全部目录和 `options.txt`直接复制到游戏目录，不要多套一层 `overrides`。
2. **客户端和服务端默认都包含[暮色森林 4.8.3345（CurseForge 官方文件）](https://www.curseforge.com/minecraft/mc-mods/the-twilight-forest/files/7797302)。** HMCL 联机时房主与朋友分别导入同一份新版 `.mrpack`，无需额外放入 JAR。请新建隔离实例以免混用。世界达到位阶 II 后可进入暮色森林。
3. 初始配置关闭可选 Sound Physics 下载，保留六域原始立体声。若要装目标版本下的测试版，见下方开关。新实例自带下表预设；旧实例请在「选项 → 控制 → 按键」逐项调整，保留自己的画面和音量设置。
4. 进入生存世界，核对《罪冕启示录》与 FTB 任务书各一本、四份鸡蛋三明治。启示录由主模组发放，其他物资按世界和 UUID 记一次。FTB 任务书在 `config/ftbquests/quests/lang/zh_cn.snbt`，非中文客户端也回退到中文。手动勾选是实践清单；击杀、世界里程碑和三罪共鸣以实际进度判定。

## 游戏内按键指南

进入世界后按 **Esc → 左上角「模组按键」**。翻页查看任务、地图、合成、装备、法术、灾变、机械动力和画面设置。重新打开就能看到修改后的键位。背包悬停看 JEI，切换部分武器、法术书或穿戴特定灾变装备时，快捷栏上方短暂提示；相同提示间隔 30 秒。

客户端内置 [Keybind Conflict Menu 0.1.4](https://www.curseforge.com/minecraft/mc-mods/keybind-conflict-menu/files/10573170)。多个适用功能共用一个键时，滚轮选择，回车或再按原键确认，也可以直接点击；Esc 取消。未绑定的功能仍需先在控制选项中分配按键。重建包时把该文件原名放入 `overrides/mods/`。

## 整合包预设快捷键速查表

|功能|快捷键|
|---|---|
|罪冕主动技 1 / 2 / 3、终极技|R / V / Z / B|
|技能树、黄金私库|K / H|
|《罪冕启示录》术语速查、切换实时数值栏|O / Shift + O；悬停技能或装备时按住 Shift 查看详解|
|Iron's 施法、法术轮盘|C / 左 Alt|
|Better Combat 佯攻|X（此版本未注册翻滚键）|
|Curios 饰品、精妙背包|G / N|
|Simply Swords 主手、副手能力|Y / U|
|灾变武器、头盔、胸甲、靴子|`\` / `[` / `]` / `'`|
|Xaero 大地图、新建路标、路标列表、放大小地图|M / Insert / End / `;`|
|任务、队伍、死亡历史、神化世界等级|F6 / F7 / F8 / F9|
|原版命令、聊天|`/` / T；创造栏保存、加载改为小键盘 8、9|
|机械动力思索、蓝图菜单、工具箱|I / `-` / `=`；机械动力专用修饰键依次为 Home、小键盘 6、小键盘 7|
|Jade 详情、JEI 容器内查配方和用途|反引号、`,` / `.`（或鼠标侧键 4 / 5）|
|JEI 收藏、聚焦搜索、显示/隐藏|0、Ctrl + PageUp、Ctrl + PageDown|
|任务书切章、缩放、搜索|Ctrl + 左右、Ctrl + 上下、Ctrl + 小键盘除号|
|精妙背包排序、神化比较装备|F10、右 Shift|

**推荐新建 v9.1 实例再迁移世界。** 旧版 `options.txt` 和配置会覆盖新版布局。需要保留个人设置时，先备份，在关游戏后只合并新版的 `key_` 行和 GUI、聊天参数，原文件保留唯一 `version:3955` 行。同步 `config/` 中的 `sincrown-client.toml`、`xaerohud.txt`、`jade/jade.json`、`irons_spellbooks-client.toml` 和 `ftbquests-client.snbt`。不要直接复制旧 `config/`。服务端不含上述客户端预设。

GUI 默认缩放 2，技能栏靠左，Jade 避开 Boss 条，右上角保留药水、地图和坐标；战力面板默认战斗时显示，空间不足时轮显或让位给战斗快报。`Shift+O` 切换战力显示，单按 `O` 查术语。关闭原版移动教学弹窗，进入世界后按 F6 查看任务。为避免一次按键触发多个操作，任务编辑、JEI 作弊及部分重复鼠标快捷键不预绑；**JEI 查配方和用途请用逗号、句号或鼠标侧键**。

[完整按键表](manifests/keybindings.tsv)列出 57 个 JAR、原版和模组的 234 个注册项、上下文与预设。预设只在新实例初始化，玩家改键后不会在重启时重置。游戏内“重置全部”会恢复各模组原始键位，不会恢复整合包预设。

## 四幕路标

|位阶|此时去做什么|
|---|---|
|I · 灰烬|在启示录打开投影，祭坛核心四向各隔一格放仪式台。右击选途，K 学觉醒。任一域收集祭品，持三枚入圣殿，击败首位魔君。|
|II · 初蚀|暮色森林入境解除限制，林中仍需按自身顺序推进。挑战另一座罪域，收集第二枚印记；秘法、农田和工坊均可选。|
|III · 双冕|两域通关。尝试六秒三罪接力；单人装备另两途印记再以技能凑齐。满 1100 且已通对应域、学终极技后尝试跨系。祭坛四台各一紫水晶碎片可变轨，K 切页悬停按键绑定。|
|IV · 蚀天|通关任意三域或当前位阶达到 IV，即可使用召唤物、祭坛和灾厄之眼，按讨伐录挑战灾变八王；不会清除地图中自然生成的敌人。|

色欲路线：用花苑钥点亮绯棘门框，进残香花苑后潜行用钥寻路。从三座悬丝花亭各取一枚誓约花印，在猩红剧场献印挑战阿斯蒙蒂斯。

懒惰路线：点按技能立即施放，按住 5 刻进入架势，40 刻自动释放。进入沉眠钟域后，潜行右键钟钥寻找停摆钟塔。集齐三枚停摆发条印，在永眠钟殿献印挑战贝尔芬格。首次个人通关解锁永眠终章。

暴食路线：用饕渊骨钥进入腐蜜饕渊，在三座残宴储窖取齐饕餮齿印，叠为一组后去星宴巨皿召唤别西卜。个人奖励由主模组发放。

罪域内手持钥匙潜行右键，每五秒寻路一次；集齐三份祭物后改寻圣殿。详细数值见 [BALANCING.md](BALANCING.md)。

## 联机与开服

1. 在独立空目录，用 Java 21 执行 `java -jar neoforge-21.1.268-installer.jar --installServer`，安装器从 NeoForge 官方获取。Windows 执行 `run.bat`，Linux 用 `sh run.sh`。首次生成 EULA 后自行阅读并同意才继续。停服。
2. 解压 `dist/SinCrown-Eclipse-Pack-v9.1-server.zip` 到该目录，`mods/`、`config/`、`defaultconfigs/`、`kubejs/` 与启动脚本同级。ZIP 已排除客户端专用 JAR，不含 Java 或加载器。两端已内置相同版本的暮色森林。启动后使用相同版本客户端加入，FTB Teams 建队。
3. 新世界使用 `defaultconfigs/sincrown-server.toml`，已有世界先备份，停服同步到 `<世界>/serverconfig/sincrown-server.toml`，按实例实际配置核对。TOML 和 startup 脚本需重启；数据包与 server 脚本可 `/reload`。不要将测试调阶命令用于正式世界。
4. 测试档 OP（等级 2）检查 `/datapack list enabled`、`/sincrown tier get`、`/scoreboard players get #tier sc_world`、`/sincrown stats`。用 `/sincrown tier set 2`、`4`、`1` 检验门禁、公告与降阶；已通关任意三域时灾变仍开放。进度不可逆，标签随当前位阶变化。检查 `logs/latest.log`、KubeJS 启动及服务脚本日志。静态验收不替代实际开服测试。

## 工程命令（PowerShell）

从 Git 克隆后，仓库已含罪冕和暮色森林。先执行下面的 `--locked --require-twilight --export-mrpack` 命令补齐其他依赖并生成 `dist/`。路径可换成实际克隆目录和 Python 3.11+ 解释器。

```powershell
Set-Location D:\project\sincrown-modpack
$packPy = 'D:\project\sincrown\.venv\Scripts\python.exe'
& $packPy -B scripts/fetch_mods.py --dry-run
& $packPy -B scripts/fetch_mods.py --dry-run --online
# 仅在更改映射或升级模组后重建审计表、options.txt 与补载数据；先补齐 JAR。
& $packPy -B scripts/audit_keys.py
& $packPy -B scripts/fetch_mods.py --locked --require-twilight --export-mrpack
& $packPy -B scripts/validate_modpack.py
node scripts/check_events.js
```

`--locked` 只读 `manifests/resolved.json`，三种模式均校验全部 52 个 Modrinth JAR 和 3 个光影 ZIP 的 SHA-512。默认 `--bundle-over-mb 10.0`，本地大小 **严格大于 10 MiB**（10 × 1024 × 1024 字节）的 Modrinth 模组以 `ZIP_STORED` 直接放入 `overrides/mods/`，从 CDN 索引移除；等于阈值的仍走 CDN。罪冕、暮色森林与 FTB 三件套始终内嵌。可改为其他非负阈值，或任选下面一条命令替代默认导出：

```powershell
# 模组全部内嵌：仅 3 个光影 ZIP 走 CDN，内嵌 58 个 JAR。游戏本体和加载器仍可能需要联网。
& $packPy -B scripts/fetch_mods.py --locked --require-twilight --export-mrpack --bundle-over-mb 0
# Modrinth 全走 CDN：55 个下载项，仅内嵌 5 个本地、CF 和 FTB JAR。
& $packPy -B scripts/fetch_mods.py --locked --require-twilight --export-mrpack --cdn-only
```

`--cdn-only` 与 `--bundle-over-mb` 互斥。每次导出会覆盖同名 `.mrpack` 和索引；服务端 ZIP 始终包含当前组合的 48 个非客户端专用 JAR。已发布的旧版附件不会随本地导出更新。

要重新查询最新稳定版并拉取，执行 `& $packPy -B scripts/fetch_mods.py`；同一次附加 `--export-mrpack` 生成索引、客户端包和服务端 ZIP。`--with-beta` 额外选装 Sound Physics 测试版，变更档案时去掉 `--locked`。更新前将旧的外部 JAR 移到工程外单独备份；脚本拒绝打包未知或多余 JAR，不会自动删除。保持罪冕本地 JAR 原样。不要直接把联网游玩过的实例作为导出源。

脚本用 Python 3.11+，指定的 3.10 虚拟环境通过 pip 附带的 tomli 兼容；验证另需 JDK 21 的 `javap`、Node.js 和同级主仓库构建产物。默认 Modrinth 查询仅接受正式版。必需库 Player Animator 和 MezzConfig 在此组合只有 beta，按清单白名单选择且在解析时打印。FTB 三件套由官方 Maven 固定版本与摘要，其他 CF 项见 `manifests/mods.json`。服务端 ZIP 为本地部署副本。文件和用途见 [FILES.md](FILES.md)。
