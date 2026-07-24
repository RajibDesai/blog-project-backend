import config from './app/config';
import mongoose from 'mongoose';
import app from './app';


const port = config.port;

async function main() {
  try {
    await mongoose.connect(config.database_url as string);
    console.log('🛢️ Database connected successfully');
    app.listen(port, () => {
      console.log(`Blog Project Backend is running on port ${port}`);
    });
  } catch (error) {
    console.log('Failed to connect database', error);
  }
}

main();