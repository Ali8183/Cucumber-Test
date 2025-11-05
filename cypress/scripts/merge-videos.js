import { execSync } from 'child_process';
import { readdirSync, statSync, existsSync, mkdirSync, writeFileSync, unlinkSync } from 'fs';
import { join, resolve } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

// Cypress videos klasörünün yolu
const videosFolder = resolve(__dirname, '../cypress/videos');
const outputFolder = resolve(__dirname, '../cypress/merged-videos');
const outputFile = join(outputFolder, `merged-${Date.now()}.mp4`);

// Çıktı klasörünü oluştur
if (!existsSync(outputFolder)) {
  mkdirSync(outputFolder, { recursive: true });
}

// FFmpeg'in yüklü olup olmadığını kontrol et
function checkFFmpeg() {
  try {
    // Windows için shell: true ekle
    const options = { 
      stdio: 'ignore',
      shell: process.platform === 'win32' ? true : false
    };
    execSync('ffmpeg -version', options);
    return true;
  } catch (error) {
    return false;
  }
}

// Video dosyalarını bul ve sırala
function getVideoFiles() {
  if (!existsSync(videosFolder)) {
    console.error(`❌ Videos klasörü bulunamadı: ${videosFolder}`);
    return [];
  }

  const files = readdirSync(videosFolder)
    .filter(file => file.endsWith('.mp4') && !file.startsWith('merged-'))
    .map(file => ({
      name: file,
      path: join(videosFolder, file),
      time: statSync(join(videosFolder, file)).mtime
    }))
    .sort((a, b) => a.time - b.time);

  return files;
}

// Videoları birleştir
function mergeVideos(videoFiles) {
  if (videoFiles.length === 0) {
    console.error('❌ Birleştirilecek video dosyası bulunamadı!');
    console.log('\n💡 Önce testleri çalıştırın: npm run cypress:run');
    process.exit(1);
  }

  console.log(`\n📹 ${videoFiles.length} video dosyası bulundu:\n`);
  videoFiles.forEach((file, index) => {
    console.log(`  ${index + 1}. ${file.name}`);
  });

  if (!checkFFmpeg()) {
    console.error('\n❌ FFmpeg bulunamadı!');
    console.log('\n📥 FFmpeg kurulumu için:');
    console.log('   Windows: https://www.gyan.dev/ffmpeg/builds/ adresinden indirin');
    console.log('   veya: winget install ffmpeg');
    console.log('   veya: choco install ffmpeg');
    console.log('\n💡 Alternatif: Videoları manuel olarak birleştirebilirsiniz.');
    process.exit(1);
  }

  console.log('\n🔄 Videolar birleştiriliyor...\n');

  // FFmpeg concat demuxer kullanarak birleştirme
  const fileListPath = join(outputFolder, 'filelist.txt');
  const fileListContent = videoFiles
    .map(file => `file '${file.path.replace(/\\/g, '/')}'`)
    .join('\n');

  try {
    // Geçici dosya listesi oluştur
    writeFileSync(fileListPath, fileListContent, 'utf8');

    // FFmpeg ile birleştir - y flag ile override, loglevel ile minimal output
    const ffmpegCommand = `ffmpeg -y -loglevel error -f concat -safe 0 -i "${fileListPath}" -c copy "${outputFile}"`;
    
    // Windows için shell: true ekle
    const options = {
      stdio: 'inherit',
      shell: process.platform === 'win32' ? true : false,
      maxBuffer: 10 * 1024 * 1024 // 10MB buffer
    };
    
    console.log('FFmpeg komutu çalıştırılıyor...');
    console.log('Lutfen bekleyin, video birlesimi devam ediyor...\n');
    execSync(ffmpegCommand, options);

    // Geçici dosyayı sil
    unlinkSync(fileListPath);

    console.log(`\n✅ Videolar başarıyla birleştirildi!`);
    console.log(`📁 Çıktı dosyası: ${outputFile}\n`);
  } catch (error) {
    console.error('\n❌ Video birleştirme hatası:', error.message);
    // Geçici dosyayı temizle
    try {
      if (existsSync(fileListPath)) {
        unlinkSync(fileListPath);
      }
    } catch (cleanupError) {
      // Ignore cleanup errors
    }
    process.exit(1);
  }
}

// Ana fonksiyon
function main() {
  console.log('🎬 Cypress Video Birleştirici\n');
  
  const videoFiles = getVideoFiles();
  mergeVideos(videoFiles);
}

main();

