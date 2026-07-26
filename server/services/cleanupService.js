import cron from 'node-cron';
import { cleanupExpiredUploads } from './tempUploadService.js';

/**
 * Initialize the scheduled cleanup cron job.
 * Runs daily at 2:00 AM to delete expired temporary uploads.
 */
export function initCleanupCron() {
  // Run daily at 2:00 AM
  cron.schedule('0 2 * * *', async () => {
    console.log('\n🧹 Running scheduled cleanup of expired uploads...');
    try {
      const result = await cleanupExpiredUploads();
      console.log(`✅ Cleanup complete: ${result.filesDeleted} files deleted, ${result.recordsDeleted} records removed`);
    } catch (error) {
      console.error('❌ Cleanup job failed:', error.message);
    }
  });

  console.log('⏰ Cleanup cron job scheduled (daily at 2:00 AM)');
}
