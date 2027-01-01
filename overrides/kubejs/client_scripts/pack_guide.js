// Client-only. Read the live KeyMappings, including NeoForge modifiers, on every display.
(() => {
  const MC = Java.loadClass('net.minecraft.client.Minecraft')
  const Button = Java.loadClass('net.minecraft.client.gui.components.Button')
  const Pause = Java.loadClass('net.minecraft.client.gui.screens.PauseScreen')
  const Book = Java.loadClass('net.minecraft.client.gui.screens.inventory.BookViewScreen')
  const Pages = Java.loadClass('net.minecraft.client.gui.screens.inventory.BookViewScreen$BookAccess')
  const List = Java.loadClass('java.util.ArrayList')
  const Init = Java.loadClass('net.neoforged.neoforge.client.event.ScreenEvent$Init$Post')
  const Tooltip = Java.loadClass('net.neoforged.neoforge.event.entity.player.ItemTooltipEvent')
  const Tick = Java.loadClass('net.neoforged.neoforge.client.event.ClientTickEvent$Post')
  const Slot = Java.loadClass('net.minecraft.world.entity.EquipmentSlot')
  const Container = Java.loadClass('net.minecraft.client.gui.screens.inventory.AbstractContainerScreen')
  const groups = [
    ['出发前 · FTB 与地图', '任务书里领取奖励。',
      ['查看任务','key.ftbquests.quests'], ['组队','key.ftbteams.open_gui'],
      ['世界地图','gui.xaero_open_map'], ['标记当前位置','gui.xaero_new_waypoint'],
      ['路标列表','gui.xaero_waypoints_key'], ['死亡记录','key.corpse.death_history']],
    ['找材料 · JEI', '在背包里指向物品。',
      ['怎么做','key.jei.showRecipe'], ['能做什么','key.jei.showUses'], ['收藏','key.jei.bookmark'],
      ['搜索','key.jei.focusSearch'], ['显示物品栏','key.jei.toggleOverlay']],
    ['整理装备', '戴上背包再打开。',
      ['精妙背包','key.sophisticatedbackpacks.open_backpack'], ['容器排序','key.sophisticatedcore.sort'],
      ['饰品栏','key.curios.open.desc'], ['神化装备对比','key.apotheosis.compare_equipment'], ['世界等级','key.apotheosis.open_world_tier_select']],
    ['法术与近战', '装备法术书后选法术。',
      ['法术轮盘','key.irons_spellbooks.spell_wheel'], ['施法','key.irons_spellbooks.spellbook_cast'],
      ['佯攻','keybinds.bettercombat.feint'], ['Simply Swords 主手','key.simplyswords.mainhand_ability'], ['副手能力','key.simplyswords.offhand_ability']],
    ['灾变 · 特殊能力','仅部分装备有主动技。',
      ['武器','key.cataclysm.ability'], ['头盔','key.cataclysm.helmet_ability'], ['胸甲','key.cataclysm.chestplate_ability'], ['靴子','key.cataclysm.boots_ability']],
    ['机械动力与仓储','指向组件，按住思索。',
      ['思索','key.ponder.ponder'], ['蓝图菜单','create.keyinfo.toolmenu'], ['工具箱','create.keyinfo.toolbelt'],
      ['合成材料存回网络','key.refinedstorage.clear_crafting_grid_matrix_to_network']],
    ['任务书内 · FTB','打开任务书后使用。',
      ['上一章','key.ftbquests.gui.prev_chapter'], ['下一章','key.ftbquests.gui.next_chapter'],
      ['放大','key.ftbquests.gui.zoom_in'], ['缩小','key.ftbquests.gui.zoom_out'], ['搜索','key.ftbquests.gui.search']],
    ['观察与画面','对准方块查看详情。',
      ['Jade 详情','key.jade.show_details'], ['放大小地图','gui.xaero_enlarge_map'], ['Iris 光影','iris.keybind.shaderPackSelection']]
  ]
  let mappings = null
  function key(name) {
    if (!mappings) {
      mappings = {}
      for (const m of MC.getInstance().options.keyMappings) mappings[String(m.getName())] = m
    }
    const m = mappings[name]
    return !m ? '' : m.isUnbound() ? '未绑定' : String(m.getTranslatedKeyMessage().getString())
  }
  function openGuide() {
    const pages = new List()
    groups.forEach(group => {
      let text = '§3§l' + group[0] + '§r\n' + group[1] + '\n\n'
      group.slice(2).forEach(row => {
        const value = key(row[1])
        if (value) text += row[0] + ' §1' + value + '§r\n'
      })
      pages.add(Text.of(text))
    })
    pages.add(Text.of('§3§l按键冲突§r\n\n出现菜单时，滚轮选择，回车确认，也可直接点击。Esc 取消。\n\n显示未绑定？去选项 → 控制 → 按键绑定，搜索功能名设置。'))
    MC.getInstance().setScreen(new Book(new Pages(pages)))
  }
  NativeEvents.onEvent(Init, event => {
    if (event.getScreen() instanceof Pause) {
      event.addListener(Button.builder(Text.of('模组按键'), openGuide).bounds(6, 6, 76, 20).build())
    }
  })
  const armor = {
    'cataclysm:cursium_helmet': 'helmet', 'cataclysm:ignitium_helmet': 'helmet',
    'cataclysm:cursium_boots': 'boots', 'cataclysm:bloom_stone_pauldrons': 'chestplate'
  }
  function hint(id, off) {
    if (armor[id]) return '灾变 · 装备后发动 ' + key('key.cataclysm.' + armor[id] + '_ability')
    if (/^irons_spellbooks:.*(spell_book|spellbook|staff|wand)/.test(id)) {
      return '法术书 · 选法术 ' + key('key.irons_spellbooks.spell_wheel') + '  施法 ' + key('key.irons_spellbooks.spellbook_cast')
    }
    if (/^sophisticatedbackpacks:.*backpack$/.test(id)) return '精妙背包 · 佩戴后打开 ' + key('key.sophisticatedbackpacks.open_backpack')
    if (id.startsWith('artifacts:')) return '饰品 · 打开饰品栏 ' + key('key.curios.open.desc')
    if (id === 'create:schematic') return '机械动力 · 蓝图菜单 ' + key('create.keyinfo.toolmenu')
    if (id.endsWith('_toolbox') && id.startsWith('create:')) return '机械动力 · 工具箱 ' + key('create.keyinfo.toolbelt')
    if (id.startsWith('simplyswords:') && !/(gem|rune|template|book|material)/.test(id)) {
      return '如有主动技 · ' + (off ? '副手 ' + key('key.simplyswords.offhand_ability') : '主手 ' + key('key.simplyswords.mainhand_ability'))
    }
    return ''
  }
  NativeEvents.onEvent(Tooltip, event => {
    if (!(MC.getInstance().screen instanceof Container)) return
    const id = String(event.getItemStack().id)
    if (id.startsWith('sincrown:')) return
    const message = hint(id, false)
    if (message) event.getToolTip().add(Text.of('§b' + message))
    if (key('key.jei.showRecipe')) event.getToolTip().add(Text.of('§7JEI · 配方 ' + key('key.jei.showRecipe') + '  用途 ' + key('key.jei.showUses')))
  })

  // Announce changes only, never poll the whole inventory or repeat while holding an item.
  let previous = null
  let last = {}
  let ticks = 0
  NativeEvents.onEvent(Tick, () => {
    const mc = MC.getInstance()
    const player = mc.player
    if (!player) { previous = null; last = {}; return }
    if (mc.screen || mc.getOverlay() || mc.options.hideGui || ++ticks % 5 !== 0) return
    const items = [player.getMainHandItem(), player.getOffhandItem(), player.getItemBySlot(Slot.HEAD),
      player.getItemBySlot(Slot.CHEST), player.getItemBySlot(Slot.FEET)].map(stack => String(stack.id))
    const old = previous
    previous = items
    if (!old) player.displayClientMessage(Text.of('§bEsc → 模组按键 §7查看整合包操作'), false)
    // Rhino reuses the loop scope across slots.
    let message
    for (let i = 0; i < items.length; i++) {
      if (old && old[i] === items[i]) continue
      message = hint(items[i], i === 1)
      if (!message || (last[message] && ticks - last[message] < 600)) continue
      last[message] = ticks
      player.displayClientMessage(Text.of('§b' + message), true)
      break
    }
  })
})()
