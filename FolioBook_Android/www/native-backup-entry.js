import { Capacitor } from '@capacitor/core';
import { Directory, Encoding, Filesystem } from '@capacitor/filesystem';
import { Share } from '@capacitor/share';

window.folioNativeBackup = {
  isAvailable() {
    return Capacitor.isNativePlatform();
  },
  async saveArchive(base64) {
    const fileName = `foliobook-full-backup-${new Date().toISOString().slice(0, 10)}.zip`;
    const result = await Filesystem.writeFile({ path: fileName, data: base64, directory: Directory.Documents, recursive: true, encoding: Encoding.BASE64 });
    await Share.share({ title: 'Полная резервная копия FolioBook', text: 'Библиотека и файлы книг', url: result.uri, dialogTitle: 'Сохранить полную копию' });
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
