import { Capacitor } from '@capacitor/core';
import { Directory, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.folioNativeBackup = {
  isAvailable() {
    return Capacitor.isNativePlatform();
  },
  async save(json) {
    const fileName = `foliobook-library-${new Date().toISOString().slice(0, 10)}.json`;
    const result = await Filesystem.writeFile({
      path: fileName,
      data: json,
      directory: Directory.Documents,
      recursive: true,
    });
    await Share.share({
      title: 'Резервная копия FolioBook',
      text: 'Резервная копия моей книжной библиотеки',
      url: result.uri,
      dialogTitle: 'Сохранить резервную копию',
    });
  },
};
