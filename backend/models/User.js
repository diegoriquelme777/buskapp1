import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'usuario' },
  plan: { type: String, default: 'gratis' }
})

export default mongoose.model('User', userSchema)
