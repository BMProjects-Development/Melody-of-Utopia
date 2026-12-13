# Melody-of-Utopia

## Важная информация:
- Версия игры - 1.21.1
- Загрузчик модов - NeoForge
- Версия NeoForge - 21.1.265+

## MoU Tweaks и Git LFS

Для загрузки и обновления `mods/mou_tweaks-*.jar` нужен Git LFS.
После установки Git LFS выполните в папке уже клонированной сборки

```sh
git lfs install --local
git lfs pull
```

При обновлении мода замените старый JAR новым. Команда `git add -A -- "mods/mou_tweaks-*.jar"` подготовит удаление старого файла и добавление нового. После коммита Git LFS отправит новый файл при `git push`.
