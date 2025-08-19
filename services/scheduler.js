import cron from 'node-cron';

export default function scheduler() {
  cron.schedule('* * * * *', () => {
    console.log('Ejecutando tarea programada...');
    // Aquí puedes integrar publicación automática
  });
}
