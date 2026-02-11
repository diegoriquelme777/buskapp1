import mongoose from 'mongoose'

const connectDB = async () => {
  try {
    await mongoose.connect('mongodb://127.0.0.1:27017/buskapp')
    console.log('✅ MongoDB conectado')
  } catch (error) {
    console.error('❌ Error MongoDB:', error.message)
    process.exit(1)
  }
}

export default connectDB
