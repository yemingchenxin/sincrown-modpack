PlayerEvents.loggedIn(e => {
  const p = e.player
  // World-scoped UUID marker survives death. SinCrown calls GuideBook.issue on login.
  const key = 'scPackWelcome_' + String(p.uuid)
  if (e.server.persistentData.getBoolean(key)) return
  if (Platform.isLoaded('ftbquests') && !p.inventory.contains(Item.of('ftbquests:book'))) p.give(Item.of('ftbquests:book'))
  if (Platform.isLoaded('farmersdelight')) p.give(Item.of('farmersdelight:egg_sandwich', 4))
  e.server.persistentData.putBoolean(key, true)
  p.tell(Text.of('§5【罪冕】§fF6 打开任务书 → 蚀天之路 · K 技能 · O 术语 · Shift+O 数值'))
})
