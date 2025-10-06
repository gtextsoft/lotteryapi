import mongoose from "mongoose";

const participantSchema = new mongoose.Schema(
  {
    full_name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    phone_number: { type: String },
    has_won: { type: Boolean, default: false },
  },
  { timestamps: true }
);

const Participant = mongoose.model("Participant", participantSchema);

export default Participant;
